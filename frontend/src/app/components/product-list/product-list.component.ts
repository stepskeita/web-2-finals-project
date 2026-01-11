import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService, Product } from '../../services/product.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);
  private authService = inject(AuthService);
  private router = inject(Router);

  products: Product[] = [];
  isLoading = true;
  errorMessage = '';
  successMessage = '';

  // Pagination
  currentPage = 1;
  itemsPerPage = 10;
  totalPages = 0;
  totalItems = 0;

  // Search
  searchQuery = '';
  searchTimeout: any;

  // Expose Math to template
  Math = Math;

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.productService
      .getAllProducts(this.currentPage, this.itemsPerPage, this.searchQuery)
      .subscribe({
        next: (response) => {
          this.isLoading = false;
          if (response.success && response.data) {
            this.products = response.data;
            if (response.pagination) {
              this.currentPage = response.pagination.currentPage;
              this.totalPages = response.pagination.totalPages;
              this.totalItems = response.pagination.totalItems;
              this.itemsPerPage = response.pagination.itemsPerPage;
            }
          }
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.error?.message || 'Failed to load products';
        },
      });
  }

  onSearchChange(): void {
    // Debounce search
    clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => {
      this.currentPage = 1; // Reset to first page on new search
      this.loadProducts();
    }, 500);
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.currentPage = 1;
    this.loadProducts();
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadProducts();
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadProducts();
    }
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadProducts();
    }
  }

  getPageNumbers(): number[] {
    const pages: number[] = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(1, this.currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(this.totalPages, startPage + maxPagesToShow - 1);

    if (endPage - startPage < maxPagesToShow - 1) {
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  }

  isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  editProduct(id: string): void {
    this.router.navigate(['/products/edit', id]);
  }

  deleteProduct(id: string, name: string): void {
    if (!this.isAdmin()) {
      alert('Only administrators can delete products');
      return;
    }

    if (confirm(`Are you sure you want to delete product "${name}"?`)) {
      this.productService.deleteProduct(id).subscribe({
        next: (response) => {
          if (response.success) {
            this.successMessage = 'Product deleted successfully';
            this.loadProducts();
            setTimeout(() => (this.successMessage = ''), 3000);
          }
        },
        error: (error) => {
          this.errorMessage = error.error?.message || 'Failed to delete product';
          setTimeout(() => (this.errorMessage = ''), 5000);
        },
      });
    }
  }

  addNewProduct(): void {
    this.router.navigate(['/products/new']);
  }

  getSupplierName(supplier: any): string {
    return typeof supplier === 'string' ? supplier : supplier?.name || 'N/A';
  }
}
