import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonComponent } from '../../components/common/button';
import { IconComponent } from '../../components/common/icon';

@Component({
  selector: 'app-not-found-page',
  standalone: true,
  imports: [CommonModule, ButtonComponent, IconComponent],
  template: `
    <div class="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center font-sans">
      <div class="bg-white max-w-md w-full p-8 rounded-2xl border border-slate-200 shadow-glass flex flex-col items-center gap-4">
        <div class="p-4 bg-rose-50 text-rose-500 rounded-full border border-rose-100">
          <app-icon name="alert-triangle" [size]="32" className="text-rose-500"></app-icon>
        </div>

        <h2 class="text-xl font-black text-slate-800">404 - Page Not Found</h2>
        <p class="text-xs text-slate-500 leading-relaxed max-w-xs">
          The compliance route you are attempting to visit does not exist or has been relocated in the directory.
        </p>

        <app-button (onClick)="goToDashboard()" className="mt-2 w-full py-2.5 font-bold">
          Return to Dashboard
        </app-button>
      </div>
    </div>
  `
})
export class NotFoundComponent {
  private router = inject(Router);

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }
}
