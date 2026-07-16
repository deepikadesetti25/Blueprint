import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-avatar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <img
      *ngIf="src; else initialsTemplate"
      [src]="src"
      [alt]="name"
      [class]="'rounded-full object-cover border border-slate-200 ' + sizeClasses[size] + ' ' + className"
    />
    <ng-template #initialsTemplate>
      <div
        [class]="'rounded-full bg-blue-100 border border-blue-200 text-blue-700 font-bold flex items-center justify-center select-none ' + sizeClasses[size] + ' ' + className"
      >
        {{ getInitials(name) }}
      </div>
    </ng-template>
  `
})
export class AvatarComponent {
  @Input() name: string = 'User';
  @Input() size: 'sm' | 'md' | 'lg' | 'xl' = 'md';
  @Input() src: string | null = null;
  @Input() className: string = '';

  sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-lg',
    xl: 'w-20 h-20 text-2xl',
  };

  getInitials(userName: string): string {
    const parts = userName.trim().split(' ');
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
}
