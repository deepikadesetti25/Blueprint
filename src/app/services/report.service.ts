import { Injectable } from '@angular/core';
import { Report, Violation } from '../utils/constants';
import { mockRequest } from './upload.service';

@Injectable({
  providedIn: 'root',
})
export class ReportService {
  async getReportById(id: string): Promise<Report | null> {
    return mockRequest(() => {
      const reports: Report[] = JSON.parse(localStorage.getItem('auditor_reports') || '[]');
      return reports.find((r) => r.id === id) || null;
    }, 400);
  }

  async updateViolationStatus(reportId: string, violationId: string, newStatus: 'Open' | 'Resolved'): Promise<Report> {
    return mockRequest(() => {
      const reports: Report[] = JSON.parse(localStorage.getItem('auditor_reports') || '[]');
      const reportIndex = reports.findIndex((r) => r.id === reportId);

      if (reportIndex !== -1) {
        const report = reports[reportIndex];
        const violationIndex = report.violations.findIndex((v) => v.id === violationId);

        if (violationIndex !== -1) {
          report.violations[violationIndex].status = newStatus;
          // Save updated list
          reports[reportIndex] = report;
          localStorage.setItem('auditor_reports', JSON.stringify(reports));
          return report;
        }
      }
      throw new Error('Report or violation not found');
    }, 300);
  }

  async downloadReportPdf(reportId: string): Promise<boolean> {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    // Simulated PDF binary download trigger
    console.log(`Downloading compiled report PDF for ID: ${reportId}`);
    return true;
  }
}
