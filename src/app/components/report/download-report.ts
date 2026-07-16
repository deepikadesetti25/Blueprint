import { Component, Input, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportService } from '../../services/report.service';
import { ButtonComponent } from '../common/button';
import { IconComponent } from '../common/icon';

@Component({
  selector: 'app-download-report',
  standalone: true,
  imports: [CommonModule, ButtonComponent, IconComponent],
  template: `
    <app-button
      variant="secondary"
      size="sm"
      [disabled]="isDownloading()"
      (onClick)="handleDownload()"
      className="flex items-center gap-1.5 font-bold"
    >
      <ng-container *ngIf="isDownloading(); else standardTemplate">
        <app-icon name="plus" [size]="14" className="animate-spin text-slate-400 rotate-45"></app-icon>
        <span>Exporting...</span>
      </ng-container>
      <ng-template #standardTemplate>
        <app-icon name="download" [size]="14" className="text-slate-500"></app-icon>
        <span>Export Audit PDF</span>
      </ng-template>
    </app-button>
  `
})
export class DownloadReportComponent {
  @Input() reportId!: string;
  private reportService = inject(ReportService);

  isDownloading = signal(false);

  async handleDownload() {
    this.isDownloading.set(true);
    try {
      await this.reportService.downloadReportPdf(this.reportId);
      alert('Your compliance audit report PDF download has started.');
    } catch (err) {
      console.error(err);
      alert('Failed to export PDF.');
    } finally {
      this.isDownloading.set(false);
    }
  }
}
