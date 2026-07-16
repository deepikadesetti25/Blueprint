import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Violation } from '../../utils/constants';
import { getSeverityBadgeClass } from '../../utils/helpers';
import { BadgeComponent } from '../common/badge';
import { IconComponent } from '../common/icon';

@Component({
  selector: 'app-violation-card',
  standalone: true,
  imports: [CommonModule, BadgeComponent, IconComponent],
  template: `
    <div
      (click)="onClick.emit()"
      [class]="'bg-white p-5 rounded-xl border transition-all text-left flex flex-col gap-3 cursor-pointer ' + 
        (isSelected ? 'ring-2 ring-blue-500 border-transparent shadow-md' : 'border-slate-200 hover:border-slate-350 shadow-soft')"
    >
      <!-- Header -->
      <div class="flex items-start justify-between gap-3 flex-wrap">
        <div class="flex items-center gap-2">
          <span [class]="'text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ' + getSeverityClass(violation.severity)">
            {{ violation.severity }}
          </span>
          <span class="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded uppercase tracking-wider">
            {{ violation.codeSection }}
          </span>
        </div>
        <div class="flex items-center gap-1.5" (click)="stopPropagation($event)">
          <app-badge [variant]="violation.status === 'Resolved' ? 'success' : violation.status === 'Disputed' ? 'neutral' : 'danger'">
            {{ violation.status }}
          </app-badge>
          <button
            (click)="handleStatusToggle()"
            class="text-[10px] font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-2 py-0.5 rounded transition-all"
            title="Change compliance audit review status"
          >
            Update
          </button>
        </div>
      </div>

      <!-- Main Info -->
      <div class="flex flex-col gap-1">
        <h4 class="text-sm font-bold text-slate-800 flex items-center justify-between">
          <span>{{ violation.title }}</span>
          <app-icon
            name="chevron-right"
            [size]="16"
            [className]="'text-slate-400 transition-transform ' + (isSelected ? 'rotate-90 text-blue-500' : '')"
          ></app-icon>
        </h4>

        <p class="text-xs text-slate-500 leading-relaxed mt-1">
          {{ violation.description }}
        </p>
      </div>

      <!-- Accordion Content when Selected -->
      <div *ngIf="isSelected" class="mt-2 pt-3 border-t border-slate-100 flex flex-col gap-3 animate-fade-in">
        <!-- Location details -->
        <div class="flex items-center gap-2 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
          <app-icon name="user" [size]="14" className="text-slate-400 rotate-90"></app-icon>
          <span>Location: <strong class="font-bold text-slate-700">{{ violation.location }}</strong></span>
        </div>

        <!-- RAG Recommendation -->
        <div class="bg-blue-50/30 border border-blue-100 p-3 rounded-lg flex gap-2.5 text-xs text-blue-800">
          <app-icon name="info" [size]="15" className="text-blue-500 mt-0.5 shrink-0"></app-icon>
          <div class="flex flex-col gap-1">
            <span class="font-bold">Suggested Remediation:</span>
            <p class="text-blue-600 leading-relaxed mt-0.5">{{ violation.recommendation }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .animate-fade-in {
      animation: fadeIn 0.25s ease-out forwards;
    }
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(4px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `]
})
export class ViolationCardComponent {
  @Input() violation!: Violation;
  @Input() isSelected: boolean = false;
  @Output() onClick = new EventEmitter<void>();
  @Output() onStatusChange = new EventEmitter<{ id: string; status: 'Open' | 'Resolved' | 'Disputed' }>();

  getSeverityClass(severity: 'High' | 'Medium' | 'Low'): string {
    return getSeverityBadgeClass(severity);
  }

  handleStatusToggle() {
    const status = this.violation.status;
    // Toggle Open -> Resolved -> Disputed -> Open
    const nextStatusMap: { [key: string]: 'Open' | 'Resolved' | 'Disputed' } = {
      Open: 'Resolved',
      Resolved: 'Disputed',
      Disputed: 'Open',
    };
    const nextStatus = nextStatusMap[status] || 'Open';
    this.onStatusChange.emit({
      id: this.violation.id,
      status: nextStatus
    });
  }

  stopPropagation(e: MouseEvent) {
    e.stopPropagation();
  }
}
