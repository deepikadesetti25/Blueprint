import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="fullScreen; else spinnerOnly" class="fixed inset-0 bg-white/70 backdrop-blur-xs flex items-center justify-center z-50">
      <div class="flex flex-col items-center gap-3">
        <div [class]="sizeClasses[size] + ' border-blue-100 border-t-blue-600 rounded-full animate-spin'"></div>
        <span class="text-sm font-medium text-slate-600">Loading Auditor...</span>
      </div>
    </div>
    <ng-template #spinnerOnly>
      <div [class]="sizeClasses[size] + ' border-blue-100 border-t-blue-600 rounded-full animate-spin'"></div>
    </ng-template>
  `
})
export class LoaderComponent {
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() fullScreen: boolean = false;

  sizeClasses = {
    sm: 'w-5 h-5 border-2',
    md: 'w-8 h-8 border-[3px]',
    lg: 'w-12 h-12 border-4',
  };
}

@Component({
  selector: 'app-card-skeleton',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-soft animate-pulse flex flex-col gap-4">
      <div class="h-4 bg-slate-200 rounded w-1/3"></div>
      <div class="h-8 bg-slate-200 rounded w-2/3"></div>
      <div class="h-3 bg-slate-100 rounded w-1/2 mt-2"></div>
    </div>
  `
})
export class CardSkeletonComponent {}

@Component({
  selector: 'app-list-skeleton',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex flex-col gap-3 w-full">
      <div *ngFor="let item of items" class="flex items-center justify-between p-4 border border-slate-100 rounded-lg animate-pulse">
        <div class="flex flex-col gap-2 w-1/2">
          <div class="h-4 bg-slate-200 rounded w-3/4"></div>
          <div class="h-3 bg-slate-100 rounded w-1/2"></div>
        </div>
        <div class="h-6 bg-slate-200 rounded w-20"></div>
      </div>
    </div>
  `
})
export class ListSkeletonComponent {
  @Input() set rows(value: number) {
    this.items = Array(value).fill(0);
  }
  items = Array(4).fill(0);
}
