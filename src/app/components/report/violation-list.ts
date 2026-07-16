import { Component, Input, Output, EventEmitter, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Violation } from '../../utils/constants';
import { SearchBarComponent } from '../common/search-bar';
import { ViolationCardComponent } from './violation-card';
import { IconComponent } from '../common/icon';

@Component({
  selector: 'app-violation-list',
  standalone: true,
  imports: [CommonModule, SearchBarComponent, ViolationCardComponent, IconComponent],
  template: `
    <div class="flex flex-col gap-4 text-left h-full">
      <!-- Controls panel -->
      <div class="flex flex-col gap-3">
        <app-search-bar [value]="search()" (onChange)="search.set($event)" placeholder="Filter violations..."></app-search-bar>

        <div class="flex items-center gap-2 flex-wrap text-xs">
          <!-- Severity selector -->
          <div class="flex items-center gap-1.5 border border-slate-200 bg-white px-2.5 py-1.5 rounded-lg text-slate-600">
            <app-icon name="plus" [size]="13" className="text-slate-400 rotate-45"></app-icon>
            <select
              [value]="severityFilter()"
              (change)="setSeverityFilter($event)"
              class="bg-transparent focus:outline-none font-semibold text-slate-700 cursor-pointer"
            >
              <option value="All">All Severities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <!-- Status selector -->
          <div class="flex items-center gap-1.5 border border-slate-200 bg-white px-2.5 py-1.5 rounded-lg text-slate-600">
            <app-icon name="sliders" [size]="13" className="text-slate-400"></app-icon>
            <select
              [value]="statusFilter()"
              (change)="setStatusFilter($event)"
              class="bg-transparent focus:outline-none font-semibold text-slate-700 cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Open">Open</option>
              <option value="Resolved">Resolved</option>
              <option value="Disputed">Disputed</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Map list -->
      <div class="flex-1 overflow-y-auto pr-1 flex flex-col gap-3">
        <div *ngIf="filteredViolations().length === 0" class="p-8 text-center text-xs text-slate-400 bg-slate-50/55 border border-slate-200 border-dashed rounded-xl">
          No compliance violations matched your criteria.
        </div>
        <app-violation-card
          *ngFor="let viol of filteredViolations(); trackBy: trackById"
          [violation]="viol"
          [isSelected]="selectedViolation?.id === viol.id"
          (onClick)="onSelectViolation.emit(viol)"
          (onStatusChange)="onStatusChange.emit($event)"
        ></app-violation-card>
      </div>
    </div>
  `
})
export class ViolationListComponent {
  @Input() violations: Violation[] = [];
  @Input() selectedViolation: Violation | null = null;
  @Output() onSelectViolation = new EventEmitter<Violation>();
  @Output() onStatusChange = new EventEmitter<{ id: string; status: 'Open' | 'Resolved' | 'Disputed' }>();

  search = signal('');
  severityFilter = signal('All');
  statusFilter = signal('All');

  filteredViolations = computed(() => {
    const query = this.search().toLowerCase();
    const severity = this.severityFilter();
    const status = this.statusFilter();

    return this.violations.filter((v) => {
      const matchesSearch =
        v.title.toLowerCase().includes(query) ||
        v.codeSection.toLowerCase().includes(query) ||
        v.location.toLowerCase().includes(query);

      const matchesSeverity = severity === 'All' || v.severity === severity;
      const matchesStatus = status === 'All' || v.status === status;

      return matchesSearch && matchesSeverity && matchesStatus;
    });
  });

  setSeverityFilter(e: Event) {
    const select = e.target as HTMLSelectElement;
    this.severityFilter.set(select.value);
  }

  setStatusFilter(e: Event) {
    const select = e.target as HTMLSelectElement;
    this.statusFilter.set(select.value);
  }

  trackById(index: number, item: Violation): string {
    return item.id;
  }
}
