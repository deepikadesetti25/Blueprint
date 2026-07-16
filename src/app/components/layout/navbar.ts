import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, RouterLink } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from '../../services/auth.service';
import { AvatarComponent } from '../common/avatar';
import { NotificationBellComponent } from '../notifications/notification-bell';
import { IconComponent } from '../common/icon';

interface Crumb {
  name: string;
  path: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, AvatarComponent, NotificationBellComponent, IconComponent],
  template: `
    <header class="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 select-none shrink-0 z-10">
      <!-- Breadcrumbs -->
      <nav class="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
        <ng-container *ngFor="let crumb of breadcrumbs(); let idx = index">
          <app-icon *ngIf="idx > 0" name="chevron-right" [size]="14" className="text-slate-300"></app-icon>
          <span *ngIf="idx === breadcrumbs().length - 1; else linkTemplate" class="text-slate-800 font-bold">
            {{ crumb.name }}
          </span>
          <ng-template #linkTemplate>
            <a [routerLink]="crumb.path" class="hover:text-blue-600 transition-colors">
              {{ crumb.name }}
            </a>
          </ng-template>
        </ng-container>
      </nav>

      <!-- Right Controls -->
      <div class="flex items-center gap-3">
        <app-notification-bell></app-notification-bell>

        <div class="h-5 w-px bg-slate-200"></div>

        <a *ngIf="authService.user() as user" routerLink="/profile" class="flex items-center gap-2 hover:opacity-85 transition-opacity">
          <app-avatar [name]="user.name" size="sm"></app-avatar>
          <div class="hidden md:flex flex-col text-left">
            <span class="text-xs font-bold text-slate-800 leading-tight">{{ user.name }}</span>
            <span class="text-[10px] text-slate-400 leading-tight">{{ user.company }}</span>
          </div>
        </a>
      </div>
    </header>
  `
})
export class NavbarComponent {
  authService = inject(AuthService);
  private router = inject(Router);

  breadcrumbs = signal<Crumb[]>([]);

  constructor() {
    // Initial calculation
    this.breadcrumbs.set(this.getBreadcrumbs());

    // Recalculate on router changes
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd)
    ).subscribe(() => {
      this.breadcrumbs.set(this.getBreadcrumbs());
    });
  }

  private getBreadcrumbs(): Crumb[] {
    const url = this.router.url.split('?')[0];
    const paths = url.split('/').filter((p) => p);
    if (paths.length === 0) return [{ name: 'Home', path: '/' }];

    const breadcrumbs = [{ name: 'Portal', path: '/dashboard' }];
    let currentPath = '';

    paths.forEach((path) => {
      currentPath += `/${path}`;
      let name = path.charAt(0).toUpperCase() + path.slice(1);
      if (path.startsWith('rep-') || path === ':id') {
        name = 'Report Details';
      }
      breadcrumbs.push({ name, path: currentPath });
    });

    // Filter duplicate or unnecessary path items (e.g. if page is just /dashboard)
    if (paths[0] === 'dashboard') {
      return [{ name: 'Portal', path: '/dashboard' }];
    }

    return breadcrumbs;
  }
}
