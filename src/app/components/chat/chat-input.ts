import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <form (submit)="handleSubmit($event)" class="border-t border-slate-200 bg-white p-3 flex gap-2 items-center">
      <input
        type="text"
        [(ngModel)]="text"
        name="chatTextInput"
        [disabled]="disabled"
        placeholder="Ask the AI compliance copilot a question..."
        class="flex-1 px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-slate-800 placeholder-slate-400"
      />
      <button
        type="submit"
        [disabled]="!text.trim() || disabled"
        class="p-2 bg-blue-600 hover:bg-blue-700 text-white disabled:bg-blue-300 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center justify-center shrink-0"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      </button>
    </form>
  `
})
export class ChatInputComponent {
  @Input() disabled: boolean = false;
  @Output() onSend = new EventEmitter<string>();

  text: string = '';

  handleSubmit(e: Event) {
    e.preventDefault();
    if (!this.text.trim() || this.disabled) return;
    this.onSend.emit(this.text.trim());
    this.text = '';
  }
}
