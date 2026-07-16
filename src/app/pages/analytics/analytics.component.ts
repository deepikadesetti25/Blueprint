import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalyticsService } from '../../services/analytics.service';

// Layout Imports
import { SidebarComponent } from '../../components/layout/sidebar';
import { NavbarComponent } from '../../components/layout/navbar';
import { TopbarComponent } from '../../components/layout/topbar';
import { FooterComponent } from '../../components/layout/footer';
import { LoaderComponent } from '../../components/common/loader';
import { IconComponent } from '../../components/common/icon';

// Analytics Widgets
import { AnalyticsCardsComponent } from '../../components/analytics/analytics-cards';
import { RiskStatisticsComponent } from '../../components/analytics/risk-statistics';
import {
  ComplianceChartComponent,
  ViolationChartComponent,
  MonthlyReportsChartComponent
} from '../../components/charts/charts';

@Component({
  selector: 'app-analytics-page',
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    NavbarComponent,
    TopbarComponent,
    FooterComponent,
    LoaderComponent,
    IconComponent,
    AnalyticsCardsComponent,
    RiskStatisticsComponent,
    ComplianceChartComponent,
    ViolationChartComponent,
    MonthlyReportsChartComponent
  ],
  template: `
    <div class="flex h-screen bg-white font-sans overflow-hidden">
      <app-sidebar></app-sidebar>

      <div class="flex-grow flex flex-col min-w-0 overflow-hidden">
        <app-navbar></app-navbar>
        <app-topbar></app-topbar>

        <app-loader *ngIf="loading()" [fullScreen]="true"></app-loader>

        <main *ngIf="!loading()" class="flex-1 overflow-y-auto p-6 flex flex-col gap-6 text-left">
          <div>
            <h2 class="text-xl font-black text-slate-800 flex items-center gap-2">
              <app-icon name="bar-chart" [size]="20" className="text-blue-600"></app-icon>
              Compliance Performance Analytics
            </h2>
            <p class="text-xs text-slate-500 mt-1">
              Deep dive into historical audit reports, average blueprint compliance trends, and risk statistics.
            </p>
          </div>

          <!-- Quick Metrics -->
          <app-analytics-cards [trends]="trends()"></app-analytics-cards>

          <!-- Core Graphs -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Historical chart -->
            <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-soft lg:col-span-2">
              <h4 class="text-xs font-bold text-slate-800 mb-4 font-black">Historical Compliance Score Trajectory</h4>
              <app-compliance-chart [data]="trends()"></app-compliance-chart>
            </div>

            <!-- Severity statistics cards -->
            <app-risk-statistics [stats]="stats()"></app-risk-statistics>
          </div>

          <!-- Second Row Charts -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Category breakdown -->
            <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-soft">
              <h4 class="text-xs font-bold text-slate-800 mb-4 font-black">Violations Frequency by Building System</h4>
              <app-violation-chart [data]="violations()"></app-violation-chart>
            </div>

            <!-- Audit volume -->
            <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-soft">
              <h4 class="text-xs font-bold text-slate-800 mb-4 font-black">Audit Pass / Deficit Monthly Ratios</h4>
              <app-monthly-reports-chart [data]="monthly()"></app-monthly-reports-chart>
            </div>
          </div>
        </main>

        <app-footer></app-footer>
      </div>
    </div>
  `
})
export class AnalyticsComponent implements OnInit {
  private analyticsService = inject(AnalyticsService);

  loading = signal(true);
  trends = signal<any>(null);
  violations = signal<any>(null);
  monthly = signal<any>(null);
  stats = signal<any>(null);

  ngOnInit() {
    this.loadAnalytics();
  }

  async loadAnalytics() {
    try {
      const dataTrends = await this.analyticsService.getComplianceTrends();
      const dataViolations = await this.analyticsService.getViolationDistribution();
      const dataMonthly = await this.analyticsService.getMonthlyActivity();
      const dataStats = await this.analyticsService.getRiskStatistics();

      this.trends.set(dataTrends);
      this.violations.set(dataViolations);
      this.monthly.set(dataMonthly);
      this.stats.set(dataStats);
    } catch (err) {
      console.error(err);
    } finally {
      this.loading.set(false);
    }
  }
}
