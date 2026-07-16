import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Report } from '../../utils/constants';
import { IconComponent } from '../common/icon';

interface Stat {
  title: string;
  value: string | number;
  sub: string;
  icon: string;
  iconClass: string;
  bg: string;
}

@Component({
  selector: 'app-statistics-cards',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <div
        *ngFor="let stat of stats"
        class="bg-white p-5 rounded-xl border border-slate-200 shadow-soft hover-scale flex items-start gap-4 transition-all hover:scale-[1.015]"
      >
        <div [class]="'p-3 rounded-lg ' + stat.bg + ' shrink-0'">
          <app-icon [name]="stat.icon" [size]="22" [className]="stat.iconClass"></app-icon>
        </div>
        <div class="flex-1 min-w-0">
          <span class="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{{ stat.title }}</span>
          <h3 class="text-2xl font-bold text-slate-800 tracking-tight mt-0.5">{{ stat.value }}</h3>
          <p class="text-[10px] text-slate-500 mt-1 truncate">{{ stat.sub }}</p>
        </div>
      </div>
    </div>
  `
})
export class StatisticsCardsComponent implements OnChanges {
  @Input() reports: Report[] = [];

  stats: Stat[] = [];

  ngOnChanges(): void {
    const total = this.reports.length;
    const completed = this.reports.filter((r) => r.status === 'Completed');
    const auditing = this.reports.filter((r) => r.status === 'Auditing').length;

    const totalViolations = completed.reduce((sum, r) => sum + (r.totalViolations || 0), 0);
    const avgScore = completed.length > 0
      ? Math.round(completed.reduce((sum, r) => sum + r.complianceScore, 0) / completed.length)
      : 0;

    const impactedBlueprints = this.reports.filter(r => r.violations?.some(v => v.status === 'Open')).length;

    this.stats = [
      {
        title: 'Total Blueprints',
        value: total,
        sub: `${completed.length} Audited successfully`,
        icon: 'file-text',
        iconClass: 'text-blue-600',
        bg: 'bg-blue-50/50',
      },
      {
        title: 'Avg Compliance Score',
        value: total > 0 ? `${avgScore}%` : 'N/A',
        sub: avgScore >= 80 ? 'Meeting code thresholds' : 'Action required',
        icon: 'check-circle',
        iconClass: 'text-emerald-600',
        bg: 'bg-emerald-50/50',
      },
      {
        title: 'Active Code Violations',
        value: totalViolations,
        sub: `${impactedBlueprints} blueprints impacted`,
        icon: 'alert-triangle',
        iconClass: 'text-rose-600',
        bg: 'bg-rose-50/50',
      },
      {
        title: 'Audits In Progress',
        value: auditing,
        sub: auditing > 0 ? 'AI Engine working...' : 'All queues clear',
        icon: 'cpu',
        iconClass: 'text-amber-600',
        bg: 'bg-amber-50/50',
      },
    ];
  }
}
