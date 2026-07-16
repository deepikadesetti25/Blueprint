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
  selector: 'app-register',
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

          <h2 class="text-xl font-black text-slate-900 leading-tight">Create an account</h2>
          <p class="text-xs text-slate-500 mt-1 mb-6">Gain access to advanced municipal compliance audit tools.</p>

          <form [formGroup]="registerForm" (submit)="onSubmit()" class="flex flex-col gap-4">
            <app-input
              label="Full Name"
              placeholder="Jane Doe"
              formControlName="name"
              [error]="getNameError()"
            ></app-input>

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

            <label class="flex items-start gap-2.5 cursor-pointer text-[11px] text-slate-500 font-semibold mt-1">
              <input type="checkbox" formControlName="agree" class="w-4 h-4 rounded text-blue-600 border-slate-350 focus:ring-blue-500 mt-0.5" />
              <span>I agree to the Terms of Service and Privacy Policy guidelines.</span>
            </label>
            <span *ngIf="getAgreeError()" class="text-xs text-red-500 font-medium">
              You must agree to the Terms of Service
            </span>

            <app-button type="submit" [disabled]="isLoading()" className="mt-2 py-2.5 font-bold">
              {{ isLoading() ? 'Creating Account...' : 'Register' }}
            </app-button>
          </form>

          <p class="text-xs text-slate-500 text-center mt-6">
            Already registered?
            <a routerLink="/login" class="font-bold text-blue-600 hover:text-blue-800 transition-colors">
              Sign In Here
            </a>
          </p>
        </div>

        <!-- Right Info Panel -->
        <div class="bg-slate-50 p-8 hidden md:flex flex-col justify-between items-center text-center relative border-l border-slate-200 overflow-hidden">
          <div class="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:16px_16px]"></div>

          <div class="w-full flex items-center justify-end text-slate-400">
            <app-icon name="lock" [size]="16"></app-icon>
          </div>

          <div class="relative flex flex-col items-center gap-4 z-10 py-10">
            <div class="p-4 bg-blue-50 text-blue-600 rounded-2xl shadow-sm border border-blue-150 animate-pulse">
              <app-icon name="cpu" [size]="32"></app-icon>
            </div>
            <h3 class="text-sm font-black text-slate-800">Compliance Auditing Platform</h3>
            <p class="text-xs text-slate-500 max-w-[240px] leading-relaxed">
              Verify designs against fire egress and accessibility codes in one unified web dashboard.
            </p>
          </div>

          <span class="text-[10px] text-slate-400 font-semibold select-none z-10">
            Secure client encryption logs.
          </span>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private notificationService = inject(NotificationService);
  private router = inject(Router);

  registerForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    agree: [false, Validators.requiredTrue]
  });

  isLoading = signal(false);

  goToHome() {
    this.router.navigate(['/']);
  }

  getNameError(): string {
    const control = this.registerForm.get('name');
    if (control && control.touched && control.invalid) {
      return 'Full name is required';
    }
    return '';
  }

  getEmailError(): string {
    const control = this.registerForm.get('email');
    if (control && control.touched && control.invalid) {
      if (control.hasError('required')) return 'Email address is required';
      if (control.hasError('email')) return 'Invalid email address';
    }
    return '';
  }

  getPasswordError(): string {
    const control = this.registerForm.get('password');
    if (control && control.touched && control.invalid) {
      if (control.hasError('required')) return 'Password is required';
      if (control.hasError('minlength')) return 'Password must be at least 6 characters';
    }
    return '';
  }

  getAgreeError(): boolean {
    const control = this.registerForm.get('agree');
    return !!(control && control.touched && control.invalid);
  }

  async onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    const { email, name, password } = this.registerForm.value;

    try {
      await this.authService.register(email, name, password);
      this.notificationService.showToast('Registration successful.', 'success');
      this.router.navigate(['/dashboard']);
    } catch (err) {
      this.notificationService.showToast('Registration failed.', 'danger');
    } finally {
      this.isLoading.set(false);
    }
  }
}
