import { mockRequest } from './api';
import { MOCK_REPORTS } from '../utils/constants';

// Set up initial localStorage storage for reports
if (!localStorage.getItem('auditor_reports')) {
  localStorage.setItem('auditor_reports', JSON.stringify(MOCK_REPORTS));
}

export const uploadService = {
  getReports: async () => {
    return mockRequest(() => {
      const reports = localStorage.getItem('auditor_reports');
      return JSON.parse(reports);
    }, 500);
  },

  uploadBlueprint: async (file, codeStandard, onProgress) => {
    // Simulate chunk uploads by calling onProgress periodically
    for (let progress = 10; progress <= 100; progress += 20) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (onProgress) onProgress(progress);
    }

    const currentReports = JSON.parse(localStorage.getItem('auditor_reports') || '[]');
    const newReportId = 'rep-' + Math.random().toString(36).substr(2, 9);
    
    // Create new report record, starting as "Auditing"
    const newReport = {
      id: newReportId,
      name: file.name || 'Uploaded Blueprint.pdf',
      uploadDate: new Date().toISOString(),
      status: 'Auditing',
      complianceScore: 0,
      fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB` || '5.2 MB',
      totalViolations: 0,
      codeStandard: codeStandard || 'IBC-2024',
      violations: [],
    };

    const updatedReports = [newReport, ...currentReports];
    localStorage.setItem('auditor_reports', JSON.stringify(updatedReports));

    // Simulate AI audit engine running in background.
    // In 6 seconds, we'll mark this report as "Completed" and add some random violations!
    setTimeout(() => {
      const latestReports = JSON.parse(localStorage.getItem('auditor_reports') || '[]');
      const targetReport = latestReports.find((r) => r.id === newReportId);
      if (targetReport) {
        targetReport.status = 'Completed';
        targetReport.complianceScore = Math.floor(Math.random() * 25) + 70; // 70 to 95
        
        // Mock code violations for this uploaded file
        targetReport.violations = [
          {
            id: 'viol-new-1',
            codeSection: 'IBC Section 1010.1.5',
            title: 'Door landing slope exceeds maximum 2%',
            description: 'The exterior exit landing at door D-101 has a slope of 3.5%. Maximum slope in any direction is 2% (1:48).',
            severity: 'High',
            status: 'Open',
            location: 'Main West Exit, Grid A-2',
            recommendation: 'Regrade concrete landing area to ensure slope does not exceed 2% (0.25 inches per foot).',
            coordinates: { x: 300, y: 220, r: 25 },
          },
          {
            id: 'viol-new-2',
            codeSection: 'IBC Section 1013.2',
            title: 'Floor level change without ramp',
            description: 'Level change of 1.5 inches detected between corridor and mechanical room without a code-compliant slope ramp.',
            severity: 'Medium',
            status: 'Open',
            location: 'Mechanical Room entrance, Grid D-4',
            recommendation: 'Provide a bevel transition (1:2 slope max) or code-compliant ramp run.',
            coordinates: { x: 580, y: 340, r: 30 },
          },
          {
            id: 'viol-new-3',
            codeSection: 'ADA Section 609.4',
            title: 'Grab bar installation height out of bounds',
            description: 'Toilet grab bar centerline measures 30 inches above the finish floor. ADA Section 609.4 requires height between 33 and 36 inches.',
            severity: 'Low',
            status: 'Open',
            location: 'Ground Floor Toilet, Grid B-3',
            recommendation: 'Adjust mounting brackets to raise grab bars to 34 inches above finished floor level.',
            coordinates: { x: 450, y: 120, r: 20 },
          }
        ];
        targetReport.totalViolations = targetReport.violations.length;

        // Save back
        localStorage.setItem('auditor_reports', JSON.stringify(latestReports));
        
        // Trigger notification event (simulate SSE or websocket event)
        const customEvent = new CustomEvent('audit_completed', { 
          detail: { 
            reportId: newReportId, 
            reportName: targetReport.name,
            violationsCount: targetReport.totalViolations 
          } 
        });
        window.dispatchEvent(customEvent);
      }
    }, 6000);

    return newReport;
  }
};

export default uploadService;
