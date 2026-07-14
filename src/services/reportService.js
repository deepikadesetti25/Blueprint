import { mockRequest } from './api';

export const reportService = {
  getReportById: async (id) => {
    return mockRequest(() => {
      const reports = JSON.parse(localStorage.getItem('auditor_reports') || '[]');
      return reports.find((r) => r.id === id) || null;
    }, 400);
  },

  updateViolationStatus: async (reportId, violationId, newStatus) => {
    return mockRequest(() => {
      const reports = JSON.parse(localStorage.getItem('auditor_reports') || '[]');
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
  },

  downloadReportPdf: async (reportId) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    // Simulated PDF binary download trigger
    console.log(`Downloading compiled report PDF for ID: ${reportId}`);
    return true;
  }
};

export default reportService;
