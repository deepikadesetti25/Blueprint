import React from 'react';
import { FiZoomIn, FiZoomOut, FiMaximize2, FiEye, FiEyeOff, FiDownload, FiPrinter } from 'react-icons/fi';

export const PDFToolbar = ({
  zoom,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  showHighlights,
  onToggleHighlights,
  fileName = 'Blueprint.pdf',
}) => {
  return (
    <div className="bg-slate-800 text-white px-4 py-2.5 flex items-center justify-between border-b border-slate-700 text-xs select-none">
      {/* File Name */}
      <span className="font-bold truncate max-w-[180px] md:max-w-[300px]">
        {fileName}
      </span>

      {/* Center Controls */}
      <div className="flex items-center gap-1">
        <button
          onClick={onZoomOut}
          className="p-1.5 hover:bg-slate-700 rounded-md transition-colors"
          title="Zoom Out"
        >
          <FiZoomOut size={15} />
        </button>
        <span className="w-12 text-center font-bold">{Math.round(zoom * 100)}%</span>
        <button
          onClick={onZoomIn}
          className="p-1.5 hover:bg-slate-700 rounded-md transition-colors"
          title="Zoom In"
        >
          <FiZoomIn size={15} />
        </button>
        <button
          onClick={onResetZoom}
          className="p-1.5 hover:bg-slate-700 rounded-md transition-colors ml-1"
          title="Reset Zoom"
        >
          <FiMaximize2 size={14} />
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleHighlights}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors ${
            showHighlights ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-650'
          }`}
          title="Toggle Violations Highlights Overlay"
        >
          {showHighlights ? <FiEye size={14} /> : <FiEyeOff size={14} />}
          <span className="hidden sm:inline font-bold">Highlights</span>
        </button>
        
        <div className="w-px h-4 bg-slate-700" />
        
        <button
          onClick={() => window.print()}
          className="p-1.5 hover:bg-slate-700 rounded-md transition-colors"
          title="Print Blueprint"
        >
          <FiPrinter size={15} />
        </button>
      </div>
    </div>
  );
};

export default PDFToolbar;
