import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';
import { InputComponent } from '../../components/common/input';
import { ButtonComponent } from '../../components/common/button';
import { IconComponent } from '../../components/common/icon';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule, InputComponent, ButtonComponent, IconComponent],
  template: `
    <div class="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <div class="bg-white max-w-4xl w-full rounded-2xl border border-slate-200 shadow-glass overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <!-- Left Form Panel -->
        <div class="p-8 flex flex-col justify-center text-left">
          <div class="flex items-center gap-2 mb-6 cursor-pointer" (click)="goToHome()">
            <div class="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black text-lg">
              A
            </div>
            <span class="font-bold text-slate-800 tracking-wide text-sm">CodeAuditor AI</span>
          </div>

          <h2 class="text-xl font-black text-slate-900 leading-tight">Welcome back</h2>
          <p class="text-xs text-slate-500 mt-1 mb-6">Enter credentials to access your compliance portal.</p>

          <form [formGroup]="loginForm" (submit)="onSubmit()" class="flex flex-col gap-4">
            <app-input
              label="Email Address"
              type="email"
              placeholder="jane.doe@company.com"
              formControlName="email"
              [error]="getEmailError()"
            ></app-input>

            <app-input
              label="Password"
              type="password"
              placeholder="••••••••"
              formControlName="password"
              [error]="getPasswordError()"
            ></app-input>

            <div class="flex items-center justify-between text-xs mt-1">
              <label class="flex items-center gap-2 cursor-pointer text-slate-600 font-semibold select-none">
                <input type="checkbox" class="w-4 h-4 rounded text-blue-600 border-slate-350 focus:ring-blue-500" />
                Remember Me
              </label>
              <a href="#" class="font-bold text-blue-600 hover:text-blue-800 transition-colors">
                Forgot Password?
              </a>
            </div>

            <app-button type="submit" [disabled]="isLoading()" className="mt-2 py-2.5 font-bold">
              {{ isLoading() ? 'Signing In...' : 'Sign In' }}
            </app-button>
          </form>

          <p class="text-xs text-slate-500 text-center mt-6">
            Don't have an account?
            <a routerLink="/register" class="font-bold text-blue-600 hover:text-blue-800 transition-colors">
              Register Here
            </a>
          </p>
        </div>

        <!-- Right Illustration Side -->
        <div class="bg-slate-50 p-8 hidden md:flex flex-col justify-between items-center text-center relative border-l border-slate-200 overflow-hidden">
          <div class="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:16px_16px]"></div>

          <div class="w-full flex items-center justify-end text-slate-400">
            <app-icon name="mail" [size]="16"></app-icon>
          </div>

          <div class="relative flex flex-col items-center gap-4 z-10 py-10">
            <div class="p-4 bg-blue-50 text-blue-600 rounded-2xl shadow-sm border border-blue-150 animate-bounce">
              <app-icon name="cpu" [size]="32"></app-icon>
            </div>
            <h3 class="text-sm font-black text-slate-800">Secure Audit Workspace</h3>
            <p class="text-xs text-slate-500 max-w-[240px] leading-relaxed">
              Verify blueprint geometry clearances against ADA access standards and emergency exit protocols in real-time.
            </p>
          </div>

          <span class="text-[10px] text-slate-400 font-semibold select-none z-10">
            Approved under municipal regulatory compliance standards.
          </span>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private notificationService = inject(NotificationService);
  private router = inject(Router);

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  isLoading = signal(false);

  goToHome() {
    this.router.navigate(['/']);
  }

  getEmailError(): string {
    const control = this.loginForm.get('email');
    if (control && control.touched && control.invalid) {
      if (control.hasError('required')) return 'Email address is required';
      if (control.hasError('email')) return 'Invalid email address';
    }
    return '';
  }

  getPasswordError(): string {
    const control = this.loginForm.get('password');
    if (control && control.touched && control.invalid) {
      if (control.hasError('required')) return 'Password is required';
      if (control.hasError('minlength')) return 'Password must be at least 6 characters';
    }
    return '';
  }

  async onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    const { email, password } = this.loginForm.value;

    try {
      await this.authService.login(email, password);
      this.notificationService.showToast('Logged in successfully.', 'success');
      this.router.navigate(['/dashboard']);
    } catch (err) {
      this.notificationService.showToast('Login failed. Please check credentials.', 'danger');
    } finally {
      this.isLoading.set(false);
    }
  }
}
