import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../common/icon';

interface Step {
  num: number;
  label: string;
}

@Component({
  selector: 'app-upload-progress',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="bg-slate-50 border border-slate-100 p-6 rounded-xl flex flex-col gap-5 w-full text-left">
      <!-- Steps Visualizer -->
      <div class="flex items-center justify-between relative w-full px-2">
        <div class="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>
        <div
          class="absolute top-1/2 left-0 h-0.5 bg-blue-500 -translate-y-1/2 z-0 transition-all duration-300"
          [style.width]="progressWidth"
        ></div>

        <div *ngFor="let step of steps" class="flex flex-col items-center gap-1.5 relative z-10">
          <div
            [class]="'w-7 h-7 rounded-full flex items-center justify-center border font-bold text-xs transition-all ' + 
              (currentStep > step.num
                ? 'bg-emerald-500 border-emerald-500 text-white'
                : currentStep === step.num
                ? 'bg-blue-600 border-blue-600 text-white ring-4 ring-blue-100'
                : 'bg-white border-slate-200 text-slate-400')"
          >
            <ng-container *ngIf="currentStep > step.num; else showNum">
              <app-icon name="check-circle" [size]="14"></app-icon>
            </ng-container>
            <ng-template #showNum>{{ step.num }}</ng-template>
          </div>
          <span [class]="'text-[9px] font-bold uppercase tracking-wider ' + (currentStep === step.num ? 'text-blue-600' : 'text-slate-400')">
            {{ step.label }}
          </span>
        </div>
      </div>

      <!-- Progress Bar -->
      <div class="flex flex-col gap-2 mt-2">
        <div class="flex justify-between items-center text-xs">
          <span class="font-bold text-slate-700 flex items-center gap-1.5">
            <app-icon name="plus" [size]="14" className="animate-spin text-blue-500 rotate-45"></app-icon>
            {{ stageLabel }}
          </span>
          <span class="font-bold text-blue-600">{{ progress }}%</span>
        </div>
        <div class="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            class="h-full bg-blue-600 rounded-full transition-all duration-300"
            [style.width]="progress + '%'"
          ></div>
        </div>
      </div>
    </div>
  `
})
export class UploadProgressComponent {
  @Input() progress: number = 0;

  steps: Step[] = [
    { num: 1, label: 'Upload' },
    { num: 2, label: 'Extract Vectors' },
    { num: 3, label: 'Query RAG' },
    { num: 4, label: 'Audit Rules' },
    { num: 5, label: 'Save Report' },
  ];

  get currentStep(): number {
    if (this.progress < 25) return 1;
    if (this.progress < 50) return 2;
    if (this.progress < 75) return 3;
    if (this.progress < 95) return 4;
    return 5;
  }

  get progressWidth(): string {
    const step = this.currentStep;
    return `${((step - 1) / (this.steps.length - 1)) * 100}%`;
  }

  get stageLabel(): string {
    const p = this.progress;
    if (p < 25) return 'Uploading blueprint PDF to server...';
    if (p < 50) return 'Extracting layout geometry & building vectors...';
    if (p < 75) return 'Running LangGraph agent compliance search...';
    if (p < 95) return 'Analyzing building code violations...';
    return 'Finalizing report and compliance score...';
  }
}
