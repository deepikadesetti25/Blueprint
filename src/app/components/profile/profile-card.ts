import { Component, inject, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';
import { AvatarComponent } from '../common/avatar';
import { ButtonComponent } from '../common/button';
import { InputComponent } from '../common/input';
import { IconComponent } from '../common/icon';

@Component({
  selector: 'app-profile-card',
  standalone: true,
  imports: [CommonModule, FormsModule, AvatarComponent, ButtonComponent, InputComponent, IconComponent],
  template: `
    <div class="bg-white rounded-xl border border-slate-200 shadow-soft overflow-hidden text-left flex flex-col">
      <!-- Top Banner Accent -->
      <div class="h-28 bg-gradient-to-r from-blue-600 to-blue-400 relative"></div>

      <!-- Avatar overlay -->
      <div class="px-6 pb-6 relative flex flex-col gap-4">
        <div class="flex items-end justify-between -mt-10">
          <app-avatar [name]="user()?.name || name" size="xl" className="ring-4 ring-white shadow-md bg-white"></app-avatar>

          <ng-container *ngIf="!isEditing(); else editingButtons">
            <app-button
              variant="secondary"
              size="sm"
              (onClick)="isEditing.set(true)"
              className="flex items-center gap-1.5 font-bold"
            >
              <app-icon name="plus" [size]="13" className="rotate-45"></app-icon>
              <span>Edit Profile</span>
            </app-button>
          </ng-container>
          <ng-template #editingButtons>
            <div class="flex items-center gap-1.5">
              <app-button
                variant="secondary"
                size="sm"
                (onClick)="handleCancel()"
                [disabled]="isSaving()"
                className="flex items-center gap-1.5 font-bold"
              >
                <app-icon name="plus" [size]="13" className="rotate-45"></app-icon>
                <span>Cancel</span>
              </app-button>
              <app-button
                variant="primary"
                size="sm"
                (onClick)="handleSave($event)"
                [disabled]="isSaving()"
                className="flex items-center gap-1.5 font-bold"
              >
                <ng-container *ngIf="isSaving(); else standardSave">
                  <span>Saving...</span>
                </ng-container>
                <ng-template #standardSave>
                  <app-icon name="check-circle" [size]="13"></app-icon>
                  <span>Save</span>
                </ng-template>
              </app-button>
            </div>
          </ng-template>
        </div>

        <!-- Info Grid / Form -->
        <ng-container *ngIf="!isEditing(); else editForm">
          <div class="flex flex-col gap-4 mt-2">
            <div>
              <h3 class="text-base font-black text-slate-800 leading-none">{{ user()?.name }}</h3>
              <p class="text-xs text-slate-400 font-semibold mt-1">{{ user()?.role }} at {{ user()?.company }}</p>
            </div>

            <div class="h-px bg-slate-100"></div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div class="flex flex-col gap-0.5">
                <span class="font-bold text-slate-400 uppercase tracking-wider text-[9px]">Email Address</span>
                <span class="font-semibold text-slate-700">{{ user()?.email }}</span>
              </div>
              <div class="flex flex-col gap-0.5">
                <span class="font-bold text-slate-400 uppercase tracking-wider text-[9px]">Account ID</span>
                <span class="font-semibold text-slate-700 font-mono">{{ user()?.id || 'usr-default' }}</span>
              </div>
            </div>
          </div>
        </ng-container>

        <ng-template #editForm>
          <form (submit)="handleSave($event)" class="flex flex-col gap-4 mt-2">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <app-input
                label="Full Name"
                [(ngModel)]="name"
                name="profileNameInput"
                required
              ></app-input>
              <app-input
                label="Email Address"
                type="email"
                [(ngModel)]="email"
                name="profileEmailInput"
                required
              ></app-input>
              <app-input
                label="Company Name"
                [(ngModel)]="company"
                name="profileCompanyInput"
              ></app-input>
              <app-input
                label="Job Role Title"
                [(ngModel)]="role"
                name="profileRoleInput"
              ></app-input>
            </div>
          </form>
        </ng-template>
      </div>
    </div>
  `
})
export class ProfileCardComponent {
  private authService = inject(AuthService);
  private notificationService = inject(NotificationService);

  user = this.authService.user;
  isEditing = signal(false);
  name = 'Jane Doe';
  email = 'jane.doe@apex.com';
  company = 'Apex Design Group';
  role = 'Lead Auditor';
  isSaving = signal(false);

  constructor() {
    effect(() => {
      const u = this.user();
      if (u) {
        this.name = u.name;
        this.email = u.email;
        this.company = u.company || 'Apex Design Group';
        this.role = u.role || 'Lead Auditor';
      }
    }, { allowSignalWrites: true });
  }

  async handleSave(e: Event) {
    e.preventDefault();
    this.isSaving.set(true);
    try {
      await this.authService.updateProfile({
        name: this.name,
        email: this.email,
        company: this.company,
        role: this.role
      });
      this.isEditing.set(false);
      this.notificationService.showToast('Profile updated successfully.', 'success');
    } catch (err) {
      this.notificationService.showToast('Failed to update profile.', 'danger');
    } finally {
      this.isSaving.set(false);
    }
  }

  handleCancel() {
    const u = this.user();
    if (u) {
      this.name = u.name;
      this.email = u.email;
      this.company = u.company || 'Apex Design Group';
      this.role = u.role || 'Lead Auditor';
    }
    this.isEditing.set(false);
  }
}
