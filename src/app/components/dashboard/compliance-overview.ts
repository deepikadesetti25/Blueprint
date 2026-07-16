import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Report, Violation } from '../../utils/constants';
import { IconComponent } from '../common/icon';

interface ChapterDeficit {
  name: string;
  count: number;
}

@Component({
  selector: 'app-compliance-overview',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="bg-white rounded-xl border border-slate-200 shadow-soft p-5 flex flex-col gap-4 text-left">
      <h4 class="text-xs font-bold text-slate-800">Compliance Deficit Analysis</h4>

      <div class="flex flex-col gap-4">
        <!-- Core summary -->
        <div class="bg-slate-50 border border-slate-100 p-4 rounded-lg flex items-center justify-between text-xs">
          <div class="flex items-center gap-2 text-slate-600 font-semibold">
            <app-icon name="check-circle" [size]="16" className="text-emerald-500"></app-icon>
            <span>Audited Files:</span>
          </div>
          <span class="font-bold text-slate-800">{{ completedCount }} Blueprints</span>
        </div>

        <!-- Top failing categories -->
        <div class="flex flex-col gap-2">
          <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Top Code Failure Areas</span>
          <span *ngIf="topChapters.length === 0" class="text-xs text-slate-400 text-center py-2">
            No failures logged yet.
          </span>
          <div *ngFor="let chap of topChapters" class="flex items-center justify-between text-xs py-1">
            <div class="flex items-center gap-2 font-medium text-slate-700 min-w-0">
              <app-icon name="file-text" [size]="14" className="text-blue-500 shrink-0"></app-icon>
              <span class="truncate">{{ chap.name }}</span>
            </div>
            <span class="font-bold text-rose-600 shrink-0 bg-rose-50 px-2 py-0.5 rounded-full text-[10px]">
              {{ chap.count }} {{ chap.count === 1 ? 'failure' : 'failures' }}
            </span>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ComplianceOverviewComponent implements OnChanges {
  @Input() reports: Report[] = [];

  completedCount = 0;
  topChapters: ChapterDeficit[] = [];

  ngOnChanges(): void {
    const completed = this.reports.filter((r) => r.status === 'Completed');
    this.completedCount = completed.length;

    const allViolations: Violation[] = completed.reduce((arr, r) => [...arr, ...r.violations], [] as Violation[]);

    // Calculate top failing chapters
    const chapterCounts = allViolations.reduce((acc: { [key: string]: number }, v) => {
      const match = v.codeSection.match(/(?:Section|ADA|NFPA)\s+(\d+)/i);
      const secNum = match ? match[1] : 'General';
      let label = `Section ${secNum}`;

      if (secNum.startsWith('10')) label = 'Section 10 (Means of Egress)';
      else if (secNum.startsWith('11') || secNum.startsWith('40')) label = 'ADA Chapter 4 (Accessibility)';
      else if (secNum.startsWith('8')) label = 'Section 8 (Fire/Smoke Protection)';
      else if (secNum.startsWith('9')) label = 'Section 9 (Fire Protection Systems)';

      acc[label] = (acc[label] || 0) + 1;
      return acc;
    }, {});

    this.topChapters = Object.entries(chapterCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);
  }
}
