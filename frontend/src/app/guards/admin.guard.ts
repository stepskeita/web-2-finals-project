import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Check if user is logged in first
  if (!authService.isLoggedIn()) {
    router.navigate(['/login'], {
      queryParams: { returnUrl: state.url },
    });
    return false;
  }

  // Check if user has Admin role
  if (authService.isAdmin()) {
    return true;
  }

  // User is not an admin, redirect to dashboard
  router.navigate(['/dashboard']);

  // Optional: Show access denied message
  console.error('Access denied: Admin privileges required');

  return false;
};
