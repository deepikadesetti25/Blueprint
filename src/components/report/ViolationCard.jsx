import React from 'react';
import { getSeverityBadgeClass } from '../../utils/helpers';
import Badge from '../common/Badge';
import { FiMapPin, FiInfo, FiCheckCircle, FiChevronRight } from 'react-icons/fi';

export const ViolationCard = ({
  violation = {},
  onStatusChange,
  isSelected = false,
  onClick,
}) => {
  const { id, codeSection, title, description, severity, status, location, recommendation } = violation;

  const handleStatusToggle = (e) => {
    e.stopPropagation();
    if (!onStatusChange) return;
    
    // Toggle Open -> Resolved -> Disputed -> Open
    const nextStatusMap = {
      Open: 'Resolved',
      Resolved: 'Disputed',
      Disputed: 'Open',
    };
    onStatusChange(id, nextStatusMap[status] || 'Open');
  };

  const getStatusBadge = (s) => {
    switch (s) {
      case 'Resolved':
        return <Badge variant="success">Resolved</Badge>;
      case 'Disputed':
        return <Badge variant="neutral">Disputed</Badge>;
      default:
        return <Badge variant="danger">Open</Badge>;
    }
  };

  return (
    <div
      onClick={onClick}
      className={`bg-white p-5 rounded-xl border transition-all text-left flex flex-col gap-3 cursor-pointer ${
        isSelected ? 'ring-2 ring-blue-500 border-transparent shadow-md' : 'border-slate-200 hover:border-slate-350 shadow-soft'
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${getSeverityBadgeClass(severity)}`}>
            {severity}
          </span>
          <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded uppercase tracking-wider">
            {codeSection}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {getStatusBadge(status)}
          <button
            onClick={handleStatusToggle}
            className="text-[10px] font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-2 py-0.5 rounded transition-all"
            title="Change compliance audit review status"
          >
            Update
          </button>
        </div>
      </div>

      {/* Main Info */}
      <div className="flex flex-col gap-1">
        <h4 className="text-sm font-bold text-slate-800 flex items-center justify-between">
          <span>{title}</span>
          <FiChevronRight className={`text-slate-400 transition-transform ${isSelected ? 'rotate-90 text-blue-500' : ''}`} size={16} />
        </h4>
        
        <p className="text-xs text-slate-500 leading-relaxed mt-1">
          {description}
        </p>
      </div>

      {/* Accordion Content when Selected */}
      {isSelected && (
        <div className="mt-2 pt-3 border-t border-slate-100 flex flex-col gap-3 animate-fade-in">
          {/* Location details */}
          <div className="flex items-center gap-2 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
            <FiMapPin className="text-slate-400 shrink-0" size={14} />
            <span>Location: <strong className="font-bold text-slate-700">{location}</strong></span>
          </div>

          {/* RAG Recommendation */}
          <div className="bg-blue-50/30 border border-blue-100 p-3 rounded-lg flex gap-2.5 text-xs text-blue-800">
            <FiInfo className="text-blue-500 mt-0.5 shrink-0" size={15} />
            <div className="flex flex-col gap-1">
              <span className="font-bold">Suggested Remediation:</span>
              <p className="text-blue-600 leading-relaxed mt-0.5">{recommendation}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViolationCard;
