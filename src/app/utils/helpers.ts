import { SEVERITY_COLORS, Violation } from './constants';

export const formatDate = (dateString: string): string => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const getSeverityBadgeClass = (severity: 'High' | 'Medium' | 'Low'): string => {
  const colors = SEVERITY_COLORS[severity] || SEVERITY_COLORS.Low;
  return `${colors.bg} ${colors.text} border ${colors.border}`;
};

export const getScoreColor = (score: number): string => {
  if (score >= 90) return 'text-green-600 bg-green-50 border-green-200';
  if (score >= 80) return 'text-blue-600 bg-blue-50 border-blue-200';
  if (score >= 70) return 'text-amber-600 bg-amber-50 border-amber-200';
  return 'text-red-600 bg-red-50 border-red-200';
};

export const getScoreRingColor = (score: number): string => {
  if (score >= 90) return '#10B981'; // Green
  if (score >= 80) return '#2563EB'; // Blue
  if (score >= 70) return '#F59E0B'; // Orange
  return '#EF4444'; // Red
};

export const getRandomId = (prefix: string = 'id'): string => {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
};

export const calculateViolationStats = (violations: Violation[]) => {
  return violations.reduce(
    (stats, v) => {
      if (v.severity === 'High') stats.high++;
      else if (v.severity === 'Medium') stats.medium++;
      else stats.low++;
      stats.total++;
      return stats;
    },
    { total: 0, high: 0, medium: 0, low: 0 }
  );
};
