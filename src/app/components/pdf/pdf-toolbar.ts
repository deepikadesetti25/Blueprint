import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../common/icon';

@Component({
  selector: 'app-pdf-toolbar',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="bg-slate-800 text-white px-4 py-2.5 flex items-center justify-between border-b border-slate-700 text-xs select-none">
      <!-- File Name -->
      <span class="font-bold truncate max-w-[180px] md:max-w-[300px]">
        {{ fileName }}
      </span>

      <!-- Center Controls -->
      <div class="flex items-center gap-1">
        <button
          (click)="onZoomOut.emit()"
          class="p-1.5 hover:bg-slate-700 rounded-md transition-colors"
          title="Zoom Out"
        >
          <app-icon name="chevron-left" [size]="15"></app-icon>
        </button>
        <span class="w-12 text-center font-bold">{{ zoomPercentage }}%</span>
        <button
          (click)="onZoomIn.emit()"
          class="p-1.5 hover:bg-slate-700 rounded-md transition-colors"
          title="Zoom In"
        >
          <app-icon name="chevron-right" [size]="15"></app-icon>
        </button>
        <button
          (click)="onResetZoom.emit()"
          class="p-1.5 hover:bg-slate-700 rounded-md transition-colors ml-1"
          title="Reset Zoom"
        >
          <app-icon name="help-circle" [size]="14"></app-icon>
        </button>
      </div>

      <!-- Right Controls -->
      <div class="flex items-center gap-2">
        <button
          (click)="onToggleHighlights.emit()"
          [class]="'flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors ' + 
            (showHighlights ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-650')"
          title="Toggle Violations Highlights Overlay"
        >
          <app-icon [name]="showHighlights ? 'eye' : 'x'" [size]="14"></app-icon>
          <span class="hidden sm:inline font-bold">Highlights</span>
        </button>

        <div class="w-px h-4 bg-slate-700"></div>

        <button
          (click)="printBlueprint()"
          class="p-1.5 hover:bg-slate-700 rounded-md transition-colors"
          title="Print Blueprint"
        >
          <app-icon name="database" [size]="15"></app-icon>
        </button>
      </div>
    </div>
  `
})
export class PDFToolbarComponent {
  @Input() zoom: number = 1.0;
  @Input() showHighlights: boolean = true;
  @Input() fileName: string = 'Blueprint.pdf';

  @Output() onZoomIn = new EventEmitter<void>();
  @Output() onZoomOut = new EventEmitter<void>();
  @Output() onResetZoom = new EventEmitter<void>();
  @Output() onToggleHighlights = new EventEmitter<void>();

  get zoomPercentage(): number {
    return Math.round(this.zoom * 100);
  }

  printBlueprint() {
    window.print();
  }
}
