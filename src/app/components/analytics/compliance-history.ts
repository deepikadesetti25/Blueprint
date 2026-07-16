import { Component, Input, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Report } from '../../utils/constants';
import { formatDate, getScoreColor } from '../../utils/helpers';
import { SearchBarComponent } from '../common/search-bar';
import { PaginationComponent } from '../common/pagination';
import { BadgeComponent } from '../common/badge';

@Component({
  selector: 'app-compliance-history',
  standalone: true,
  imports: [CommonModule, SearchBarComponent, PaginationComponent, BadgeComponent],
  template: `
    <div class="bg-white rounded-xl border border-slate-200 shadow-soft overflow-hidden flex flex-col gap-4 text-left">
      <!-- Header controls -->
      <div class="px-5 py-4 border-b border-slate-100 flex flex-col gap-3">
        <h4 class="text-xs font-bold text-slate-800 text-left">Compliance Archives Registry</h4>
        <app-search-bar [value]="search()" (onChange)="search.set($event)" placeholder="Filter logs by blueprint name or code standard..."></app-search-bar>
      </div>

      <!-- Grid Table -->
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-xs">
          <thead>
            <tr class="bg-slate-50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <th class="px-5 py-3">Blueprint Plan</th>
              <th class="px-5 py-3">Audit Date</th>
              <th class="px-5 py-3">Standards Reference</th>
              <th class="px-5 py-3 text-center">Score</th>
              <th class="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-150">
            <tr *ngIf="paginated().length === 0">
              <td colSpan="5" class="px-5 py-8 text-center text-slate-400">
                No historical reports match search criteria.
              </td>
            </tr>
            <tr *ngFor="let report of paginated(); trackBy: trackById" class="hover:bg-slate-50/30 transition-colors">
              <td class="px-5 py-3.5 font-bold text-slate-700 max-w-xs truncate">
                {{ report.name }}
              </td>
              <td class="px-5 py-3.5 text-slate-500">
                {{ getFormattedDate(report.uploadDate) }}
              </td>
              <td class="px-5 py-3.5">
                <span class="font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded text-[10px]">
                  {{ report.codeStandard }}
                </span>
              </td>
              <td class="px-5 py-3.5 text-center">
                <span
                  *ngIf="report.status === 'Completed'; else noScore"
                  [class]="'px-2 py-0.5 rounded-full font-bold text-[11px] border ' + getScoreClass(report.complianceScore)"
                >
                  {{ report.complianceScore }}%
                </span>
                <ng-template #noScore>
                  <span class="text-slate-400">--</span>
                </ng-template>
              </td>
              <td class="px-5 py-3.5">
                <app-badge *ngIf="report.status === 'Completed'" variant="success">Passed</app-badge>
                <app-badge *ngIf="report.status === 'Auditing'" variant="warning">Checking</app-badge>
                <app-badge *ngIf="report.status !== 'Completed' && report.status !== 'Auditing'" variant="neutral">Failed</app-badge>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <app-pagination
        [currentPage]="currentPage()"
        [totalPages]="totalPages()"
        (pageChange)="currentPage.set($event)"
        className="border-t border-slate-100"
      ></app-pagination>
    </div>
  `
})
export class ComplianceHistoryComponent {
  @Input() reports: Report[] = [];

  search = signal('');
  currentPage = signal(1);
  itemsPerPage = 5;

  filtered = computed(() => {
    const query = this.search().toLowerCase();
    return this.reports.filter((r) =>
      r.name.toLowerCase().includes(query) ||
      r.codeStandard.toLowerCase().includes(query)
    );
  });

  totalPages = computed(() => {
    return Math.max(1, Math.ceil(this.filtered().length / this.itemsPerPage));
  });

  paginated = computed(() => {
    const page = this.currentPage();
    const idx = (page - 1) * this.itemsPerPage;
    return this.filtered().slice(idx, idx + this.itemsPerPage);
  });

  constructor() {
    // Reset page on search changes
    effect(() => {
      this.search();
      this.currentPage.set(1);
    }, { allowSignalWrites: true });
  }

  getFormattedDate(dateString: string): string {
    return formatDate(dateString);
  }

  getScoreClass(score: number): string {
    return getScoreColor(score);
  }

  trackById(index: number, item: Report): string {
    return item.id;
  }
}
