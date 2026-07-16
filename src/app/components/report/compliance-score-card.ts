import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { getScoreRingColor } from '../../utils/helpers';

interface RatingInfo {
  label: string;
  desc: string;
}

@Component({
  selector: 'app-compliance-score-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white rounded-xl border border-slate-200 shadow-soft p-5 flex items-center gap-6 text-left">
      <!-- Gauge Ring -->
      <div class="relative w-28 h-28 shrink-0 flex items-center justify-center">
        <svg class="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="#F1F5F9"
            stroke-width="8"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            [attr.stroke]="ringColor"
            stroke-width="8"
            stroke-dasharray="251.2"
            [attr.stroke-dashoffset]="strokeDashoffset"
            stroke-linecap="round"
            class="transition-all duration-1000 ease-out"
          />
        </svg>
        <div class="absolute flex flex-col items-center">
          <span class="text-2xl font-black text-slate-800 tracking-tight">{{ score }}%</span>
          <span class="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Score</span>
        </div>
      </div>

      <!-- Score Rating Description -->
      <div class="flex-1 text-left min-w-0">
        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Compliance Threshold</span>
        <h4 class="text-sm font-black text-slate-800 mt-1">{{ rating.label }}</h4>
        <p class="text-xs text-slate-500 mt-1.5 leading-relaxed">{{ rating.desc }}</p>
      </div>
    </div>
  `
})
export class ComplianceScoreCardComponent {
  @Input() score: number = 0;

  get strokeDashoffset(): number {
    return 251.2 - (251.2 * this.score) / 100;
  }

  get ringColor(): string {
    return getScoreRingColor(this.score);
  }

  get rating(): RatingInfo {
    const s = this.score;
    if (s >= 90) return { label: 'Excellent', desc: 'Highly compliant with code standards. Minor tweaks may apply.' };
    if (s >= 80) return { label: 'Satisfactory', desc: 'Compliant in critical fields. Resolve open minor warnings.' };
    if (s >= 70) return { label: 'Conditional Pass', desc: 'Multiple failures. Action required to prevent inspector denial.' };
    return { label: 'Audit Failure', desc: 'Critical structural or safety egress violations identified.' };
  }
}
