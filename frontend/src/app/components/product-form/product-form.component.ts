import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductService, Product } from '../../services/product.service';
import { SupplierService, Supplier } from '../../services/supplier.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss'],
})
export class ProductFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private supplierService = inject(SupplierService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  productForm!: FormGroup;
  suppliers: Supplier[] = [];
  isLoading = false;
  isSuppliersLoading = true;
  errorMessage = '';
  isEditMode = false;
  productId: string | null = null;

  ngOnInit(): void {
    // Check if user is admin
    if (!this.authService.isAdmin()) {
      this.errorMessage = 'Only administrators can manage products';
      setTimeout(() => this.router.navigate(['/products']), 2000);
      return;
    }

    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      sku: ['', [Validators.required, Validators.minLength(2)]],
      description: [''],
      price: [0, [Validators.required, Validators.min(0)]],
      stockQuantity: [0, [Validators.required, Validators.min(0)]],
      category: [''],
      supplier: ['', [Validators.required]],
    });

    // Load suppliers
    this.loadSuppliers();

    // Check if editing existing product
    this.productId = this.route.snapshot.paramMap.get('id');
    if (this.productId) {
      this.isEditMode = true;
      this.loadProduct(this.productId);
    }
  }

  get name() {
    return this.productForm.get('name');
  }

  get sku() {
    return this.productForm.get('sku');
  }

  get description() {
    return this.productForm.get('description');
  }

  get price() {
    return this.productForm.get('price');
  }

  get stockQuantity() {
    return this.productForm.get('stockQuantity');
  }

  get category() {
    return this.productForm.get('category');
  }

  get supplier() {
    return this.productForm.get('supplier');
  }

  loadSuppliers(): void {
    this.isSuppliersLoading = true;
    this.supplierService.getAllSuppliers().subscribe({
      next: (response) => {
        this.isSuppliersLoading = false;
        if (response.success && response.data) {
          this.suppliers = response.data;
        }
      },
      error: (error) => {
        this.isSuppliersLoading = false;
        this.errorMessage = 'Failed to load suppliers. Please try again.';
      },
    });
  }

  loadProduct(id: string): void {
    this.isLoading = true;
    this.productService.getProductById(id).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success && response.data) {
          const product = response.data;
          this.productForm.patchValue({
            name: product.name,
            sku: product.sku,
            description: product.description,
            price: product.price,
            stockQuantity: product.stockQuantity,
            category: product.category,
            supplier: product.supplier
              ? typeof product.supplier === 'string'
                ? product.supplier
                : product.supplier._id
              : '',
          });
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Failed to load product';
      },
    });
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const productData: Product = this.productForm.value;

    const operation =
      this.isEditMode && this.productId
        ? this.productService.updateProduct(this.productId, productData)
        : this.productService.createProduct(productData);

    operation.subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success) {
          this.router.navigate(['/products']);
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage =
          error.error?.message || `Failed to ${this.isEditMode ? 'update' : 'create'} product`;
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/products']);
  }
}
