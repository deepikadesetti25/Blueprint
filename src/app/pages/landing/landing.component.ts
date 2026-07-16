import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { IconComponent } from '../../components/common/icon';

interface LandingFeature {
  title: string;
  description: string;
  icon: string;
  iconClass: string;
}

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent],
  template: `
    <div class="min-h-screen bg-white flex flex-col font-sans">
      <!-- Header navbar -->
      <header class="h-16 border-b border-slate-100 px-6 md:px-12 flex items-center justify-between select-none">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-extrabold text-lg shadow-sm">
            A
          </div>
          <span class="font-bold text-slate-800 tracking-wide text-sm">CodeAuditor AI</span>
        </div>
        <div class="flex items-center gap-4">
          <a
            routerLink="/login"
            class="text-xs font-bold text-slate-600 hover:text-blue-600 transition-colors"
          >
            Sign In
          </a>
          <a
            routerLink="/register"
            class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-all shadow-sm"
          >
            Get Started
          </a>
        </div>
      </header>

      <!-- Hero section -->
      <main class="flex-1 flex flex-col items-center">
        <!-- Banner section -->
        <section class="w-full max-w-7xl px-6 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div class="flex flex-col gap-6 text-left">
            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[10px] font-bold text-blue-700 border border-blue-100 self-start uppercase tracking-wider">
              <span class="w-1.5 h-1.5 rounded-full bg-blue-600 animate-ping"></span>
              Automated Building Compliance
            </div>

            <h1 class="text-4xl md:text-5xl font-black text-slate-900 leading-tight tracking-tight">
              Audit Blueprint Code Compliance <span class="text-blue-600">With AI Precision</span>
            </h1>

            <p class="text-sm md:text-base text-slate-500 leading-relaxed max-w-xl">
              Upload vector blueprint PDFs, run automated municipal compliance audits, map corridor clearances, and resolve regulatory violations before city inspection. Powered by LangGraph + RAG.
            </p>

            <div class="flex items-center gap-3.5 flex-wrap">
              <a
                routerLink="/register"
                class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-all shadow-md flex items-center gap-2"
              >
                <span>Get Started Now</span>
                <app-icon name="arrow-right" [size]="16"></app-icon>
              </a>
              <a
                routerLink="/login"
                class="px-6 py-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-sm rounded-xl transition-all shadow-sm"
              >
                Explore Demo View
              </a>
            </div>
          </div>

          <!-- Construction Blueprint Illustration Mock -->
          <div class="relative w-full h-[320px] md:h-[400px] bg-slate-50 border border-slate-200 rounded-2xl shadow-soft flex items-center justify-center p-6 overflow-hidden">
            <!-- Blueprint Grid Lines Background -->
            <div class="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            <!-- Visual SVG blueprint representing design theme -->
            <svg viewBox="0 0 400 250" class="w-full h-full text-slate-400 select-none z-10">
              <rect x="30" y="30" width="340" height="190" fill="none" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="3 3" />
              <line x1="150" y1="30" x2="150" y2="220" stroke="#3B82F6" stroke-width="1.5" />
              <line x1="30" y1="120" x2="370" y2="120" stroke="#3B82F6" stroke-width="1.5" />

              <!-- Doors/Stairs mocks -->
              <rect x="60" y="50" width="70" height="50" fill="none" stroke="#60A5FA" stroke-width="1.5" />
              <text x="65" y="65" class="text-[8px] font-bold fill-slate-400">ROOM A</text>
              <rect x="230" y="140" width="100" height="60" fill="none" stroke="#60A5FA" stroke-width="1.5" />
              <text x="235" y="155" class="text-[8px] font-bold fill-slate-400">STAIRWELL B</text>

              <!-- Code tags -->
              <circle cx="280" cy="170" r="10" fill="rgba(239, 68, 68, 0.15)" stroke="#EF4444" stroke-width="1.5" />
              <circle cx="280" cy="170" r="2" fill="#EF4444" />

              <rect x="100" y="150" width="30" height="20" fill="none" stroke="#10B981" stroke-width="1.5" />
              <circle cx="115" cy="160" r="8" fill="rgba(16, 185, 129, 0.15)" stroke="#10B981" stroke-width="1.5" />
            </svg>
            <div class="absolute bottom-5 left-5 bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-sm z-20 flex items-center gap-1.5 text-[10px] font-bold text-slate-700">
              <app-icon name="check-circle" [size]="14" className="text-emerald-500"></app-icon>
              <span>IBC 2026 Code Checks: 94% Pass</span>
            </div>
          </div>
        </section>

        <!-- Feature Cards Grid -->
        <section class="w-full bg-slate-50 border-t border-slate-100 py-20 flex justify-center">
          <div class="w-full max-w-7xl px-6 md:px-12 flex flex-col gap-12 text-center">
            <div class="flex flex-col gap-2">
              <h2 class="text-2xl font-black text-slate-800">Complete E2E Building Audit Infrastructure</h2>
              <p class="text-xs text-slate-500">Accelerate regulatory approvals by verifying layout configurations early in project timelines.</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div *ngFor="let feat of features" class="bg-white p-6 rounded-2xl border border-slate-250/60 shadow-soft flex flex-col gap-4 text-left">
                <span class="p-3 bg-slate-50 border border-slate-100 rounded-xl self-start">
                  <app-icon [name]="feat.icon" [size]="22" [className]="feat.iconClass"></app-icon>
                </span>
                <h4 class="text-sm font-bold text-slate-800">{{ feat.title }}</h4>
                <p class="text-xs text-slate-500 leading-relaxed">{{ feat.description }}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <!-- Footer -->
      <footer class="py-8 border-t border-slate-150 bg-white px-6 md:px-12 text-center text-xs text-slate-400 select-none">
        <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span class="font-bold text-slate-700 text-sm">CodeAuditor AI</span>
          <span class="text-[10px]">© {{ currentYear }} CodeAuditor. Built strictly for secure municipal validation compliance.</span>
        </div>
      </footer>
    </div>
  `
})
export class LandingComponent {
  currentYear = new Date().getFullYear();

  features: LandingFeature[] = [
    {
      title: 'Vector-Based PDF Extraction',
      description: 'Our engine extracts room layouts, corridor clearances, egress channels, and stair dimensions directly from vector blueprints.',
      icon: 'cpu',
      iconClass: 'text-blue-600',
    },
    {
      title: 'LangGraph RAG Audits',
      description: 'Cross-checks geometry maps against updated municipal code registries (IBC, NFPA, ADA) utilizing semantic search reasoning.',
      icon: 'shield',
      iconClass: 'text-emerald-600',
    },
    {
      title: 'Real-time Remediation Playbooks',
      description: 'Provides exact coordinate highlight overlays on blueprints along with step-by-step remediation advice to satisfy city inspectors.',
      icon: 'trending-up',
      iconClass: 'text-amber-600',
    },
  ];
}
