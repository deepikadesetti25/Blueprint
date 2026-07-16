import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';

// Layout Imports
import { SidebarComponent } from '../../components/layout/sidebar';
import { NavbarComponent } from '../../components/layout/navbar';
import { TopbarComponent } from '../../components/layout/topbar';
import { FooterComponent } from '../../components/layout/footer';
import { IconComponent } from '../../components/common/icon';
import { InputComponent } from '../../components/common/input';
import { ButtonComponent } from '../../components/common/button';

// Form Import
import { SettingsFormComponent } from '../../components/profile/settings-form';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SidebarComponent,
    NavbarComponent,
    TopbarComponent,
    FooterComponent,
    IconComponent,
    InputComponent,
    ButtonComponent,
    SettingsFormComponent
  ],
  template: `
    <div class="flex h-screen bg-white font-sans overflow-hidden">
      <app-sidebar></app-sidebar>

      <div class="flex-grow flex flex-col min-w-0 overflow-hidden">
        <app-navbar></app-navbar>
        <app-topbar></app-topbar>

        <main class="flex-1 overflow-y-auto p-6 flex flex-col gap-6 text-left max-w-4xl">
          <div>
            <h2 class="text-xl font-black text-slate-800 flex items-center gap-2">
              <app-icon name="plus" [size]="20" className="text-blue-600 rotate-45"></app-icon>
              Portal Configurations
            </h2>
            <p class="text-xs text-slate-500 mt-1">
              Customize default rules, notification rules, and password parameters.
            </p>
          </div>

          <!-- Preferences Settings form -->
          <app-settings-form></app-settings-form>

          <!-- Password Settings Card -->
          <div class="bg-white rounded-xl border border-slate-200 shadow-soft p-5">
            <h4 class="text-xs font-bold text-slate-800 border-b border-slate-100 pb-2 flex items-center gap-2">
              <app-icon name="lock" [size]="14"></app-icon>
              <span>Change Security Password</span>
            </h4>

            <form [formGroup]="passwordForm" (submit)="handlePasswordSubmit()" class="flex flex-col gap-4 mt-4">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <app-input
                  label="Current Password"
                  type="password"
                  placeholder="••••••••"
                  formControlName="currentPassword"
                  [error]="getCurrentPasswordError()"
                ></app-input>
                <app-input
                  label="New Password"
                  type="password"
                  placeholder="••••••••"
                  formControlName="newPassword"
                  [error]="getNewPasswordError()"
                ></app-input>
              </div>
              <div class="flex justify-end pt-2">
                <app-button type="submit" [disabled]="isSubmitting()">Update Password</app-button>
              </div>
            </form>
          </div>
        </main>

        <app-footer></app-footer>
      </div>
    </div>
  `
})
export class SettingsComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private notificationService = inject(NotificationService);

  passwordForm: FormGroup = this.fb.group({
    currentPassword: ['', Validators.required],
    newPassword: ['', [Validators.required, Validators.minLength(6)]]
  });

  isSubmitting = signal(false);

  getCurrentPasswordError(): string {
    const control = this.passwordForm.get('currentPassword');
    if (control && control.touched && control.invalid) {
      return 'Current password is required';
    }
    return '';
  }

  getNewPasswordError(): string {
    const control = this.passwordForm.get('newPassword');
    if (control && control.touched && control.invalid) {
      if (control.hasError('required')) return 'New password is required';
      if (control.hasError('minlength')) return 'Password must be at least 6 characters';
    }
    return '';
  }

  async handlePasswordSubmit() {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    const { currentPassword, newPassword } = this.passwordForm.value;

    try {
      await this.authService.changePassword(currentPassword, newPassword);
      this.notificationService.showToast('Password updated successfully.', 'success');
      this.passwordForm.reset();
    } catch (err) {
      this.notificationService.showToast('Failed to update password.', 'danger');
    } finally {
      this.isSubmitting.set(false);
    }
  }
}
