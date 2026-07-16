import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { IconComponent } from '../common/icon';

interface MenuItem {
  name: string;
  path: string;
  icon: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, IconComponent],
  template: `
    <aside class="w-64 border-r border-slate-200 bg-white flex flex-col h-full select-none z-10 shrink-0">
      <!-- Brand Logo -->
      <div class="h-16 flex items-center px-6 gap-3 border-b border-slate-100">
        <div class="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-extrabold text-lg shadow-sm">
          A
        </div>
        <div class="flex flex-col">
          <span class="font-bold text-slate-800 text-sm tracking-wide">CodeAuditor AI</span>
          <span class="text-[10px] font-semibold text-slate-400">BUILDING CODE COMPLIANCE</span>
        </div>
      </div>

      <!-- Nav Menu -->
      <nav class="flex-1 px-4 py-6 flex flex-col gap-1.5 overflow-y-auto">
        <a
          *ngFor="let item of menuItems"
          [routerLink]="item.path"
          routerLinkActive="bg-blue-50 text-blue-600 border-blue-100 shadow-xs active-nav"
          [routerLinkActiveOptions]="{ exact: item.path === '/dashboard' }"
          class="flex items-center gap-3 px-3 py-2 text-xs font-semibold rounded-lg transition-all text-slate-600 border border-transparent hover:bg-slate-50 hover:text-slate-800"
        >
          <span class="text-slate-400 group-hover:text-blue-500">
            <app-icon [name]="item.icon" [size]="18"></app-icon>
          </span>
          {{ item.name }}
        </a>
      </nav>

      <!-- Footer Profile -->
      <div class="p-4 border-t border-slate-100 flex flex-col gap-3">
        <div *ngIf="authService.user() as user" class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-full bg-blue-100 border border-blue-200 text-blue-700 font-bold flex items-center justify-center text-xs">
            {{ user.name.substring(0, 2).toUpperCase() }}
          </div>
          <div class="flex flex-col min-w-0 flex-1">
            <span class="text-xs font-bold text-slate-800 truncate leading-none mb-1">{{ user.name }}</span>
            <span class="text-[10px] text-slate-400 truncate leading-none">{{ user.role }}</span>
          </div>
        </div>
        <button
          (click)="logout()"
          class="flex items-center justify-center gap-2 w-full px-3 py-2 text-xs font-semibold text-rose-600 bg-rose-50/50 hover:bg-rose-50 border border-rose-100/50 hover:border-rose-100 rounded-lg transition-all"
        >
          <app-icon name="logout" [size]="14"></app-icon>
          Sign Out
        </button>
      </div>
    </aside>
  `,
  styles: [`
    :host ::ng-deep .active-nav span {
      color: #2563eb !important;
    }
  `]
})
export class SidebarComponent {
  authService = inject(AuthService);

  menuItems: MenuItem[] = [
    { name: 'Dashboard', path: '/dashboard', icon: 'grid' },
    { name: 'Upload Blueprint', path: '/upload', icon: 'upload-cloud' },
    { name: 'Violations', path: '/violations', icon: 'alert-triangle' },
    { name: 'Analytics', path: '/analytics', icon: 'bar-chart' },
    { name: 'Reports', path: '/reports', icon: 'file-text' },
    { name: 'Settings', path: '/settings', icon: 'settings' },
    { name: 'Profile', path: '/profile', icon: 'user' },
    { name: 'Help', path: '/help', icon: 'help-circle' },
  ];

  logout() {
    this.authService.logout();
  }
}
