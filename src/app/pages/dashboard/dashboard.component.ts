import { Component, OnInit, OnDestroy, inject, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UploadService } from '../../services/upload.service';
import { AnalyticsService } from '../../services/analytics.service';
import { NotificationService } from '../../services/notification.service';
import { calculateViolationStats } from '../../utils/helpers';
import { Report } from '../../utils/constants';

// Layout Imports
import { SidebarComponent } from '../../components/layout/sidebar';
import { NavbarComponent } from '../../components/layout/navbar';
import { TopbarComponent } from '../../components/layout/topbar';
import { FooterComponent } from '../../components/layout/footer';

// Widget Imports
import { QuickActionsComponent } from '../../components/dashboard/quick-actions';
import { StatisticsCardsComponent } from '../../components/dashboard/statistics-cards';
import { ComplianceChartComponent, StatusPieChartComponent, MonthlyReportsChartComponent } from '../../components/charts/charts';
import { ComplianceOverviewComponent } from '../../components/dashboard/compliance-overview';
import { RecentReportsComponent } from '../../components/dashboard/recent-reports';
import { RecentUploadsComponent } from '../../components/dashboard/recent-uploads';
import { DashboardCardsComponent } from '../../components/dashboard/dashboard-cards';
import { LoaderComponent } from '../../components/common/loader';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    NavbarComponent,
    TopbarComponent,
    FooterComponent,
    QuickActionsComponent,
    StatisticsCardsComponent,
    ComplianceChartComponent,
    StatusPieChartComponent,
    MonthlyReportsChartComponent,
    ComplianceOverviewComponent,
    RecentReportsComponent,
    RecentUploadsComponent,
    DashboardCardsComponent,
    LoaderComponent,
  ],
  template: `
    <div class="flex h-screen bg-white font-sans overflow-hidden">
      <app-sidebar></app-sidebar>

      <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
        <app-navbar></app-navbar>
        <app-topbar></app-topbar>

        <app-loader *ngIf="loading()" [fullScreen]="true"></app-loader>

        <!-- Scrollable Dashboard Panel -->
        <main *ngIf="!loading()" class="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          <!-- Quick Actions -->
          <app-quick-actions></app-quick-actions>

          <!-- Core Metrics -->
          <app-statistics-cards [reports]="reports()"></app-statistics-cards>

          <!-- Charts Row -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Compliance Trend Chart -->
            <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-soft lg:col-span-2 text-left">
              <h4 class="text-xs font-bold text-slate-800 mb-4 font-black">Historical Compliance Score Trajectory</h4>
              <app-compliance-chart [data]="analytics()?.trends"></app-compliance-chart>
            </div>

            <!-- Severity Doughnut Chart -->
            <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-soft text-left">
              <h4 class="text-xs font-bold text-slate-800 mb-4 font-black">Active Severity Breakdown</h4>
              <app-status-pie-chart
                [high]="violationStats().high || 4"
                [medium]="violationStats().medium || 6"
                [low]="violationStats().low || 8"
              ></app-status-pie-chart>
            </div>
          </div>

          <!-- Second Row Charts & Tables -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Activity Chart -->
            <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-soft text-left">
              <h4 class="text-xs font-bold text-slate-800 mb-4 font-black">Monthly Blueprint Auditing Volume</h4>
              <app-monthly-reports-chart [data]="analytics()?.activity"></app-monthly-reports-chart>
            </div>

            <!-- Compliance Failures Deficit List -->
            <div class="lg:col-span-2">
              <app-compliance-overview [reports]="reports()"></app-compliance-overview>
            </div>
          </div>

          <!-- Recent list layout -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div class="lg:col-span-2">
              <app-recent-reports [reports]="reports()"></app-recent-reports>
            </div>
            <div>
              <app-recent-uploads [reports]="reports()"></app-recent-uploads>
            </div>
          </div>

          <!-- Info/Guide banner cards -->
          <app-dashboard-cards></app-dashboard-cards>
        </main>

        <app-footer></app-footer>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  private uploadService = inject(UploadService);
  private analyticsService = inject(AnalyticsService);
  private notificationService = inject(NotificationService);

  reports = signal<Report[]>([]);
  analytics = signal<any>(null);
  loading = signal(true);
  violationStats = signal<any>({ total: 0, high: 0, medium: 0, low: 0 });

  ngOnInit() {
    this.fetchDashboardData();
  }

  async fetchDashboardData() {
    try {
      const reportsData = await this.uploadService.getReports();
      this.reports.set(reportsData);

      const trends = await this.analyticsService.getComplianceTrends();
      const activity = await this.analyticsService.getMonthlyActivity();
      this.analytics.set({ trends, activity });

      // Calculate severity breakdown stats
      const completed = reportsData.filter((r) => r.status === 'Completed');
      const allViolations = completed.reduce((arr, r) => [...arr, ...r.violations], [] as any[]);
      this.violationStats.set(calculateViolationStats(allViolations));
    } catch (err) {
      console.error('Failed to fetch dashboard data', err);
    } finally {
      this.loading.set(false);
    }
  }

  @HostListener('window:audit_completed', ['$event'])
  handleAuditComplete(event: any) {
    const { reportName, violationsCount } = event.detail;
    this.notificationService.addNotification(
      'Compliance Check Complete',
      `Blueprint "${reportName}" has completed auditing. ${violationsCount} violations identified.`,
      'success'
    );
    this.fetchDashboardData(); // Refresh list to show newly audited report
  }
}
