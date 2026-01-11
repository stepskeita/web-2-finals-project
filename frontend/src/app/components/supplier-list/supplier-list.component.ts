import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { SupplierService, Supplier } from '../../services/supplier.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-supplier-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './supplier-list.component.html',
  styleUrls: ['./supplier-list.component.scss'],
})
export class SupplierListComponent implements OnInit {
  private supplierService = inject(SupplierService);
  private authService = inject(AuthService);
  private router = inject(Router);

  suppliers: Supplier[] = [];
  isLoading = true;
  errorMessage = '';
  successMessage = '';

  ngOnInit(): void {
    this.loadSuppliers();
  }

  loadSuppliers(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.supplierService.getAllSuppliers().subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success && response.data) {
          this.suppliers = response.data;
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Failed to load suppliers';
      },
    });
  }

  isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  editSupplier(id: string): void {
    this.router.navigate(['/suppliers/edit', id]);
  }

  deleteSupplier(id: string, name: string): void {
    if (!this.isAdmin()) {
      alert('Only administrators can delete suppliers');
      return;
    }

    if (confirm(`Are you sure you want to delete supplier "${name}"?`)) {
      this.supplierService.deleteSupplier(id).subscribe({
        next: (response) => {
          if (response.success) {
            this.successMessage = 'Supplier deleted successfully';
            this.loadSuppliers();
            setTimeout(() => (this.successMessage = ''), 3000);
          }
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'Failed to delete supplier';
          setTimeout(() => (this.errorMessage = ''), 5000);
        },
      });
    }
  }

  addNewSupplier(): void {
    this.router.navigate(['/suppliers/new']);
  }
}
