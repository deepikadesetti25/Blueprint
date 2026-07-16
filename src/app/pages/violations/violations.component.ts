import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UploadService } from '../../services/upload.service';
import { ReportService } from '../../services/report.service';
import { NotificationService } from '../../services/notification.service';
import { Report, Violation } from '../../utils/constants';

// Layout Imports
import { SidebarComponent } from '../../components/layout/sidebar';
import { NavbarComponent } from '../../components/layout/navbar';
import { TopbarComponent } from '../../components/layout/topbar';
import { FooterComponent } from '../../components/layout/footer';
import { LoaderComponent } from '../../components/common/loader';
import { IconComponent } from '../../components/common/icon';

// Components
import { ViolationListComponent } from '../../components/report/violation-list';

interface ViolationWithContext extends Violation {
  reportId: string;
  blueprintName: string;
}

@Component({
  selector: 'app-violations-page',
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    NavbarComponent,
    TopbarComponent,
    FooterComponent,
    LoaderComponent,
    IconComponent,
    ViolationListComponent
  ],
  template: `
    <div class="flex h-screen bg-white font-sans overflow-hidden">
      <app-sidebar></app-sidebar>

      <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
        <app-navbar></app-navbar>
        <app-topbar></app-topbar>

        <app-loader *ngIf="loading()" [fullScreen]="true"></app-loader>

        <main *ngIf="!loading()" class="flex-1 overflow-hidden p-6 flex flex-col gap-5 text-left">
          <div>
            <h2 class="text-xl font-black text-slate-800 flex items-center gap-2">
              <app-icon name="alert-triangle" [size]="20" className="text-rose-500 animate-pulse"></app-icon>
              Active Violations Registry
            </h2>
            <p class="text-xs text-slate-500 mt-1">
              Browse, search, and update resolution states for all code infractions discovered by CodeAuditor AI.
            </p>
          </div>

          <div class="flex-1 min-h-0 bg-white border border-slate-200 rounded-xl p-5 shadow-soft">
            <app-violation-list
              [violations]="violations()"
              [selectedViolation]="selectedViolation()"
              (onSelectViolation)="setSelectedViolation($event)"
              (onStatusChange)="handleStatusChange($event)"
            ></app-violation-list>
          </div>
        </main>

        <app-footer></app-footer>
      </div>
    </div>
  `
})
export class ViolationsComponent implements OnInit {
  private uploadService = inject(UploadService);
  private reportService = inject(ReportService);
  private notificationService = inject(NotificationService);

  violations = signal<ViolationWithContext[]>([]);
  selectedViolation = signal<Violation | null>(null);
  loading = signal(true);

  ngOnInit() {
    this.fetchViolations();
  }

  async fetchViolations() {
    try {
      const reports = await this.uploadService.getReports();
      const completed = reports.filter((r) => r.status === 'Completed');

      // Compile all violations from reports with blueprint source context
      const compiled: ViolationWithContext[] = completed.reduce((arr, report) => {
        const violsWithContext = report.violations.map((v) => ({
          ...v,
          reportId: report.id,
          blueprintName: report.name,
        }));
        return [...arr, ...violsWithContext];
      }, [] as ViolationWithContext[]);

      this.violations.set(compiled);
      if (compiled.length > 0) {
        this.selectedViolation.set(compiled[0]);
      }
    } catch (err) {
      console.error(err);
      this.notificationService.showToast('Failed to load violations registry', 'danger');
    } finally {
      this.loading.set(false);
    }
  }

  async handleStatusChange(event: { id: string; status: 'Open' | 'Resolved' | 'Disputed' }) {
    try {
      const targetViol = this.violations().find((v) => v.id === event.id);
      if (!targetViol) return;

      await this.reportService.updateViolationStatus(targetViol.reportId, event.id, event.status as 'Open' | 'Resolved');
      this.notificationService.showToast(`Status updated to ${event.status}.`, 'success');
      this.fetchViolations(); // Reload compiled violations
    } catch (err) {
      console.error(err);
      this.notificationService.showToast('Failed to update status', 'danger');
    }
  }

  setSelectedViolation(viol: Violation) {
    this.selectedViolation.set(viol);
  }
}
