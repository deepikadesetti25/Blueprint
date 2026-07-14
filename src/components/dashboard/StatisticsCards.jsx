import React from 'react';
import { FiFile, FiCheckSquare, FiAlertCircle, FiClock } from 'react-icons/fi';

export const StatisticsCards = ({ reports = [] }) => {
  // Compute numbers dynamically
  const total = reports.length;
  const completed = reports.filter((r) => r.status === 'Completed');
  const auditing = reports.filter((r) => r.status === 'Auditing').length;
  
  const totalViolations = completed.reduce((sum, r) => sum + (r.totalViolations || 0), 0);
  const avgScore = completed.length > 0 
    ? Math.round(completed.reduce((sum, r) => sum + r.complianceScore, 0) / completed.length)
    : 0;

  const stats = [
    {
      title: 'Total Blueprints',
      value: total,
      sub: `${completed.length} Audited successfully`,
      icon: <FiFile size={22} className="text-blue-600" />,
      bg: 'bg-blue-50/50',
    },
    {
      title: 'Avg Compliance Score',
      value: total > 0 ? `${avgScore}%` : 'N/A',
      sub: avgScore >= 80 ? 'Meeting code thresholds' : 'Action required',
      icon: <FiCheckSquare size={22} className="text-emerald-600" />,
      bg: 'bg-emerald-50/50',
    },
    {
      title: 'Active Code Violations',
      value: totalViolations,
      sub: `${reports.filter(r => r.violations?.some(v => v.status === 'Open')).length} blueprints impacted`,
      icon: <FiAlertCircle size={22} className="text-rose-600" />,
      bg: 'bg-rose-50/50',
    },
    {
      title: 'Audits In Progress',
      value: auditing,
      sub: auditing > 0 ? 'AI Engine working...' : 'All queues clear',
      icon: <FiClock size={22} className="text-amber-600" />,
      bg: 'bg-amber-50/50',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className="bg-white p-5 rounded-xl border border-slate-200 shadow-soft hover-scale flex items-start gap-4 transition-all"
        >
          <div className={`p-3 rounded-lg ${stat.bg} shrink-0`}>
            {stat.icon}
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">{stat.title}</span>
            <h3 className="text-2xl font-bold text-slate-800 tracking-tight mt-0.5">{stat.value}</h3>
            <p className="text-[10px] text-slate-500 mt-1 truncate">{stat.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatisticsCards;
