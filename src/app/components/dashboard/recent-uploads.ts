import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Report } from '../../utils/constants';
import { formatDate } from '../../utils/helpers';
import { IconComponent } from '../common/icon';

@Component({
  selector: 'app-recent-uploads',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="bg-white rounded-xl border border-slate-200 shadow-soft p-5 flex flex-col gap-4 text-left">
      <h4 class="text-xs font-bold text-slate-800">Recent File Uploads</h4>
      <div class="flex flex-col gap-3">
        <span *ngIf="sortedUploads.length === 0" class="text-xs text-slate-400 text-center py-6">
          No files uploaded yet.
        </span>
        <div
          *ngFor="let upload of sortedUploads; trackBy: trackById"
          class="flex items-center justify-between border border-slate-100 p-3 rounded-lg hover:bg-slate-50/40 transition-colors"
        >
          <div class="flex items-center gap-3 min-w-0">
            <span class="p-2 bg-blue-50 text-blue-500 border border-blue-150 rounded-lg shrink-0">
              <app-icon name="file-text" [size]="16"></app-icon>
            </span>
            <div class="flex flex-col min-w-0">
              <span class="text-xs font-bold text-slate-800 truncate" [title]="upload.name">
                {{ upload.name }}
              </span>
              <span class="text-[10px] text-slate-400 mt-0.5">
                {{ upload.fileSize }} • {{ getFormattedDate(upload.uploadDate) }}
              </span>
            </div>
          </div>
          <div class="shrink-0">
            <ng-container [ngSwitch]="upload.status">
              <div *ngSwitchCase="'Completed'" class="p-1 bg-emerald-50 text-emerald-500 rounded-full border border-emerald-100">
                <app-icon name="check" [size]="12"></app-icon>
              </div>
              <div *ngSwitchCase="'Auditing'" class="p-1 bg-amber-50 text-amber-500 rounded-full border border-amber-100 animate-spin">
                <app-icon name="plus" [size]="12" className="rotate-45"></app-icon>
              </div>
              <div *ngSwitchDefault class="p-1 bg-red-50 text-red-500 rounded-full border border-red-100">
                <app-icon name="alert-triangle" [size]="12"></app-icon>
              </div>
            </ng-container>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RecentUploadsComponent implements OnChanges {
  @Input() reports: Report[] = [];

  sortedUploads: Report[] = [];

  ngOnChanges(): void {
    this.sortedUploads = [...this.reports]
      .sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime())
      .slice(0, 4);
  }

  getFormattedDate(dateString: string): string {
    return formatDate(dateString);
  }

  trackById(index: number, item: Report): string {
    return item.id;
  }
}
