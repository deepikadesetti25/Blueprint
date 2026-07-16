import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UploadAreaComponent } from './upload-area';
import { IconComponent } from '../common/icon';

@Component({
  selector: 'app-upload-card',
  standalone: true,
  imports: [CommonModule, UploadAreaComponent, IconComponent],
  template: `
    <div class="bg-white rounded-xl border border-slate-200 shadow-soft overflow-hidden text-left">
      <div class="px-6 py-5 border-b border-slate-100">
        <h3 class="text-sm font-bold text-slate-800">Compliance Audit Upload</h3>
        <p class="text-xs text-slate-500 mt-1">
          Upload architectural blueprints to run auto-checking compliance against regulations.
        </p>
      </div>

      <div class="p-6 flex flex-col gap-6">
        <app-upload-area
          [isUploading]="isUploading"
          [progress]="progress"
          (onUploadStart)="onUploadStart.emit($event)"
        ></app-upload-area>

        <!-- Info panel -->
        <div class="border border-blue-100 bg-blue-50/30 rounded-lg p-4 flex gap-3 text-xs text-blue-700">
          <span class="mt-0.5 shrink-0">
            <app-icon name="info" [size]="16" className="text-blue-500"></app-icon>
          </span>
          <div class="flex flex-col gap-1">
            <span class="font-bold text-blue-800">Guidelines for optimal AI auditing:</span>
            <ul class="list-disc list-inside space-y-1 text-blue-600 pl-1 mt-1">
              <li>Blueprints should be in vector-based high-quality PDF.</li>
              <li>Ensure clear scale markings, annotations, and room labels are visible.</li>
              <li>Single-sheet floor plans analyze faster than multi-sheet mechanical layouts.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `
})
export class UploadCardComponent {
  @Input() isUploading: boolean = false;
  @Input() progress: number = 0;
  @Output() onUploadStart = new EventEmitter<{ file: File; standard: string }>();
}
