import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UploadService } from '../../services/upload.service';
import { NotificationService } from '../../services/notification.service';
import { Report } from '../../utils/constants';

// Layout Imports
import { SidebarComponent } from '../../components/layout/sidebar';
import { NavbarComponent } from '../../components/layout/navbar';
import { TopbarComponent } from '../../components/layout/topbar';
import { FooterComponent } from '../../components/layout/footer';

// Page Widgets
import { UploadCardComponent } from '../../components/upload/upload-card';
import { RecentUploadsComponent } from '../../components/dashboard/recent-uploads';

@Component({
  selector: 'app-upload-blueprint-page',
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    NavbarComponent,
    TopbarComponent,
    FooterComponent,
    UploadCardComponent,
    RecentUploadsComponent,
  ],
  template: `
    <div class="flex h-screen bg-white font-sans overflow-hidden">
      <app-sidebar></app-sidebar>

      <div class="flex-grow flex flex-col min-w-0 overflow-hidden">
        <app-navbar></app-navbar>
        <app-topbar></app-topbar>

        <main class="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Main Upload Card Section -->
          <div class="lg:col-span-2">
            <app-upload-card
              (onUploadStart)="handleUploadStart($event)"
              [isUploading]="isUploading()"
              [progress]="progress()"
            ></app-upload-card>
          </div>

          <!-- Sidebar recent uploads view -->
          <div>
            <app-recent-uploads [reports]="reports()"></app-recent-uploads>
          </div>
        </main>

        <app-footer></app-footer>
      </div>
    </div>
  `
})
export class UploadBlueprintComponent implements OnInit {
  private uploadService = inject(UploadService);
  private notificationService = inject(NotificationService);
  private router = inject(Router);

  isUploading = signal(false);
  progress = signal(0);
  reports = signal<Report[]>([]);

  ngOnInit() {
    this.fetchReports();
  }

  async fetchReports() {
    try {
      const list = await this.uploadService.getReports();
      this.reports.set(list);
    } catch (e) {
      console.error(e);
    }
  }

  async handleUploadStart(event: { file: File; standard: string }) {
    const { file, standard } = event;
    this.isUploading.set(true);
    this.progress.set(0);

    try {
      await this.uploadService.uploadBlueprint(
        file,
        standard,
        (percent) => this.progress.set(percent)
      );

      this.notificationService.addNotification(
        'Upload Successful',
        `Blueprint "${file.name}" uploaded successfully. Egress & safety checks initialized.`,
        'info'
      );

      // Delay slightly for visual effect then redirect
      setTimeout(() => {
        this.isUploading.set(false);
        this.router.navigate(['/dashboard']);
      }, 800);

    } catch (err) {
      console.error(err);
      this.notificationService.addNotification('Upload Failed', 'Failed to process blueprint PDF. Please try again.', 'danger');
      this.isUploading.set(false);
    }
  }
}
