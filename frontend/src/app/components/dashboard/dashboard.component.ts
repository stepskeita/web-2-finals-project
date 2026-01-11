import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ProductService } from '../../services/product.service';
import { SupplierService } from '../../services/supplier.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);
  private productService = inject(ProductService);
  private supplierService = inject(SupplierService);

  user$ = this.authService.currentUser$;

  stats = {
    totalProducts: 0,
    totalSuppliers: 0,
    lowStock: 0,
    totalValue: 0,
  };

  isLoading = true;

  ngOnInit(): void {
    this.loadDashboardStats();
  }

  loadDashboardStats(): void {
    this.isLoading = true;

    // Load products
    this.productService.getAllProducts(1, 1000).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.stats.totalProducts = response.data.length;
          this.stats.lowStock = response.data.filter((p: any) => p.stockQuantity < 10).length;
          this.stats.totalValue = response.data.reduce(
            (sum: number, p: any) => sum + p.price * p.stockQuantity,
            0
          );
        }
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      },
    });

    // Load suppliers
    this.supplierService.getAllSuppliers().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.stats.totalSuppliers = response.data.length;
        }
      },
    });
  }

  addNewProduct(): void {
    this.router.navigate(['/products/new']);
  }

  addNewSupplier(): void {
    this.router.navigate(['/suppliers/new']);
  }

  viewProducts(): void {
    this.router.navigate(['/products']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
