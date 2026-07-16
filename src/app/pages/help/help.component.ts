import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Layout Imports
import { SidebarComponent } from '../../components/layout/sidebar';
import { NavbarComponent } from '../../components/layout/navbar';
import { TopbarComponent } from '../../components/layout/topbar';
import { FooterComponent } from '../../components/layout/footer';
import { IconComponent } from '../../components/common/icon';

// AI Chat Import
import { AIChatComponent } from '../../components/chat/ai-chat';

interface FAQ {
  q: string;
  a: string;
}

@Component({
  selector: 'app-help-page',
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    NavbarComponent,
    TopbarComponent,
    FooterComponent,
    IconComponent,
    AIChatComponent
  ],
  template: `
    <div class="flex h-screen bg-white font-sans overflow-hidden">
      <app-sidebar></app-sidebar>

      <div class="flex-1 flex flex-col min-w-0 overflow-hidden">
        <app-navbar></app-navbar>
        <app-topbar></app-topbar>

        <main class="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">

          <!-- Left panel: FAQs -->
          <div class="lg:col-span-2 flex flex-col gap-5">
            <div>
              <h2 class="text-xl font-black text-slate-800 flex items-center gap-2">
                <app-icon name="help-circle" [size]="20" className="text-blue-600"></app-icon>
                Compliance Knowledge Base
              </h2>
              <p class="text-xs text-slate-500 mt-1">
                Browse popular FAQs regarding building codes, ADA regulations, and RAG audit methods.
              </p>
            </div>

            <div class="flex flex-col gap-4">
              <div *ngFor="let faq of faqs" class="bg-white p-5 rounded-xl border border-slate-200 shadow-soft flex flex-col gap-2">
                <span class="text-xs font-bold text-slate-800 leading-normal">
                  Q: {{ faq.q }}
                </span>
                <p class="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-2.5 mt-1">
                  {{ faq.a }}
                </p>
              </div>
            </div>
          </div>

          <!-- Right panel: AI Copilot consult widgets -->
          <div class="flex flex-col gap-5">
            <div>
              <h2 class="text-sm font-black text-slate-800 flex items-center gap-2">
                <app-icon name="message-square" [size]="16" className="text-blue-500"></app-icon>
                Consult AI Copilot
              </h2>
              <p class="text-[11px] text-slate-400 font-semibold mt-1">
                Ask specific questions about building code clauses.
              </p>
            </div>

            <app-ai-chat></app-ai-chat>
          </div>

        </main>

        <app-footer></app-footer>
      </div>
    </div>
  `
})
export class HelpComponent {
  faqs: FAQ[] = [
    {
      q: 'How does the AI verify building code rules?',
      a: 'The engine uses a Retrieval-Augmented Generation (RAG) system. It parses vector shapes from PDF drawing sheets, maps their structural and pathway coordinates, and queries them semantic-wise against pre-indexed building code standards databases (IBC 2026, ADA 2010, NFPA 101).',
    },
    {
      q: 'What is the required clearance width for exit corridors?',
      a: 'According to IBC Section 1008.1.1.1, the minimum required egress corridor width is 44 inches for occupancies exceeding 50 people. Corridors with fewer than 50 occupants may use 36 inches minimum clear path.',
    },
    {
      q: 'What are the ADA rules regarding toilet grab bars installation height?',
      a: 'ADA Section 609.4 requires grab bars to be installed in a horizontal position between 33 inches and 36 inches maximum above the finish floor, measured to the top of the gripping surface.',
    },
    {
      q: 'Can I resolve code violations directly on the dashboard?',
      a: 'Yes. You can click "Update" on a violation card inside the report page to change its status to "Resolved" once drafts are corrected. You can also log "Disputed" statuses if seeking variances.',
    },
  ];
}
