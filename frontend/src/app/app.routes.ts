import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { LayoutComponent } from './components/layout/layout.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { SupplierListComponent } from './components/supplier-list/supplier-list.component';
import { SupplierFormComponent } from './components/supplier-form/supplier-form.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { ProfileComponent } from './components/profile/profile.component';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'profile', component: ProfileComponent },
      { path: 'products', component: ProductListComponent },
      { path: 'products/new', component: ProductFormComponent, canActivate: [adminGuard] },
      { path: 'products/edit/:id', component: ProductFormComponent, canActivate: [adminGuard] },
      { path: 'suppliers', component: SupplierListComponent, canActivate: [adminGuard] },
      { path: 'suppliers/new', component: SupplierFormComponent, canActivate: [adminGuard] },
      { path: 'suppliers/edit/:id', component: SupplierFormComponent, canActivate: [adminGuard] },
    ],
  },
  { path: '**', redirectTo: '/login' },
];
