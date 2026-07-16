import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CODE_STANDARDS } from '../../utils/constants';
import { SelectComponent } from '../common/select';
import { DragDropUploadComponent } from './drag-drop-upload';
import { UploadProgressComponent } from './upload-progress';

import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-upload-area',
  standalone: true,
  imports: [CommonModule, FormsModule, SelectComponent, DragDropUploadComponent, UploadProgressComponent],
  template: `
    <div class="flex flex-col gap-5 w-full">
      <ng-container *ngIf="!isUploading; else progressTemplate">
        <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-soft text-left">
          <app-select
            label="Select Compliance Code Standard"
            [options]="codeStandards"
            [(ngModel)]="selectedStandard"
            className="max-w-md"
          ></app-select>
        </div>
        <app-drag-drop-upload (onFileSelect)="handleFileSelect($event)"></app-drag-drop-upload>
      </ng-container>

      <ng-template #progressTemplate>
        <app-upload-progress [progress]="progress"></app-upload-progress>
      </ng-template>
    </div>
  `
})
export class UploadAreaComponent {
  @Input() isUploading: boolean = false;
  @Input() progress: number = 0;
  @Output() onUploadStart = new EventEmitter<{ file: File; standard: string }>();

  selectedStandard: string = 'IBC-2024';
  codeStandards = CODE_STANDARDS;

  handleFileSelect(file: File) {
    this.onUploadStart.emit({
      file,
      standard: this.selectedStandard,
    });
  }
}
