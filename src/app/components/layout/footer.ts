import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="py-4 border-t border-slate-100 bg-white px-6 text-center text-[10px] font-semibold text-slate-400 select-none">
      <div class="flex items-center justify-between">
        <span>© {{ currentYear }} CodeAuditor AI Corp. All rights reserved.</span>
        <div class="flex items-center gap-4">
          <a href="#" class="hover:text-blue-600 transition-colors">Privacy Policy</a>
          <a href="#" class="hover:text-blue-600 transition-colors">Terms of Service</a>
          <a href="#" class="hover:text-blue-600 transition-colors">API System Status</a>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
