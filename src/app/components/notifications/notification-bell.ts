import { Component, ElementRef, HostListener, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../services/notification.service';
import { NotificationListComponent } from './notification-list';
import { IconComponent } from '../common/icon';

@Component({
  selector: 'app-notification-bell',
  standalone: true,
  imports: [CommonModule, NotificationListComponent, IconComponent],
  template: `
    <div class="relative">
      <button
        (click)="toggleOpen()"
        class="p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors relative"
      >
        <app-icon name="bell" [size]="20"></app-icon>
        <span
          *ngIf="notificationService.unreadCount() > 0"
          class="absolute top-1.5 right-1.5 w-4.5 h-4.5 bg-red-500 border-2 border-white text-[9px] font-bold text-white flex items-center justify-center rounded-full"
        >
          {{ notificationService.unreadCount() }}
        </span>
      </button>

      <div *ngIf="isOpen()" class="absolute right-0 mt-2 z-50">
        <app-notification-list (close)="close()"></app-notification-list>
      </div>
    </div>
  `
})
export class NotificationBellComponent {
  notificationService = inject(NotificationService);
  elementRef = inject(ElementRef);

  isOpen = signal(false);

  toggleOpen() {
    this.isOpen.update((v) => !v);
  }

  close() {
    this.isOpen.set(false);
  }

  @HostListener('document:mousedown', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.close();
    }
  }
}
