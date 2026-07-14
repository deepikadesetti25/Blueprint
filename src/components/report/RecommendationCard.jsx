import React from 'react';
import { FiCheckSquare, FiCpu, FiTrendingUp } from 'react-icons/fi';

export const RecommendationCard = ({ report = {} }) => {
  const { violations = [] } = report;

  // Filter down to Open violations to recommend fixes
  const openViolations = violations.filter((v) => v.status === 'Open');

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-soft p-5 text-left flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <span className="p-1.5 bg-blue-50 text-blue-600 rounded-lg border border-blue-150">
          <FiCpu size={16} />
        </span>
        <h4 className="text-xs font-bold text-slate-800">AI Remediation Plan</h4>
      </div>

      <div className="flex flex-col gap-3">
        {openViolations.length === 0 ? (
          <div className="flex items-center gap-2.5 p-3 rounded-lg border border-emerald-100 bg-emerald-50/20 text-xs text-emerald-800">
            <FiCheckSquare className="text-emerald-500 shrink-0" size={16} />
            <span className="font-semibold">All violations resolved! The plan satisfies compliance rules.</span>
          </div>
        ) : (
          openViolations.map((viol, idx) => (
            <div key={viol.id} className="p-3 border border-slate-100 bg-slate-50/30 rounded-lg flex items-start gap-3 text-xs">
              <span className="font-black text-slate-400 mt-0.5 w-4 text-center shrink-0">
                {idx + 1}.
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">
                    {viol.codeSection}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold">• {viol.location}</span>
                </div>
                <h5 className="font-bold text-slate-700 mt-1 truncate">{viol.title}</h5>
                <p className="text-slate-500 mt-1 leading-relaxed">
                  {viol.recommendation}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecommendationCard;
