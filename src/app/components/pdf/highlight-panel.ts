import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Violation } from '../../utils/constants';
import { getSeverityBadgeClass } from '../../utils/helpers';
import { IconComponent } from '../common/icon';

@Component({
  selector: 'app-highlight-panel',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="w-80 border-l border-slate-200 bg-white flex flex-col h-full overflow-hidden select-none shrink-0">
      <div class="px-4 py-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
        <h4 class="text-xs font-bold text-slate-800">Violation Markers</h4>
        <span class="text-[10px] font-bold text-slate-500 bg-slate-200 px-2 py-0.5 rounded-full">
          {{ violations.length }} Items
        </span>
      </div>

      <div class="flex-1 overflow-y-auto divide-y divide-slate-100">
        <div *ngIf="violations.length === 0" class="p-6 text-center text-xs text-slate-400">
          No violation tags mapped on this blueprint.
        </div>
        <div
          *ngFor="let viol of violations; trackBy: trackById"
          (click)="onSelectViolation.emit(viol)"
          [class]="'p-3 text-left transition-colors cursor-pointer flex items-start gap-2.5 ' + 
            (selectedViolation?.id === viol.id ? 'bg-blue-50/40 border-l-4 border-l-blue-600 pl-2' : 'hover:bg-slate-50/50')"
        >
          <span [class]="'p-1.5 rounded-lg shrink-0 ' + getBadgeBg(viol.severity)">
            <app-icon name="user" [size]="14" className="rotate-90"></app-icon>
          </span>

          <div class="flex-1 min-w-0 flex flex-col gap-0.5">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-bold text-slate-500 uppercase">
                {{ viol.codeSection }}
              </span>
              <span [class]="'text-[9px] font-bold px-1.5 py-0.2 rounded-full uppercase ' + getSeverityClass(viol.severity)">
                {{ viol.severity }}
              </span>
            </div>
            <span class="text-xs font-bold text-slate-800 truncate">
              {{ viol.title }}
            </span>
            <span class="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
              <app-icon *ngIf="viol.status === 'Resolved'" name="check-circle" [size]="12" className="text-emerald-500"></app-icon>
              {{ viol.location }}
            </span>
          </div>
        </div>
      </div>
    </div>
  `
})
export class HighlightPanelComponent {
  @Input() violations: Violation[] = [];
  @Input() selectedViolation: Violation | null = null;
  @Output() onSelectViolation = new EventEmitter<Violation>();

  trackById(index: number, item: Violation): string {
    return item.id;
  }

  getSeverityClass(severity: 'High' | 'Medium' | 'Low'): string {
    return getSeverityBadgeClass(severity);
  }

  getBadgeBg(severity: 'High' | 'Medium' | 'Low'): string {
    if (severity === 'High') return 'bg-red-50 text-red-500 border border-red-100';
    if (severity === 'Medium') return 'bg-amber-50 text-amber-500 border border-amber-100';
    return 'bg-blue-50 text-blue-500 border border-blue-100';
  }
}
