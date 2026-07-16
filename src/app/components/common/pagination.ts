import { Component, Input, Output, EventEmitter, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from './icon';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div *ngIf="totalPages > 1" [class]="'flex items-center justify-between border-t border-slate-100 px-4 py-3 sm:px-6 ' + className">
      <!-- Mobile pagination buttons -->
      <div class="flex flex-1 justify-between sm:hidden">
        <button
          (click)="changePage(currentPage - 1)"
          [disabled]="currentPage === 1"
          class="relative inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          Previous
        </button>
        <button
          (click)="changePage(currentPage + 1)"
          [disabled]="currentPage === totalPages"
          class="relative ml-3 inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          Next
        </button>
      </div>

      <!-- Desktop pagination controls -->
      <div class="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
        <div>
          <p class="text-xs text-slate-500">
            Showing page <span class="font-semibold text-slate-700">{{ currentPage }}</span> of
            <span class="font-semibold text-slate-700">{{ totalPages }}</span>
          </p>
        </div>
        <div>
          <nav class="isolate inline-flex -space-x-px rounded-md shadow-xs" aria-label="Pagination">
            <button
              (click)="changePage(currentPage - 1)"
              [disabled]="currentPage === 1"
              class="relative inline-flex items-center rounded-l-md px-2 py-2 text-slate-400 border border-slate-200 hover:bg-slate-50 focus:z-20 disabled:opacity-40"
            >
              <span class="sr-only">Previous</span>
              <app-icon name="chevron-left" [size]="16"></app-icon>
            </button>

            <button
              *ngFor="let pageNum of pages"
              (click)="changePage(pageNum)"
              [class]="'relative inline-flex items-center px-4 py-2 text-xs font-semibold border ' + 
                (currentPage === pageNum
                  ? 'z-10 bg-blue-600 border-blue-600 text-white focus-visible:outline-blue-600'
                  : 'text-slate-700 border-slate-200 hover:bg-slate-50 focus:outline-offset-0')"
            >
              {{ pageNum }}
            </button>

            <button
              (click)="changePage(currentPage + 1)"
              [disabled]="currentPage === totalPages"
              class="relative inline-flex items-center rounded-r-md px-2 py-2 text-slate-400 border border-slate-200 hover:bg-slate-50 focus:z-20 disabled:opacity-40"
            >
              <span class="sr-only">Next</span>
              <app-icon name="chevron-right" [size]="16"></app-icon>
            </button>
          </nav>
        </div>
      </div>
    </div>
  `
})
export class PaginationComponent {
  @Input() currentPage: number = 1;
  @Input() totalPages: number = 1;
  @Input() className: string = '';
  @Output() pageChange = new EventEmitter<number>();

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.pageChange.emit(page);
    }
  }
}
