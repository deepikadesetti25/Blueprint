import React from 'react';
import { getScoreColor, getScoreRingColor } from '../../utils/helpers';

export const ComplianceScoreCard = ({ score = 0 }) => {
  const strokeDashoffset = 251.2 - (251.2 * score) / 100;
  const ringColor = getScoreRingColor(score);

  const getScoreRating = (s) => {
    if (s >= 90) return { label: 'Excellent', desc: 'Highly compliant with code standards. Minor tweaks may apply.' };
    if (s >= 80) return { label: 'Satisfactory', desc: 'Compliant in critical fields. Resolve open minor warnings.' };
    if (s >= 70) return { label: 'Conditional Pass', desc: 'Multiple failures. Action required to prevent inspector denial.' };
    return { label: 'Audit Failure', desc: 'Critical structural or safety egress violations identified.' };
  };

  const rating = getScoreRating(score);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-soft p-5 flex items-center gap-6">
      {/* Gauge Ring */}
      <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="#F1F5F9"
            strokeWidth="8"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke={ringColor}
            strokeWidth="8"
            strokeDasharray="251.2"
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-2xl font-black text-slate-800 tracking-tight">{score}%</span>
          <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Score</span>
        </div>
      </div>

      {/* Score Rating Description */}
      <div className="flex-1 text-left min-w-0">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Compliance Threshold</span>
        <h4 className="text-sm font-black text-slate-800 mt-1">{rating.label}</h4>
        <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{rating.desc}</p>
      </div>
    </div>
  );
};

export default ComplianceScoreCard;
