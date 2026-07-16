import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Layout Imports
import { SidebarComponent } from '../../components/layout/sidebar';
import { NavbarComponent } from '../../components/layout/navbar';
import { TopbarComponent } from '../../components/layout/topbar';
import { FooterComponent } from '../../components/layout/footer';
import { IconComponent } from '../../components/common/icon';

// Profile Card
import { ProfileCardComponent } from '../../components/profile/profile-card';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    NavbarComponent,
    TopbarComponent,
    FooterComponent,
    IconComponent,
    ProfileCardComponent
  ],
  template: `
    <div class="flex h-screen bg-white font-sans overflow-hidden">
      <app-sidebar></app-sidebar>

      <div class="flex-grow flex flex-col min-w-0 overflow-hidden">
        <app-navbar></app-navbar>
        <app-topbar></app-topbar>

        <main class="flex-1 overflow-y-auto p-6 flex flex-col gap-5 text-left max-w-4xl">
          <div>
            <h2 class="text-xl font-black text-slate-800 flex items-center gap-2">
              <app-icon name="user" [size]="20" className="text-blue-600"></app-icon>
              User Profile Workspace
            </h2>
            <p class="text-xs text-slate-500 mt-1">
              View and edit profile details, title role descriptions, and company details.
            </p>
          </div>

          <div class="flex-grow">
            <app-profile-card></app-profile-card>
          </div>
        </main>

        <app-footer></app-footer>
      </div>
    </div>
  `
})
export class ProfileComponent {}
