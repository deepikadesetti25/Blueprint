import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Report } from '../../utils/constants';
import { formatDate, getScoreColor } from '../../utils/helpers';
import { ReportService } from '../../services/report.service';
import { BadgeComponent } from '../common/badge';
import { IconComponent } from '../common/icon';

@Component({
  selector: 'app-recent-reports',
  standalone: true,
  imports: [CommonModule, BadgeComponent, IconComponent],
  template: `
    <div class="bg-white rounded-xl border border-slate-200 shadow-soft overflow-hidden">
      <div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <h4 class="text-xs font-bold text-slate-800">Compliance Audit Reports</h4>
        <button
          (click)="goToAllReports()"
          class="text-[10px] font-bold text-blue-600 hover:text-blue-800 transition-colors"
        >
          View all reports
        </button>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <th class="px-5 py-3">Blueprint File</th>
              <th class="px-5 py-3">Audit Date</th>
              <th class="px-5 py-3">Standard</th>
              <th class="px-5 py-3 text-center">Score</th>
              <th class="px-5 py-3">Status</th>
              <th class="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-150 text-xs">
            <tr *ngIf="reports.length === 0">
              <td colSpan="6" class="px-5 py-10 text-center text-slate-400">
                No audits found. Upload a blueprint to begin compliance checking.
              </td>
            </tr>
            <tr
              *ngFor="let report of reports"
              (click)="viewReport(report)"
              [class]="'hover:bg-slate-50/50 transition-colors ' + (report.status === 'Completed' ? 'cursor-pointer' : '')"
            >
              <td class="px-5 py-3.5 font-bold text-slate-700 max-w-xs truncate">
                {{ report.name }}
              </td>
              <td class="px-5 py-3.5 text-slate-500">
                {{ getFormattedDate(report.uploadDate) }}
              </td>
              <td class="px-5 py-3.5">
                <span class="font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded text-[10px]">
                  {{ report.codeStandard }}
                </span>
              </td>
              <td class="px-5 py-3.5 text-center">
                <span
                  *ngIf="report.status === 'Completed'; else noScore"
                  [class]="'px-2 py-0.5 rounded-full font-bold text-[11px] border ' + getScoreClass(report.complianceScore)"
                >
                  {{ report.complianceScore }}%
                </span>
                <ng-template #noScore>
                  <span class="text-slate-400 font-medium">--</span>
                </ng-template>
              </td>
              <td class="px-5 py-3.5">
                <app-badge *ngIf="report.status === 'Completed'" variant="success">Completed</app-badge>
                <app-badge *ngIf="report.status === 'Auditing'" variant="warning" className="animate-pulse">Auditing</app-badge>
                <app-badge *ngIf="report.status !== 'Completed' && report.status !== 'Auditing'" variant="neutral">Failed</app-badge>
              </td>
              <td class="px-5 py-3.5 text-right">
                <div class="flex items-center justify-end gap-1.5" (click)="stopPropagation($event)">
                  <ng-container *ngIf="report.status === 'Completed'; else analyzing">
                    <button
                      (click)="goToReport(report.id)"
                      class="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-all"
                      title="View Report details"
                    >
                      <app-icon name="eye" [size]="15"></app-icon>
                    </button>
                    <button
                      (click)="handleDownload(report.id)"
                      class="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-all"
                      title="Download PDF Summary"
                    >
                      <app-icon name="download" [size]="15"></app-icon>
                    </button>
                  </ng-container>
                  <ng-template #analyzing>
                    <div class="flex items-center gap-1 text-[10px] text-amber-500 font-medium px-2 py-0.5">
                      <span class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
                      Analyzing plan...
                    </div>
                  </ng-template>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class RecentReportsComponent {
  @Input() reports: Report[] = [];

  private router = inject(Router);
  private reportService = inject(ReportService);

  getFormattedDate(dateString: string): string {
    return formatDate(dateString);
  }

  getScoreClass(score: number): string {
    return getScoreColor(score);
  }

  goToAllReports() {
    this.router.navigate(['/reports']);
  }

  viewReport(report: Report) {
    if (report.status === 'Completed') {
      this.router.navigate([`/report/${report.id}`]);
    }
  }

  goToReport(id: string) {
    this.router.navigate([`/report/${id}`]);
  }

  async handleDownload(id: string) {
    await this.reportService.downloadReportPdf(id);
    alert('Report PDF generated and download started.');
  }

  stopPropagation(event: MouseEvent) {
    event.stopPropagation();
  }
}
