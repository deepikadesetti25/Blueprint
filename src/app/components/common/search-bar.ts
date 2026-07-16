import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IconComponent } from './icon';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule, IconComponent],
  template: `
    <div [class]="'relative flex items-center w-full ' + className">
      <span class="absolute left-3 text-slate-400">
        <app-icon name="search" [size]="18"></app-icon>
      </span>
      <input
        type="text"
        [(ngModel)]="value"
        (ngModelChange)="onChange.emit($event)"
        [placeholder]="placeholder"
        class="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-slate-800 placeholder-slate-400"
      />
    </div>
  `
})
export class SearchBarComponent {
  @Input() value: string = '';
  @Input() placeholder: string = 'Search blueprint audits, code sections...';
  @Input() className: string = '';
  @Output() onChange = new EventEmitter<string>();
}
