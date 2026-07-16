import React from 'react';
import { getSeverityBadgeClass } from '../../utils/helpers';
import { FiMapPin, FiCheckCircle } from 'react-icons/fi';

export const HighlightPanel = ({
  violations = [],
  selectedViolation,
  onSelectViolation,
}) => {
  return (
    <div className="w-80 border-l border-slate-200 bg-white flex flex-col h-full overflow-hidden select-none shrink-0">
      <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
        <h4 className="text-xs font-bold text-slate-800">Violation Markers</h4>
        <span className="text-[10px] font-bold text-slate-500 bg-slate-200 px-2 py-0.5 rounded-full">
          {violations.length} Items
        </span>
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
        {violations.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-400">
            No violation tags mapped on this blueprint.
          </div>
        ) : (
          violations.map((viol) => {
            const isSelected = selectedViolation?.id === viol.id;
            return (
              <div
                key={viol.id}
                onClick={() => onSelectViolation(viol)}
                className={`p-3 text-left transition-colors cursor-pointer flex items-start gap-2.5 ${
                  isSelected ? 'bg-blue-50/40 border-l-4 border-l-blue-600 pl-2' : 'hover:bg-slate-50/50'
                }`}
              >
                <span className={`p-1.5 rounded-lg shrink-0 ${
                  viol.severity === 'High' 
                    ? 'bg-red-50 text-red-500 border border-red-100' 
                    : viol.severity === 'Medium' 
                    ? 'bg-amber-50 text-amber-500 border border-amber-100' 
                    : 'bg-blue-50 text-blue-500 border border-blue-100'
                }`}>
                  <FiMapPin size={14} />
                </span>

                <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">
                      {viol.codeSection}
                    </span>
                    <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full uppercase ${getSeverityBadgeClass(viol.severity)}`}>
                      {viol.severity}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-slate-800 truncate">
                    {viol.title}
                  </span>
                  <span className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                    {viol.status === 'Resolved' && <FiCheckCircle className="text-emerald-500" />}
                    {viol.location}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default HighlightPanel;
