import React from 'react';
import { FiCheckSquare, FiAlertTriangle, FiBook } from 'react-icons/fi';

export const ComplianceOverview = ({ reports = [] }) => {
  const completed = reports.filter((r) => r.status === 'Completed');
  const allViolations = completed.reduce((arr, r) => [...arr, ...r.violations], []);
  
  // Calculate top failing chapters
  const chapterCounts = allViolations.reduce((acc, v) => {
    // extract chapter name from codeSection e.g. "IBC Section 1011.5.2" -> "Section 1011 (Stairs/Egress)"
    const match = v.codeSection.match(/(?:Section|ADA|NFPA)\s+(\d+)/i);
    const secNum = match ? match[1] : 'General';
    let label = `Section ${secNum}`;
    
    if (secNum.startsWith('10')) label = 'Section 10 (Means of Egress)';
    else if (secNum.startsWith('11') || secNum.startsWith('40')) label = 'ADA Chapter 4 (Accessibility)';
    else if (secNum.startsWith('8')) label = 'Section 8 (Fire/Smoke Protection)';
    else if (secNum.startsWith('9')) label = 'Section 9 (Fire Protection Systems)';

    acc[label] = (acc[label] || 0) + 1;
    return acc;
  }, {});

  const topChapters = Object.entries(chapterCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-soft p-5 flex flex-col gap-4">
      <h4 className="text-xs font-bold text-slate-800">Compliance Deficit Analysis</h4>
      
      <div className="flex flex-col gap-4">
        {/* Core summary */}
        <div className="bg-slate-50 border border-slate-100 p-4 rounded-lg flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-slate-600 font-semibold">
            <FiCheckSquare className="text-emerald-500" size={16} />
            <span>Audited Files:</span>
          </div>
          <span className="font-bold text-slate-800">{completed.length} Blueprints</span>
        </div>

        {/* Top failing categories */}
        <div className="flex flex-col gap-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Top Code Failure Areas</span>
          {topChapters.length === 0 ? (
            <span className="text-xs text-slate-400 text-center py-2">No failures logged yet.</span>
          ) : (
            topChapters.map((chap, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs py-1">
                <div className="flex items-center gap-2 font-medium text-slate-700 min-w-0">
                  <FiBook className="text-blue-500 shrink-0" size={14} />
                  <span className="truncate">{chap.name}</span>
                </div>
                <span className="font-bold text-rose-600 shrink-0 bg-rose-50 px-2 py-0.5 rounded-full text-[10px]">
                  {chap.count} {chap.count === 1 ? 'failure' : 'failures'}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ComplianceOverview;
