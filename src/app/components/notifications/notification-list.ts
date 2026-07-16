import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../services/notification.service';
import { formatDate } from '../../utils/helpers';
import { IconComponent } from '../common/icon';

@Component({
  selector: 'app-notification-list',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="w-80 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden text-left z-50">
      <!-- Header -->
      <div class="px-4 py-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
        <h4 class="text-xs font-bold text-slate-800">Notifications</h4>
        <button
          *ngIf="notificationService.notifications().length > 0"
          (click)="markAllAsRead()"
          class="text-[10px] font-semibold text-blue-600 hover:text-blue-800 transition-colors"
        >
          Mark all as read
        </button>
      </div>

      <!-- List -->
      <div class="max-h-72 overflow-y-auto divide-y divide-slate-100">
        <div *ngIf="notificationService.notifications().length === 0" class="p-6 text-center text-xs text-slate-400">
          No notifications yet
        </div>
        <div
          *ngFor="let notif of notificationService.notifications(); trackBy: trackById"
          (click)="markAsRead(notif.id)"
          [class]="'p-3 transition-colors cursor-pointer hover:bg-slate-50/80 flex items-start gap-2.5 ' + (!notif.read ? 'bg-blue-50/30' : '')"
        >
          <div class="mt-0.5 shrink-0">
            <app-icon
              [name]="notif.type === 'success' ? 'check-circle' : notif.type === 'danger' ? 'alert-triangle' : 'info'"
              [size]="16"
              [className]="notif.type === 'success' ? 'text-emerald-500' : notif.type === 'danger' ? 'text-red-500' : 'text-blue-500'"
            ></app-icon>
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between gap-1 mb-0.5">
              <span [class]="'text-xs font-bold ' + (!notif.read ? 'text-slate-800' : 'text-slate-700')">
                {{ notif.title }}
              </span>
              <span class="text-[9px] text-slate-400 shrink-0">{{ getFormattedDate(notif.timestamp) }}</span>
            </div>
            <p class="text-[11px] text-slate-500 leading-normal">{{ notif.message }}</p>
          </div>
          <button
            (click)="deleteNotif($event, notif.id)"
            class="text-slate-400 hover:text-red-500 transition-colors p-1 rounded-md shrink-0"
          >
            <app-icon name="trash-2" [size]="12"></app-icon>
          </button>
        </div>
      </div>
    </div>
  `
})
export class NotificationListComponent {
  notificationService = inject(NotificationService);
  @Output() close = new EventEmitter<void>();

  trackById(index: number, item: any): string {
    return item.id;
  }

  getFormattedDate(timestamp: string): string {
    return formatDate(timestamp);
  }

  markAsRead(id: string) {
    this.notificationService.markAsRead(id);
  }

  markAllAsRead() {
    this.notificationService.markAllAsRead();
  }

  deleteNotif(event: MouseEvent, id: string) {
    event.stopPropagation();
    this.notificationService.deleteNotification(id);
  }
}
