import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { SupplierService, Supplier } from '../../services/supplier.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-supplier-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './supplier-form.component.html',
  styleUrls: ['./supplier-form.component.scss'],
})
export class SupplierFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private supplierService = inject(SupplierService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  supplierForm!: FormGroup;
  isLoading = false;
  errorMessage = '';
  isEditMode = false;
  supplierId: string | null = null;

  ngOnInit(): void {
    // Check if user is admin
    if (!this.authService.isAdmin()) {
      this.errorMessage = 'Only administrators can manage suppliers';
      setTimeout(() => this.router.navigate(['/suppliers']), 2000);
      return;
    }

    this.supplierForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.email]],
      phone: [''],
      address: [''],
    });

    // Check if editing existing supplier
    this.supplierId = this.route.snapshot.paramMap.get('id');
    if (this.supplierId) {
      this.isEditMode = true;
      this.loadSupplier(this.supplierId);
    }
  }

  get name() {
    return this.supplierForm.get('name');
  }

  get email() {
    return this.supplierForm.get('email');
  }

  get phone() {
    return this.supplierForm.get('phone');
  }

  get address() {
    return this.supplierForm.get('address');
  }

  loadSupplier(id: string): void {
    this.isLoading = true;
    this.supplierService.getSupplierById(id).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success && response.data) {
          this.supplierForm.patchValue(response.data);
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Failed to load supplier';
      },
    });
  }

  onSubmit(): void {
    if (this.supplierForm.invalid) {
      this.supplierForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const supplierData: Supplier = this.supplierForm.value;

    const operation =
      this.isEditMode && this.supplierId
        ? this.supplierService.updateSupplier(this.supplierId, supplierData)
        : this.supplierService.createSupplier(supplierData);

    operation.subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success) {
          this.router.navigate(['/suppliers']);
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage =
          error.error?.message || `Failed to ${this.isEditMode ? 'update' : 'create'} supplier`;
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/suppliers']);
  }
}
