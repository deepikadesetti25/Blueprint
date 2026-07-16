import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../common/icon';

interface CardItem {
  title: string;
  value: string;
  sub: string;
  icon: string;
  iconClass: string;
  bg: string;
}

@Component({
  selector: 'app-analytics-cards',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
      <div *ngFor="let card of cards" class="bg-white p-5 rounded-xl border border-slate-200 shadow-soft flex items-start gap-4 text-left">
        <div [class]="'p-3 rounded-lg ' + card.bg + ' shrink-0'">
          <app-icon [name]="card.icon" [size]="20" [className]="card.iconClass"></app-icon>
        </div>
        <div class="flex-grow text-left min-w-0">
          <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{{ card.title }}</span>
          <h3 class="text-xl font-black text-slate-800 mt-0.5">{{ card.value }}</h3>
          <p class="text-[10px] text-slate-500 mt-1 truncate">{{ card.sub }}</p>
        </div>
      </div>
    </div>
  `
})
export class AnalyticsCardsComponent implements OnChanges {
  @Input() trends: any = {};

  cards: CardItem[] = [];

  ngOnChanges(): void {
    this.cards = [
      {
        title: 'Compliance Momentum',
        value: '+13% MoM',
        sub: 'Increase in average score since Jan',
        icon: 'trending-up',
        iconClass: 'text-emerald-500',
        bg: 'bg-emerald-50/50',
      },
      {
        title: 'Remediation Velocity',
        value: '72%',
        sub: 'Violations resolved within 7 days',
        icon: 'check-circle',
        iconClass: 'text-blue-500',
        bg: 'bg-blue-50/50',
      },
      {
        title: 'Vector Coverage',
        value: '184k',
        sub: 'Blueprint geometries indexed',
        icon: 'file-text',
        iconClass: 'text-indigo-500',
        bg: 'bg-indigo-50/50',
      },
    ];
  }
}
