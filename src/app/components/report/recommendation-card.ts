import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Report, Violation } from '../../utils/constants';
import { IconComponent } from '../common/icon';

@Component({
  selector: 'app-recommendation-card',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="bg-white rounded-xl border border-slate-200 shadow-soft p-5 text-left flex flex-col gap-4">
      <div class="flex items-center gap-2">
        <span class="p-1.5 bg-blue-50 text-blue-600 rounded-lg border border-blue-150 shrink-0">
          <app-icon name="cpu" [size]="16"></app-icon>
        </span>
        <h4 class="text-xs font-bold text-slate-800">AI Remediation Plan</h4>
      </div>

      <div class="flex flex-col gap-3">
        <div *ngIf="openViolations.length === 0" class="flex items-center gap-2.5 p-3 rounded-lg border border-emerald-100 bg-emerald-50/20 text-xs text-emerald-800">
          <app-icon name="check-circle" [size]="16" className="text-emerald-500 shrink-0"></app-icon>
          <span class="font-semibold">All violations resolved! The plan satisfies compliance rules.</span>
        </div>

        <div
          *ngFor="let viol of openViolations; let idx = index; trackBy: trackById"
          class="p-3 border border-slate-100 bg-slate-50/30 rounded-lg flex items-start gap-3 text-xs animate-fade-in"
        >
          <span class="font-black text-slate-400 mt-0.5 w-4 text-center shrink-0">
            {{ idx + 1 }}.
          </span>
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="font-bold text-slate-800 uppercase tracking-wider text-[10px]">
                {{ viol.codeSection }}
              </span>
              <span class="text-[10px] text-slate-400 font-semibold">• {{ viol.location }}</span>
            </div>
            <h5 class="font-bold text-slate-700 mt-1 truncate">{{ viol.title }}</h5>
            <p class="text-slate-500 mt-1 leading-relaxed">
              {{ viol.recommendation }}
            </p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RecommendationCardComponent implements OnChanges {
  @Input() report!: Report;

  openViolations: Violation[] = [];

  ngOnChanges(): void {
    if (!this.report) return;
    this.openViolations = (this.report.violations || []).filter((v) => v.status === 'Open');
  }

  trackById(index: number, item: Violation): string {
    return item.id;
  }
}
