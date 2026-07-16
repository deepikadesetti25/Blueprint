import { Component, ElementRef, EventEmitter, Output, ViewChild, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../common/icon';

@Component({
  selector: 'app-drag-drop-upload',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div
      (dragenter)="onDragOver($event)"
      (dragover)="onDragOver($event)"
      (dragleave)="onDragLeave($event)"
      (drop)="onDrop($event)"
      (click)="onButtonClick()"
      [class]="'border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center transition-all cursor-pointer bg-slate-50/20 ' + 
        (isDragActive() ? 'border-blue-500 bg-blue-50/20' : 'border-slate-200 hover:border-slate-350')"
    >
      <input
        #fileInputRef
        type="file"
        class="hidden"
        accept=".pdf,application/pdf"
        (change)="handleChange($event)"
      />

      <div class="p-4 bg-blue-50 text-blue-600 rounded-full mb-3 border border-blue-100 shadow-xs">
        <app-icon name="upload-cloud" [size]="28"></app-icon>
      </div>

      <h3 class="text-sm font-bold text-slate-800 mb-1">
        Drag & drop building blueprint PDF here
      </h3>
      <p class="text-xs text-slate-500 mb-4 max-w-xs">
        or click to browse your files. Only PDF format blueprints are accepted (Max 50MB).
      </p>

      <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-soft">
        <app-icon name="file-text" [size]="14" className="text-slate-400"></app-icon>
        Choose Blueprint PDF
      </span>
    </div>
  `
})
export class DragDropUploadComponent {
  @Output() onFileSelect = new EventEmitter<File>();
  @ViewChild('fileInputRef') fileInputRef!: ElementRef<HTMLInputElement>;

  isDragActive = signal(false);

  onDragOver(e: DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    this.isDragActive.set(true);
  }

  onDragLeave(e: DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    this.isDragActive.set(false);
  }

  onDrop(e: DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    this.isDragActive.set(false);

    if (e.dataTransfer?.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
        this.onFileSelect.emit(file);
      } else {
        alert('Invalid file format. Please upload a PDF blueprint.');
      }
    }
  }

  handleChange(e: Event) {
    e.preventDefault();
    const input = e.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.onFileSelect.emit(input.files[0]);
    }
  }

  onButtonClick() {
    this.fileInputRef.nativeElement.click();
  }
}
