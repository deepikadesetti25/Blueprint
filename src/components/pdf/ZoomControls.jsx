import React from 'react';
import { FiPlus, FiMinus, FiRotateCcw } from 'react-icons/fi';

export const ZoomControls = ({ onZoomIn, onZoomOut, onResetZoom }) => {
  return (
    <div className="absolute bottom-4 right-4 bg-white/95 border border-slate-200 shadow-lg rounded-xl flex flex-col overflow-hidden z-10">
      <button
        onClick={onZoomIn}
        className="p-2.5 hover:bg-slate-50 text-slate-600 transition-colors border-b border-slate-100"
        title="Zoom In"
      >
        <FiPlus size={16} />
      </button>
      <button
        onClick={onZoomOut}
        className="p-2.5 hover:bg-slate-50 text-slate-600 transition-colors border-b border-slate-100"
        title="Zoom Out"
      >
        <FiMinus size={16} />
      </button>
      <button
        onClick={onResetZoom}
        className="p-2.5 hover:bg-slate-50 text-slate-600 transition-colors"
        title="Fit Page"
      >
        <FiRotateCcw size={14} />
      </button>
    </div>
  );
};

export default ZoomControls;
