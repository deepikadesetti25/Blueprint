import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../common/icon';

interface RiskLevel {
  label: string;
  count: number;
  color: string;
}

@Component({
  selector: 'app-risk-statistics',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="bg-white rounded-xl border border-slate-200 shadow-soft p-5 text-left flex flex-col gap-4">
      <div class="flex items-center justify-between">
        <h4 class="text-xs font-bold text-slate-800">Risk & Severity Matrix</h4>
        <div class="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full select-none">
          <app-icon name="check-circle" [size]="10" className="text-emerald-600"></app-icon>
          <span>{{ resolvedThisMonth }} resolved</span>
        </div>
      </div>

      <div class="flex flex-col gap-3">
        <div *ngFor="let risk of riskLevels" [class]="'p-3 rounded-lg border flex items-center justify-between ' + risk.color">
          <div class="flex items-center gap-2 text-xs font-bold">
            <app-icon name="alert-triangle" [size]="15"></app-icon>
            <span>{{ risk.label }}</span>
          </div>
          <span class="text-sm font-black">{{ risk.count }} active</span>
        </div>
      </div>
    </div>
  `
})
export class RiskStatisticsComponent implements OnChanges {
  @Input() stats: any = {};

  highRisk = 12;
  mediumRisk = 25;
  lowRisk = 42;
  resolvedThisMonth = 18;

  riskLevels: RiskLevel[] = [];

  ngOnChanges(): void {
    if (this.stats) {
      this.highRisk = this.stats.highRisk !== undefined ? this.stats.highRisk : 12;
      this.mediumRisk = this.stats.mediumRisk !== undefined ? this.stats.mediumRisk : 25;
      this.lowRisk = this.stats.lowRisk !== undefined ? this.stats.lowRisk : 42;
      this.resolvedThisMonth = this.stats.resolvedThisMonth !== undefined ? this.stats.resolvedThisMonth : 18;
    }

    this.riskLevels = [
      { label: 'High Severity', count: this.highRisk, color: 'text-red-600 bg-red-50 border-red-100' },
      { label: 'Medium Severity', count: this.mediumRisk, color: 'text-amber-600 bg-amber-50 border-amber-100' },
      { label: 'Low Severity', count: this.lowRisk, color: 'text-blue-600 bg-blue-50 border-blue-100' },
    ];
  }
}
