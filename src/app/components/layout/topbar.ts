import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../common/icon';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="bg-blue-50/50 border-b border-blue-100 px-6 py-2 flex items-center justify-between flex-wrap gap-2 text-[11px] font-semibold text-blue-700">
      <div class="flex items-center gap-1.5">
        <app-icon name="cpu" [size]="14" className="text-blue-500 animate-pulse"></app-icon>
        <span>AI Engine: <strong class="text-blue-900 font-bold">RAG Auditor v2.4 (LangGraph Active)</strong></span>
      </div>
      <div class="flex items-center gap-3">
        <div class="flex items-center gap-1">
          <app-icon name="database" [size]="13" className="text-blue-400"></app-icon>
          <span>Database: <strong class="text-blue-900 font-bold">IBC 2026, ADA 2010, NFPA 101</strong></span>
        </div>
        <div class="flex items-center gap-1">
          <app-icon name="check-circle" [size]="13" className="text-emerald-500"></app-icon>
          <span class="text-emerald-700 font-bold">Systems Operational</span>
        </div>
      </div>
    </div>
  `
})
export class TopbarComponent {}
