import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UploadService } from '../../services/upload.service';
import { Report } from '../../utils/constants';

// Layout Imports
import { SidebarComponent } from '../../components/layout/sidebar';
import { NavbarComponent } from '../../components/layout/navbar';
import { TopbarComponent } from '../../components/layout/topbar';
import { FooterComponent } from '../../components/layout/footer';
import { LoaderComponent } from '../../components/common/loader';
import { IconComponent } from '../../components/common/icon';

// Components
import { ComplianceHistoryComponent } from '../../components/analytics/compliance-history';

@Component({
  selector: 'app-reports-page',
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    NavbarComponent,
    TopbarComponent,
    FooterComponent,
    LoaderComponent,
    IconComponent,
    ComplianceHistoryComponent
  ],
  template: `
    <div class="flex h-screen bg-white font-sans overflow-hidden">
      <app-sidebar></app-sidebar>

      <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
        <app-navbar></app-navbar>
        <app-topbar></app-topbar>

        <app-loader *ngIf="loading()" [fullScreen]="true"></app-loader>

        <main *ngIf="!loading()" class="flex-1 overflow-y-auto p-6 flex flex-col gap-5 text-left">
          <div>
            <h2 class="text-xl font-black text-slate-800 flex items-center gap-2">
              <app-icon name="file-text" [size]="20" className="text-blue-600"></app-icon>
              Compliance Reports Registry
            </h2>
            <p class="text-xs text-slate-500 mt-1">
              Access the complete archives of historical blueprints audited by the AI auditor engine.
            </p>
          </div>

          <div class="flex-grow">
            <app-compliance-history [reports]="reports()"></app-compliance-history>
          </div>
        </main>

        <app-footer></app-footer>
      </div>
    </div>
  `
})
export class ReportsComponent implements OnInit {
  private uploadService = inject(UploadService);

  reports = signal<Report[]>([]);
  loading = signal(true);

  ngOnInit() {
    this.fetchReports();
  }

  async fetchReports() {
    try {
      const data = await this.uploadService.getReports();
      this.reports.set(data);
    } catch (e) {
      console.error(e);
    } finally {
      this.loading.set(false);
    }
  }
}
