import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Report } from '../../utils/constants';
import { formatDate } from '../../utils/helpers';
import { IconComponent } from '../common/icon';

interface SeverityBreakdown {
  label: string;
  count: number;
  bg: string;
}

@Component({
  selector: 'app-compliance-summary',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="bg-white rounded-xl border border-slate-200 shadow-soft p-5 flex flex-col gap-4 text-left">
      <h4 class="text-xs font-bold text-slate-800">Compliance Parameters</h4>

      <!-- Meta grid -->
      <div class="grid grid-cols-2 gap-4 border-b border-slate-100 pb-4 text-xs">
        <div class="flex items-center gap-2">
          <app-icon name="file-text" [size]="15" className="text-slate-400"></app-icon>
          <div class="flex flex-col min-w-0">
            <span class="text-[10px] text-slate-400 uppercase font-bold">Blueprint File</span>
            <span class="font-bold text-slate-700 truncate" [title]="report.name">{{ report.name }}</span>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <app-icon name="help-circle" [size]="15" className="text-slate-400"></app-icon>
          <div class="flex flex-col">
            <span class="text-[10px] text-slate-400 uppercase font-bold">Audit Executed</span>
            <span class="font-bold text-slate-700">{{ getFormattedDate(report.uploadDate) }}</span>
          </div>
        </div>

        <div class="flex items-center gap-2 mt-1">
          <app-icon name="info" [size]="15" className="text-slate-400"></app-icon>
          <div class="flex flex-col">
            <span class="text-[10px] text-slate-400 uppercase font-bold">Code Version</span>
            <span class="font-bold text-slate-700">{{ report.codeStandard }}</span>
          </div>
        </div>

        <div class="flex items-center gap-2 mt-1">
          <app-icon name="alert-triangle" [size]="15" className="text-slate-400"></app-icon>
          <div class="flex flex-col">
            <span class="text-[10px] text-slate-400 uppercase font-bold">Total Failures</span>
            <span class="font-bold text-slate-700">{{ report.violations?.length || 0 }} logged</span>
          </div>
        </div>
      </div>

      <!-- Severity pill breakdown -->
      <div class="flex flex-col gap-2">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Severity Breakdown</span>
        <div class="grid grid-cols-3 gap-3">
          <div *ngFor="let stat of stats" [class]="'p-3 rounded-lg border text-center flex flex-col gap-0.5 ' + stat.bg">
            <span class="text-[9px] font-bold uppercase tracking-wider opacity-80">{{ stat.label }}</span>
            <span class="text-lg font-black">{{ stat.count }}</span>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ComplianceSummaryComponent implements OnChanges {
  @Input() report!: Report;

  stats: SeverityBreakdown[] = [];

  ngOnChanges(): void {
    if (!this.report) return;
    const violations = this.report.violations || [];
    const highCount = violations.filter((v) => v.severity === 'High').length;
    const mediumCount = violations.filter((v) => v.severity === 'Medium').length;
    const lowCount = violations.filter((v) => v.severity === 'Low').length;

    this.stats = [
      { label: 'High Severity', count: highCount, bg: 'bg-red-50 text-red-700 border-red-150' },
      { label: 'Medium Severity', count: mediumCount, bg: 'bg-amber-50 text-amber-700 border-amber-150' },
      { label: 'Low Severity', count: lowCount, bg: 'bg-blue-50 text-blue-700 border-blue-150' },
    ];
  }

  getFormattedDate(dateString: string): string {
    return formatDate(dateString);
  }
}
