import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from './button';
import { IconComponent } from './icon';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule, ButtonComponent, IconComponent],
  template: `
    <div class="flex flex-col items-center justify-center p-8 border border-dashed border-slate-200 rounded-xl bg-slate-50/50 text-center">
      <div class="p-3 bg-white border border-slate-100 rounded-lg text-slate-400 mb-3 shadow-xs">
        <app-icon name="help-circle" [size]="24"></app-icon>
      </div>
      <h3 class="text-sm font-bold text-slate-800 mb-1">{{ title }}</h3>
      <p class="text-xs text-slate-500 max-w-sm mb-4">{{ description }}</p>
      <app-button *ngIf="actionLabel" size="sm" (onClick)="actionClick.emit()">
        {{ actionLabel }}
      </app-button>
    </div>
  `
})
export class EmptyStateComponent {
  @Input() title: string = 'No records found';
  @Input() description: string = 'There are no active audits matching your filters.';
  @Input() actionLabel?: string;
  @Output() actionClick = new EventEmitter<void>();
}

@Component({
  selector: 'app-error-state',
  standalone: true,
  imports: [CommonModule, ButtonComponent, IconComponent],
  template: `
    <div class="flex flex-col items-center justify-center p-8 border border-red-100 rounded-xl bg-red-50/20 text-center">
      <div class="p-3 bg-red-50 text-red-600 rounded-full mb-3">
        <app-icon name="alert-triangle" [size]="28"></app-icon>
      </div>
      <h3 class="text-sm font-bold text-slate-800 mb-1">{{ title }}</h3>
      <p class="text-xs text-slate-500 max-w-sm mb-4">{{ message }}</p>
      <app-button *ngIf="retry" size="sm" variant="danger" (onClick)="onRetry.emit()">
        Try Again
      </app-button>
    </div>
  `
})
export class ErrorStateComponent {
  @Input() title: string = 'System error occurred';
  @Input() message: string = 'We failed to retrieve reports from the database. Please try again.';
  @Input() retry: boolean = false;
  @Output() onRetry = new EventEmitter<void>();
}
