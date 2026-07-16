import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IconComponent } from '../common/icon';

interface ActionItem {
  title: string;
  description: string;
  icon: string;
  path: string;
  color: string;
  innerIconClass?: string;
}

@Component({
  selector: 'app-quick-actions',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="bg-white rounded-xl border border-slate-200 shadow-soft p-5 flex flex-col gap-4 text-left">
      <h4 class="text-xs font-bold text-slate-800">Quick Portal Operations</h4>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <button
          *ngFor="let act of actions"
          (click)="navigate(act.path)"
          [class]="'p-4 rounded-xl flex items-start gap-3 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ' + act.color"
        >
          <span class="p-2 bg-white/10 rounded-lg shrink-0 border border-white/5">
            <app-icon [name]="act.icon" [size]="18" [className]="act.innerIconClass || ''"></app-icon>
          </span>
          <div class="flex flex-col min-w-0">
            <span class="text-xs font-bold leading-snug">{{ act.title }}</span>
            <span class="text-[10px] opacity-80 mt-0.5 leading-snug">{{ act.description }}</span>
          </div>
        </button>
      </div>
    </div>
  `
})
export class QuickActionsComponent {
  private router = inject(Router);

  actions: ActionItem[] = [
    {
      title: 'Upload Blueprint',
      description: 'Submit PDF for code audit',
      icon: 'upload-cloud',
      path: '/upload',
      color: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
    },
    {
      title: 'Consult AI Expert',
      description: 'Ask questions about codes',
      icon: 'message-square',
      path: '/help',
      color: 'bg-slate-800 text-white hover:bg-slate-900 focus:ring-slate-500',
    },
    {
      title: 'Compliance Trends',
      description: 'Analyze audit scores history',
      icon: 'bar-chart',
      path: '/analytics',
      color: 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200/50 focus:ring-blue-300',
      innerIconClass: 'text-blue-700',
    },
    {
      title: 'Reports Registry',
      description: 'Browse all generated lists',
      icon: 'file-text',
      path: '/reports',
      color: 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 focus:ring-slate-500',
      innerIconClass: 'text-slate-650',
    },
  ];

  navigate(path: string) {
    this.router.navigate([path]);
  }
}
