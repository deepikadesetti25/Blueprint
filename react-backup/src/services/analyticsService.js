import { mockRequest } from './api';

export const analyticsService = {
  getComplianceTrends: async () => {
    return mockRequest(() => {
      return {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        scores: [78, 80, 82, 85, 84, 88, 91],
        volumes: [12, 14, 18, 22, 20, 25, 28]
      };
    }, 450);
  },

  getViolationDistribution: async () => {
    return mockRequest(() => {
      return {
        labels: ['Egress & Fire Safety', 'Accessibility (ADA)', 'Stairs & Guardrails', 'Mechanical & Vent', 'Electrical systems'],
        counts: [15, 12, 8, 5, 3],
        colors: ['#EF4444', '#2563EB', '#F59E0B', '#10B981', '#6366F1']
      };
    }, 350);
  },

  getMonthlyActivity: async () => {
    return mockRequest(() => {
      return {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        audited: [10, 12, 16, 20, 18, 24, 26],
        failed: [2, 2, 2, 2, 2, 1, 2]
      };
    }, 400);
  },

  getRiskStatistics: async () => {
    return mockRequest(() => {
      return {
        highRisk: 12,
        mediumRisk: 25,
        lowRisk: 42,
        resolvedThisMonth: 18
      };
    }, 300);
  }
};

export default analyticsService;
