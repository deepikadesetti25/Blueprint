import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../common/icon';

export interface ChatMessage {
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

@Component({
  selector: 'app-message-bubble',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div [class]="'flex gap-3 max-w-[85%] ' + (isAI ? 'self-start' : 'self-end flex-row-reverse')">
      <!-- Icon -->
      <div
        [class]="'w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-xs border ' + 
          (isAI ? 'bg-blue-100 border-blue-200 text-blue-700' : 'bg-slate-100 border-slate-200 text-slate-700')"
      >
        <app-icon [name]="isAI ? 'cpu' : 'user'" [size]="14"></app-icon>
      </div>

      <!-- Bubble text -->
      <div class="flex flex-col gap-1 text-xs">
        <div
          [class]="'px-4 py-2.5 rounded-xl border text-left leading-relaxed ' + 
            (isAI ? 'bg-slate-50 border-slate-200 text-slate-800 rounded-tl-none' : 'bg-blue-600 border-blue-600 text-white rounded-tr-none')"
        >
          <p>{{ message.text }}</p>
        </div>
        <span [class]="'text-[9px] text-slate-400 font-semibold px-1 ' + (!isAI ? 'text-right' : '')">
          {{ message.timestamp }}
        </span>
      </div>
    </div>
  `
})
export class MessageBubbleComponent {
  @Input() message!: ChatMessage;

  get isAI(): boolean {
    return this.message.sender === 'ai';
  }
}
