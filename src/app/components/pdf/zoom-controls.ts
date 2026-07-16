import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../common/icon';

@Component({
  selector: 'app-zoom-controls',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="absolute bottom-4 right-4 bg-white/95 border border-slate-200 shadow-lg rounded-xl flex flex-col overflow-hidden z-10">
      <button
        (click)="onZoomIn.emit()"
        class="p-2.5 hover:bg-slate-50 text-slate-600 transition-colors border-b border-slate-100"
        title="Zoom In"
      >
        <app-icon name="plus" [size]="16"></app-icon>
      </button>
      <button
        (click)="onZoomOut.emit()"
        class="p-2.5 hover:bg-slate-50 text-slate-600 transition-colors border-b border-slate-100"
        title="Zoom Out"
      >
        <app-icon name="plus" [size]="16" className="rotate-45"></app-icon>
      </button>
      <button
        (click)="onResetZoom.emit()"
        class="p-2.5 hover:bg-slate-50 text-slate-600 transition-colors"
        title="Fit Page"
      >
        <app-icon name="help-circle" [size]="14"></app-icon>
      </button>
    </div>
  `
})
export class ZoomControlsComponent {
  @Output() onZoomIn = new EventEmitter<void>();
  @Output() onZoomOut = new EventEmitter<void>();
  @Output() onResetZoom = new EventEmitter<void>();
}
