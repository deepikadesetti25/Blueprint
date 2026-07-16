import { Component, ElementRef, Input, OnChanges, SimpleChanges, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatMessage, MessageBubbleComponent } from './message-bubble';
import { IconComponent } from '../common/icon';

@Component({
  selector: 'app-chat-window',
  standalone: true,
  imports: [CommonModule, MessageBubbleComponent, IconComponent],
  template: `
    <div #scrollContainer class="flex-grow overflow-y-auto p-4 flex flex-col gap-4 min-h-0 bg-slate-50/50">
      <div *ngIf="messages.length === 0" class="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-400">
        <div class="p-3 bg-blue-50 text-blue-500 rounded-full mb-3 border border-blue-100">
          <app-icon name="cpu" [size]="24"></app-icon>
        </div>
        <h4 class="text-xs font-bold text-slate-800">Compliance Assistant Chat</h4>
        <p class="text-[10px] text-slate-500 max-w-[200px] mt-1 leading-normal">
          Ask any questions regarding code violations, IBC rules, or ADA guidelines.
        </p>
      </div>

      <ng-container *ngIf="messages.length > 0">
        <app-message-bubble *ngFor="let msg of messages; trackBy: trackById" [message]="msg"></app-message-bubble>
      </ng-container>

      <!-- Typing loader -->
      <div *ngIf="isTyping" class="flex gap-3 self-start max-w-[80%] items-center animate-pulse">
        <div class="w-7 h-7 rounded-full shrink-0 flex items-center justify-center bg-blue-50 border border-blue-100 text-blue-500 text-xs">
          <app-icon name="cpu" [size]="14" className="animate-spin"></app-icon>
        </div>
        <div class="bg-slate-100 border border-slate-200 px-3 py-2 rounded-xl rounded-tl-none text-slate-500 text-[10px] font-semibold">
          Assistant is querying code base...
        </div>
      </div>
    </div>
  `
})
export class ChatWindowComponent implements OnChanges, AfterViewChecked {
  @Input() messages: ChatMessage[] = [];
  @Input() isTyping: boolean = false;
  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

  private shouldScrollToBottom = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['messages'] || changes['isTyping']) {
      this.shouldScrollToBottom = true;
    }
  }

  ngAfterViewChecked(): void {
    if (this.shouldScrollToBottom) {
      this.scrollToBottom();
      this.shouldScrollToBottom = false;
    }
  }

  private scrollToBottom(): void {
    try {
      this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
    } catch (err) {}
  }

  trackById(index: number, item: ChatMessage): string {
    return index + '-' + item.timestamp;
  }
}
