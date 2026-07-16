import React from 'react';
import { FiAlertCircle, FiCheckSquare } from 'react-icons/fi';

export const RiskStatistics = ({ stats = {} }) => {
  const { highRisk = 12, mediumRisk = 25, lowRisk = 42, resolvedThisMonth = 18 } = stats;

  const riskLevels = [
    { label: 'High Severity', count: highRisk, color: 'text-red-600 bg-red-50 border-red-100' },
    { label: 'Medium Severity', count: mediumRisk, color: 'text-amber-600 bg-amber-50 border-amber-100' },
    { label: 'Low Severity', count: lowRisk, color: 'text-blue-600 bg-blue-50 border-blue-100' },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-soft p-5 text-left flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold text-slate-800">Risk & Severity Matrix</h4>
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
          <FiCheckSquare />
          <span>{resolvedThisMonth} resolved</span>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {riskLevels.map((risk, idx) => (
          <div key={idx} className={`p-3 rounded-lg border flex items-center justify-between ${risk.color}`}>
            <div className="flex items-center gap-2 text-xs font-bold">
              <FiAlertCircle size={15} />
              <span>{risk.label}</span>
            </div>
            <span className="text-sm font-black">{risk.count} active</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RiskStatistics;
