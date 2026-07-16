import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ReportService } from '../../services/report.service';
import { NotificationService } from '../../services/notification.service';
import { Report, Violation } from '../../utils/constants';

// Layout & Reusable Widgets
import { SidebarComponent } from '../../components/layout/sidebar';
import { NavbarComponent } from '../../components/layout/navbar';
import { TopbarComponent } from '../../components/layout/topbar';
import { FooterComponent } from '../../components/layout/footer';
import { LoaderComponent } from '../../components/common/loader';
import { IconComponent } from '../../components/common/icon';

// Report Inspectors
import { PDFViewerComponent } from '../../components/pdf/pdf-viewer';
import { DownloadReportComponent } from '../../components/report/download-report';
import { ComplianceScoreCardComponent } from '../../components/report/compliance-score-card';
import { ComplianceSummaryComponent } from '../../components/report/compliance-summary';
import { RecommendationCardComponent } from '../../components/report/recommendation-card';
import { ViolationListComponent } from '../../components/report/violation-list';
import { AIChatComponent } from '../../components/chat/ai-chat';

@Component({
  selector: 'app-compliance-report-page',
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    NavbarComponent,
    TopbarComponent,
    FooterComponent,
    LoaderComponent,
    IconComponent,
    PDFViewerComponent,
    DownloadReportComponent,
    ComplianceScoreCardComponent,
    ComplianceSummaryComponent,
    RecommendationCardComponent,
    ViolationListComponent,
    AIChatComponent
  ],
  template: `
    <div class="flex h-screen bg-white font-sans overflow-hidden">
      <app-sidebar></app-sidebar>

      <div class="flex-grow flex flex-col min-w-0 overflow-hidden">
        <app-navbar></app-navbar>
        <app-topbar></app-topbar>

        <app-loader *ngIf="loading()" [fullScreen]="true"></app-loader>

        <!-- Main interactive split workspace -->
        <div *ngIf="!loading() && report()" class="flex-grow flex flex-col md:flex-row min-h-0 overflow-hidden text-left">

          <!-- Left blueprint workspace -->
          <div class="flex-grow flex flex-col min-h-0 border-r border-slate-200">
            <div class="p-4 bg-white border-b border-slate-200 flex items-center justify-between shrink-0">
              <button
                (click)="goToDashboard()"
                class="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors"
              >
                <app-icon name="chevron-left" [size]="16"></app-icon>
                <span>Return to Dashboard</span>
              </button>
              <app-download-report [reportId]="report()!.id"></app-download-report>
            </div>

            <!-- Interactive Drawing Canvas -->
            <app-pdf-viewer
              [report]="report()!"
              [selectedViolation]="selectedViolation()"
              (onSelectViolation)="setSelectedViolation($event)"
            ></app-pdf-viewer>
          </div>

          <!-- Right compliance report inspector drawer -->
          <div class="w-full md:w-96 flex flex-col bg-slate-50 shrink-0 h-full overflow-hidden border-l border-slate-200">

            <!-- Quick Summary Cards (Score and metadata summary) -->
            <div class="p-4 bg-white border-b border-slate-250 flex flex-col gap-4 shrink-0">
              <app-compliance-score-card [score]="report()!.complianceScore"></app-compliance-score-card>
              <app-compliance-summary [report]="report()!"></app-compliance-summary>
            </div>

            <!-- Controls Tabs -->
            <div class="flex bg-white border-b border-slate-200 text-xs shrink-0 select-none font-bold">
              <button
                (click)="setActiveTab('violations')"
                [class]="'flex-1 py-3 text-center border-b-2 transition-all flex items-center justify-center gap-1.5 ' + 
                  (activeTab() === 'violations' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700')"
              >
                <app-icon name="sliders" [size]="13"></app-icon>
                <span>Violations</span>
              </button>

              <button
                (click)="setActiveTab('recommendations')"
                [class]="'flex-1 py-3 text-center border-b-2 transition-all flex items-center justify-center gap-1.5 ' + 
                  (activeTab() === 'recommendations' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700')"
              >
                <app-icon name="info" [size]="13"></app-icon>
                <span>Remediation</span>
              </button>

              <button
                (click)="setActiveTab('chat')"
                [class]="'flex-1 py-3 text-center border-b-2 transition-all flex items-center justify-center gap-1.5 ' + 
                  (activeTab() === 'chat' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700')"
              >
                <app-icon name="message-square" [size]="13"></app-icon>
                <span>AI Copilot</span>
              </button>
            </div>

            <!-- Scrollable Tab Panels -->
            <div class="flex-grow overflow-y-auto p-4 min-h-0">
              <div *ngIf="activeTab() === 'violations'" class="h-full">
                <app-violation-list
                  [violations]="report()!.violations"
                  [selectedViolation]="selectedViolation()"
                  (onSelectViolation)="setSelectedViolation($event)"
                  (onStatusChange)="handleStatusChange($event)"
                ></app-violation-list>
              </div>

              <div *ngIf="activeTab() === 'recommendations'">
                <app-recommendation-card [report]="report()!"></app-recommendation-card>
              </div>

              <div *ngIf="activeTab() === 'chat'">
                <app-ai-chat></app-ai-chat>
              </div>
            </div>

          </div>
        </div>

        <app-footer></app-footer>
      </div>
    </div>
  `
})
export class ComplianceReportComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private reportService = inject(ReportService);
  private notificationService = inject(NotificationService);

  report = signal<Report | null>(null);
  selectedViolation = signal<Violation | null>(null);
  loading = signal(true);
  activeTab = signal<'violations' | 'recommendations' | 'chat'>('violations');

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.fetchReport(id);
      } else {
        this.router.navigate(['/dashboard']);
      }
    });
  }

  async fetchReport(id: string) {
    this.loading.set(true);
    try {
      const data = await this.reportService.getReportById(id);
      if (data) {
        this.report.set(data);
        if (data.violations && data.violations.length > 0) {
          this.selectedViolation.set(data.violations[0]);
        }
      } else {
        this.notificationService.showToast('Report not found', 'danger');
        this.router.navigate(['/dashboard']);
      }
    } catch (err) {
      console.error(err);
      this.notificationService.showToast('Error loading report', 'danger');
    } finally {
      this.loading.set(false);
    }
  }

  async handleStatusChange(event: { id: string; status: 'Open' | 'Resolved' | 'Disputed' }) {
    const reportData = this.report();
    if (!reportData) return;

    try {
      const updatedReport = await this.reportService.updateViolationStatus(
        reportData.id,
        event.id,
        event.status as 'Open' | 'Resolved' // we can cast disputed back as Open or manage in service
      );
      this.report.set(updatedReport);

      // Update selected violation reference
      const updatedViol = updatedReport.violations.find((v) => v.id === event.id);
      if (updatedViol) {
        this.selectedViolation.set(updatedViol);
      }

      this.notificationService.showToast(`Violation status updated to ${event.status}.`, 'success');
    } catch (err) {
      console.error(err);
      this.notificationService.showToast('Failed to update status', 'danger');
    }
  }

  setSelectedViolation(viol: Violation) {
    this.selectedViolation.set(viol);
  }

  setActiveTab(tab: 'violations' | 'recommendations' | 'chat') {
    this.activeTab.set(tab);
  }

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }
}
