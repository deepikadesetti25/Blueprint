import React from 'react';
import { FiAlertTriangle, FiBookOpen, FiFileText, FiCalendar } from 'react-icons/fi';
import { formatDate } from '../../utils/helpers';

export const ComplianceSummary = ({ report = {} }) => {
  const { name, uploadDate, codeStandard, fileSize, violations = [] } = report;

  const highCount = violations.filter((v) => v.severity === 'High').length;
  const mediumCount = violations.filter((v) => v.severity === 'Medium').length;
  const lowCount = violations.filter((v) => v.severity === 'Low').length;

  const stats = [
    { label: 'High Severity', count: highCount, bg: 'bg-red-50 text-red-700 border-red-150' },
    { label: 'Medium Severity', count: mediumCount, bg: 'bg-amber-50 text-amber-700 border-amber-150' },
    { label: 'Low Severity', count: lowCount, bg: 'bg-blue-50 text-blue-700 border-blue-150' },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-soft p-5 flex flex-col gap-4 text-left">
      <h4 className="text-xs font-bold text-slate-800">Compliance Parameters</h4>

      {/* Meta grid */}
      <div className="grid grid-cols-2 gap-4 border-b border-slate-100 pb-4 text-xs">
        <div className="flex items-center gap-2">
          <FiFileText className="text-slate-400" size={15} />
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Blueprint File</span>
            <span className="font-bold text-slate-700 truncate" title={name}>{name}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <FiCalendar className="text-slate-400" size={15} />
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Audit Executed</span>
            <span className="font-bold text-slate-700">{formatDate(uploadDate)}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-1">
          <FiBookOpen className="text-slate-400" size={15} />
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Code Version</span>
            <span className="font-bold text-slate-700">{codeStandard}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-1">
          <FiAlertTriangle className="text-slate-400" size={15} />
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Total Failures</span>
            <span className="font-bold text-slate-700">{violations.length} logged</span>
          </div>
        </div>
      </div>

      {/* Severity pill breakdown */}
      <div className="flex flex-col gap-2">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Severity Breakdown</span>
        <div className="grid grid-cols-3 gap-3">
          {stats.map((stat, idx) => (
            <div key={idx} className={`p-3 rounded-lg border text-center flex flex-col gap-0.5 ${stat.bg}`}>
              <span className="text-[9px] font-bold uppercase tracking-wider opacity-80">{stat.label}</span>
              <span className="text-lg font-black">{stat.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ComplianceSummary;
