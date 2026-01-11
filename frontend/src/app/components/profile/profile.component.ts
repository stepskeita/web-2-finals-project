import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, User } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent implements OnInit {
  profileForm: FormGroup;
  currentUser: User | null = null;
  isLoading = false;
  successMessage = '';
  errorMessage = '';

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.profileForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      currentPassword: [''],
      newPassword: ['', [Validators.minLength(6)]],
      confirmPassword: [''],
    });
  }

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();

    if (this.currentUser) {
      this.profileForm.patchValue({
        username: this.currentUser.username,
        email: this.currentUser.email,
      });
    }
  }

  get username() {
    return this.profileForm.get('username');
  }

  get email() {
    return this.profileForm.get('email');
  }

  get currentPassword() {
    return this.profileForm.get('currentPassword');
  }

  get newPassword() {
    return this.profileForm.get('newPassword');
  }

  get confirmPassword() {
    return this.profileForm.get('confirmPassword');
  }

  onSubmit(): void {
    if (this.profileForm.invalid) {
      return;
    }

    const formValue = this.profileForm.value;

    // Validate password confirmation if new password is provided
    if (formValue.newPassword) {
      if (formValue.newPassword !== formValue.confirmPassword) {
        this.errorMessage = 'New password and confirmation do not match';
        return;
      }

      if (!formValue.currentPassword) {
        this.errorMessage = 'Current password is required to change password';
        return;
      }
    }

    this.isLoading = true;
    this.successMessage = '';
    this.errorMessage = '';

    const updateData: any = {
      username: formValue.username,
      email: formValue.email,
    };

    // Only include password fields if user wants to change password
    if (formValue.newPassword) {
      updateData.currentPassword = formValue.currentPassword;
      updateData.newPassword = formValue.newPassword;
    }

    this.authService.updateProfile(updateData).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.successMessage = 'Profile updated successfully!';

        // Clear password fields
        this.profileForm.patchValue({
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
        });

        // Scroll to top to show success message
        window.scrollTo(0, 0);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Failed to update profile';
        window.scrollTo(0, 0);
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
