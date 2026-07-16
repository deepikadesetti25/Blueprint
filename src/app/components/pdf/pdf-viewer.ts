import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Report, Violation } from '../../utils/constants';
import { PDFToolbarComponent } from './pdf-toolbar';
import { ZoomControlsComponent } from './zoom-controls';
import { HighlightPanelComponent } from './highlight-panel';

@Component({
  selector: 'app-pdf-viewer',
  standalone: true,
  imports: [CommonModule, PDFToolbarComponent, ZoomControlsComponent, HighlightPanelComponent],
  template: `
    <div class="flex-grow flex flex-col bg-slate-100 min-h-0 overflow-hidden relative">
      <app-pdf-toolbar
        [zoom]="zoom()"
        [showHighlights]="showHighlights()"
        [fileName]="report.name"
        (onZoomIn)="zoomIn()"
        (onZoomOut)="zoomOut()"
        (onResetZoom)="resetZoom()"
        (onToggleHighlights)="toggleHighlights()"
      ></app-pdf-toolbar>

      <div class="flex-1 overflow-auto relative p-6 bg-slate-100">
        <div class="relative inline-block">
          <!-- Interactive Drawing Canvas -->
          <svg
            width="900"
            height="550"
            viewBox="0 0 900 550"
            class="bg-slate-50 border border-slate-200 shadow-inner select-none transition-transform"
            [style.transform]="'scale(' + zoom() + ')'"
            style="transform-origin: top left"
          >
            <!-- Grid lines -->
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E2E8F0" stroke-width="0.8" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            <!-- Blueprint outer structure walls -->
            <rect x="50" y="50" width="800" height="450" fill="none" stroke="#475569" stroke-width="4" />

            <!-- Interior partitions -->
            <!-- Hallways -->
            <line x1="50" y1="200" x2="650" y2="200" stroke="#475569" stroke-width="3" />
            <line x1="200" y1="200" x2="200" y2="500" stroke="#475569" stroke-width="3" />
            <line x1="650" y1="50" x2="650" y2="350" stroke="#475569" stroke-width="3" />

            <!-- Egress corridor -->
            <line x1="650" y1="260" x2="850" y2="260" stroke="#2563EB" stroke-width="2" stroke-dasharray="4 4" />
            <text x="700" y="245" fill="#2563EB" class="text-[10px] font-bold uppercase tracking-wider">Egress Exit Corridor A</text>

            <!-- Rooms / Restrooms layout -->
            <rect x="50" y="50" width="150" height="150" fill="none" stroke="#475569" stroke-width="2" />
            <text x="65" y="80" class="text-xs font-bold fill-slate-500">Conference Room 2A</text>

            <rect x="200" y="50" width="150" height="150" fill="none" stroke="#475569" stroke-width="2" />
            <text x="215" y="80" class="text-xs font-bold fill-slate-500">Office Suite 2B</text>

            <rect x="350" y="50" width="150" height="150" fill="none" stroke="#475569" stroke-width="2" />
            <text x="365" y="80" class="text-xs font-bold fill-slate-500">Office Suite 2C</text>

            <rect x="500" y="50" width="150" height="150" fill="none" stroke="#475569" stroke-width="2" />
            <text x="515" y="80" class="text-xs font-bold fill-slate-500">Executive Suites</text>

            <!-- Restroom -->
            <rect x="50" y="200" width="150" height="150" fill="none" stroke="#475569" stroke-width="2" />
            <text x="65" y="230" class="text-xs font-bold fill-slate-500">Restroom D-204</text>
            <!-- Toilet symbol -->
            <circle cx="80" cy="300" r="10" fill="none" stroke="#94A3B8" stroke-width="2" />
            <rect x="65" y="285" width="10" height="30" fill="none" stroke="#94A3B8" stroke-width="2" />

            <!-- Stairwell B -->
            <rect x="300" y="200" width="120" height="200" fill="none" stroke="#475569" stroke-width="2.5" />
            <!-- Stair steps -->
            <line x1="300" y1="220" x2="420" y2="220" stroke="#64748B" stroke-width="1.5" />
            <line x1="300" y1="240" x2="420" y2="240" stroke="#64748B" stroke-width="1.5" />
            <line x1="300" y1="260" x2="420" y2="260" stroke="#64748B" stroke-width="1.5" />
            <line x1="300" y1="280" x2="420" y2="280" stroke="#64748B" stroke-width="1.5" />
            <line x1="300" y1="300" x2="420" y2="300" stroke="#64748B" stroke-width="1.5" />
            <line x1="300" y1="320" x2="420" y2="320" stroke="#64748B" stroke-width="1.5" />
            <line x1="300" y1="340" x2="420" y2="340" stroke="#64748B" stroke-width="1.5" />
            <text x="320" y="380" class="text-xs font-bold fill-slate-500">Stairway B</text>

            <!-- Elevator Shaft Core -->
            <rect x="420" y="200" width="100" height="120" fill="none" stroke="#475569" stroke-width="2.5" />
            <!-- X inside elevator shaft -->
            <line x1="420" y1="200" x2="520" y2="320" stroke="#94A3B8" stroke-width="1.5" />
            <line x1="520" y1="200" x2="420" y2="320" stroke="#94A3B8" stroke-width="1.5" />
            <text x="430" y="265" class="text-xs font-bold fill-slate-500">Elevator Core</text>

            <!-- Egress corridor wall -->
            <line x1="500" y1="350" x2="850" y2="350" stroke="#475569" stroke-width="3" />
            <text x="680" y="390" class="text-xs font-bold fill-slate-500">Mezzanine Balcony</text>

            <!-- Overlay Violation Circles -->
            <ng-container *ngIf="showHighlights() && report.violations">
              <g
                *ngFor="let v of report.violations; trackBy: trackById"
                (click)="selectMarker($event, v)"
                class="cursor-pointer group"
              >
                <!-- Ripple ring animation on selected marker -->
                <circle
                  *ngIf="selectedViolation?.id === v.id"
                  [attr.cx]="v.coordinates.x"
                  [attr.cy]="v.coordinates.y"
                  [attr.r]="v.coordinates.r + 10"
                  fill="none"
                  [attr.stroke]="getMarkerColor(v.severity)"
                  stroke-width="1.5"
                  class="animate-ping"
                  [style.transform-origin]="v.coordinates.x + 'px ' + v.coordinates.y + 'px'"
                />

                <!-- Highlight circle -->
                <circle
                  [attr.cx]="v.coordinates.x"
                  [attr.cy]="v.coordinates.y"
                  [attr.r]="v.coordinates.r"
                  [attr.fill]="getMarkerColor(v.severity) + '22'"
                  [attr.stroke]="getMarkerColor(v.severity)"
                  [attr.stroke-width]="selectedViolation?.id === v.id ? 3.5 : 2"
                  class="transition-all duration-150 hover:stroke-[3.5]"
                />

                <!-- Center dot/exclamation -->
                <circle [attr.cx]="v.coordinates.x" [attr.cy]="v.coordinates.y" r="5" [attr.fill]="getMarkerColor(v.severity)" />

                <!-- Hover label -->
                <rect
                  [attr.x]="v.coordinates.x - 60"
                  [attr.y]="v.coordinates.y - v.coordinates.r - 28"
                  width="120"
                  height="22"
                  rx="4"
                  fill="#1E293B"
                  class="opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                />
                <text
                  [attr.x]="v.coordinates.x"
                  [attr.y]="v.coordinates.y - v.coordinates.r - 13"
                  text-anchor="middle"
                  fill="#FFFFFF"
                  class="text-[9px] font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                >
                  {{ v.codeSection }}
                </text>
              </g>
            </ng-container>
          </svg>
        </div>
        <app-zoom-controls
          (onZoomIn)="zoomIn()"
          (onZoomOut)="zoomOut()"
          (onResetZoom)="resetZoom()"
        ></app-zoom-controls>
      </div>

      <app-highlight-panel
        [violations]="report.violations"
        [selectedViolation]="selectedViolation"
        (onSelectViolation)="onSelectViolation.emit($event)"
      ></app-highlight-panel>
    </div>
  `,
  styles: [`
    .animate-ping {
      animation: ping 1.2s cubic-bezier(0, 0, 0.2, 1) infinite;
    }
    @keyframes ping {
      75%, 100% {
        transform: scale(1.15);
        opacity: 0;
      }
    }
  `]
})
export class PDFViewerComponent {
  @Input() report!: Report;
  @Input() selectedViolation: Violation | null = null;
  @Output() onSelectViolation = new EventEmitter<Violation>();

  zoom = signal(1.0);
  showHighlights = signal(true);

  zoomIn() {
    this.zoom.update((z) => Math.min(z + 0.15, 2.0));
  }

  zoomOut() {
    this.zoom.update((z) => Math.max(z - 0.15, 0.6));
  }

  resetZoom() {
    this.zoom.set(1.0);
  }

  toggleHighlights() {
    this.showHighlights.update((h) => !h);
  }

  selectMarker(event: MouseEvent, v: Violation) {
    event.stopPropagation();
    this.onSelectViolation.emit(v);
  }

  trackById(index: number, item: Violation): string {
    return item.id;
  }

  getMarkerColor(severity: 'High' | 'Medium' | 'Low'): string {
    if (severity === 'High') return '#EF4444';
    if (severity === 'Medium') return '#F59E0B';
    return '#2563EB';
  }
}
