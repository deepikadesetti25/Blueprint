import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificationService } from '../../services/notification.service';
import { SelectComponent } from '../common/select';
import { ButtonComponent } from '../common/button';

@Component({
  selector: 'app-settings-form',
  standalone: true,
  imports: [CommonModule, FormsModule, SelectComponent, ButtonComponent],
  template: `
    <form (submit)="handleSubmit($event)" class="bg-white rounded-xl border border-slate-200 shadow-soft p-5 text-left flex flex-col gap-5">
      <h4 class="text-xs font-bold text-slate-800 border-b border-slate-100 pb-2">Application Preferences</h4>

      <div class="flex flex-col gap-4">
        <!-- Dropdowns -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <app-select
            label="Preferred Language"
            [(ngModel)]="lang"
            name="langSelect"
            [options]="langOptions"
          ></app-select>
          <app-select
            label="Default Code Standard Reference"
            [(ngModel)]="defaultStd"
            name="defaultStdSelect"
            [options]="stdOptions"
          ></app-select>
        </div>

        <!-- Toggles -->
        <div class="flex flex-col gap-3.5 mt-2">
          <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Alerts Notifications</span>

          <label class="flex items-center gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              [(ngModel)]="emailAlerts"
              name="emailAlertsCheck"
              class="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300"
            />
            <div class="flex flex-col text-xs">
              <span class="font-bold text-slate-700">Email Audit Reports</span>
              <span class="text-slate-400 text-[10px]">Deliver a copy of compliance report PDF to my email when audit runs</span>
            </div>
          </label>

          <label class="flex items-center gap-3 cursor-pointer select-none mt-1">
            <input
              type="checkbox"
              [(ngModel)]="pushAlerts"
              name="pushAlertsCheck"
              class="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-slate-300"
            />
            <div class="flex flex-col text-xs">
              <span class="font-bold text-slate-700">Real-Time Event Toasts</span>
              <span class="text-slate-400 text-[10px]">Show desktop visual pop-ups when checking errors completes</span>
            </div>
          </label>
        </div>
      </div>

      <div class="border-t border-slate-100 pt-4 flex justify-end">
        <app-button type="submit" [disabled]="isSaving()">
          {{ isSaving() ? 'Saving Configurations...' : 'Save Settings' }}
        </app-button>
      </div>
    </form>
  `
})
export class SettingsFormComponent {
  private notificationService = inject(NotificationService);

  lang = 'en';
  defaultStd = 'IBC-2024';
  emailAlerts = true;
  pushAlerts = true;
  isSaving = signal(false);

  langOptions = [
    { value: 'en', label: 'English (US)' },
    { value: 'es', label: 'Español' },
    { value: 'fr', label: 'Français' },
  ];

  stdOptions = [
    { value: 'IBC-2024', label: 'IBC 2024 (International Building Code)' },
    { value: 'NFPA-101', label: 'NFPA 101 (Life Safety Code)' },
    { value: 'ADA-2010', label: 'ADA 2010 (Accessibility Standards)' },
  ];

  async handleSubmit(e: Event) {
    e.preventDefault();
    this.isSaving.set(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    this.isSaving.set(false);
    this.notificationService.showToast('Application configurations saved.', 'success');
  }
}
