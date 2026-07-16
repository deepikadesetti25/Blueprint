import { Injectable, signal, computed } from '@angular/core';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'danger' | 'info' | 'warning';
  read: boolean;
  timestamp: string;
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'danger' | 'info' | 'warning';
}

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  notifications = signal<AppNotification[]>([
    {
      id: 'notif-1',
      title: 'Audit Complete',
      message: 'Blueprint "Apex Plaza Phase 1.pdf" has been audited. 8 violations found.',
      type: 'success',
      read: false,
      timestamp: new Date(Date.now() - 1000 * 60 * 20).toISOString(), // 20 mins ago
    },
    {
      id: 'notif-2',
      title: 'Critical Violation Detected',
      message: 'Width of Emergency Exit A on Level 2 is below minimum requirements.',
      type: 'danger',
      read: false,
      timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), // 2 hours ago
    },
    {
      id: 'notif-3',
      title: 'System Update',
      message: 'Building Code database updated to IBC 2026 standards.',
      type: 'info',
      read: true,
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    }
  ]);

  toasts = signal<Toast[]>([]);

  unreadCount = computed(() => this.notifications().filter((n) => !n.read).length);

  showToast(message: string, type: 'success' | 'danger' | 'info' | 'warning' = 'info') {
    const id = 'toast-' + Math.random().toString(36).substr(2, 9);
    this.toasts.update((prev) => [...prev, { id, message, type }]);

    // Auto-remove toast after 4 seconds
    setTimeout(() => {
      this.toasts.update((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }

  addNotification(title: string, message: string, type: 'success' | 'danger' | 'info' | 'warning' = 'info') {
    const newNotif: AppNotification = {
      id: 'notif-' + Math.random().toString(36).substr(2, 9),
      title,
      message,
      type,
      read: false,
      timestamp: new Date().toISOString(),
    };
    this.notifications.update((prev) => [newNotif, ...prev]);
    this.showToast(`${title}: ${message}`, type);
  }

  markAsRead(id: string) {
    this.notifications.update((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }

  markAllAsRead() {
    this.notifications.update((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  deleteNotification(id: string) {
    this.notifications.update((prev) => prev.filter((n) => n.id !== id));
  }

  removeToast(id: string) {
    this.toasts.update((prev) => prev.filter((t) => t.id !== id));
  }
}
