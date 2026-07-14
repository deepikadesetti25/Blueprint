import React, { useState } from 'react';
import PDFToolbar from './PDFToolbar';
import ZoomControls from './ZoomControls';
import HighlightPanel from './HighlightPanel';

export const PDFViewer = ({
  report = {},
  selectedViolation,
  onSelectViolation,
}) => {
  const [zoom, setZoom] = useState(1);
  const [showHighlights, setShowHighlights] = useState(true);

  const handleZoomIn = () => setZoom((z) => Math.min(z + 0.15, 2));
  const handleZoomOut = () => setZoom((z) => Math.max(z - 0.15, 0.6));
  const handleResetZoom = () => setZoom(1);

  // SVG representation of a blueprint floor plan.
  // It gives the application a highly premium, interactive visual component.
  const renderBlueprintSVG = () => {
    return (
      <svg
        width="900"
        height="550"
        viewBox="0 0 900 550"
        className="bg-slate-50 border border-slate-200 shadow-inner select-none transition-transform"
        style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}
      >
        {/* Grid lines */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E2E8F0" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Blueprint outer structure walls */}
        <rect x="50" y="50" width="800" height="450" fill="none" stroke="#475569" strokeWidth="4" />
        
        {/* Interior partitions */}
        {/* Hallways */}
        <line x1="50" y1="200" x2="650" y2="200" stroke="#475569" strokeWidth="3" />
        <line x1="200" y1="200" x2="200" y2="500" stroke="#475569" strokeWidth="3" />
        <line x1="650" y1="50" x2="650" y2="350" stroke="#475569" strokeWidth="3" />

        {/* Egress corridor */}
        <line x1="650" y1="260" x2="850" y2="260" stroke="#2563EB" strokeWidth="2" strokeDasharray="4 4" />
        <text x="700" y="245" fill="#2563EB" className="text-[10px] font-bold uppercase tracking-wider">Egress Exit Corridor A</text>

        {/* Rooms / Restrooms layout */}
        <rect x="50" y="50" width="150" height="150" fill="none" stroke="#475569" strokeWidth="2" />
        <text x="65" y="80" className="text-xs font-bold fill-slate-500">Conference Room 2A</text>

        <rect x="200" y="50" width="150" height="150" fill="none" stroke="#475569" strokeWidth="2" />
        <text x="215" y="80" className="text-xs font-bold fill-slate-500">Office Suite 2B</text>

        <rect x="350" y="50" width="150" height="150" fill="none" stroke="#475569" strokeWidth="2" />
        <text x="365" y="80" className="text-xs font-bold fill-slate-500">Office Suite 2C</text>

        <rect x="500" y="50" width="150" height="150" fill="none" stroke="#475569" strokeWidth="2" />
        <text x="515" y="80" className="text-xs font-bold fill-slate-500">Executive Suites</text>

        {/* Restroom */}
        <rect x="50" y="200" width="150" height="150" fill="none" stroke="#475569" strokeWidth="2" />
        <text x="65" y="230" className="text-xs font-bold fill-slate-500">Restroom D-204</text>
        {/* Toilet symbol */}
        <circle cx="80" cy="300" r="10" fill="none" stroke="#94A3B8" strokeWidth="2" />
        <rect x="65" y="285" width="10" height="30" fill="none" stroke="#94A3B8" strokeWidth="2" />

        {/* Stairwell B */}
        <rect x="300" y="200" width="120" height="200" fill="none" stroke="#475569" strokeWidth="2.5" />
        {/* Stair steps */}
        <line x1="300" y1="220" x2="420" y2="220" stroke="#64748B" strokeWidth="1.5" />
        <line x1="300" y1="240" x2="420" y2="240" stroke="#64748B" strokeWidth="1.5" />
        <line x1="300" y1="260" x2="420" y2="260" stroke="#64748B" strokeWidth="1.5" />
        <line x1="300" y1="280" x2="420" y2="280" stroke="#64748B" strokeWidth="1.5" />
        <line x1="300" y1="300" x2="420" y2="300" stroke="#64748B" strokeWidth="1.5" />
        <line x1="300" y1="320" x2="420" y2="320" stroke="#64748B" strokeWidth="1.5" />
        <line x1="300" y1="340" x2="420" y2="340" stroke="#64748B" strokeWidth="1.5" />
        <text x="320" y="380" className="text-xs font-bold fill-slate-500">Stairway B</text>

        {/* Elevator Shaft Core */}
        <rect x="420" y="200" width="100" height="120" fill="none" stroke="#475569" strokeWidth="2.5" />
        {/* X inside elevator shaft */}
        <line x1="420" y1="200" x2="520" y2="320" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="520" y1="200" x2="420" y2="320" stroke="#94A3B8" strokeWidth="1.5" />
        <text x="430" y="265" className="text-xs font-bold fill-slate-500">Elevator Core</text>

        {/* Egress corridor wall */}
        <line x1="500" y1="350" x2="850" y2="350" stroke="#475569" strokeWidth="3" />
        <text x="680" y="390" className="text-xs font-bold fill-slate-500">Mezzanine Balcony</text>

        {/* Overlay Violation Circles */}
        {showHighlights &&
          report.violations &&
          report.violations.map((v) => {
            const isSelected = selectedViolation?.id === v.id;
            const markerColor =
              v.severity === 'High' ? '#EF4444' : v.severity === 'Medium' ? '#F59E0B' : '#2563EB';

            return (
              <g
                key={v.id}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectViolation(v);
                }}
                className="cursor-pointer group"
              >
                {/* Ripple ring animation on selected marker */}
                {isSelected && (
                  <circle
                    cx={v.coordinates.x}
                    cy={v.coordinates.y}
                    r={v.coordinates.r + 10}
                    fill="none"
                    stroke={markerColor}
                    strokeWidth="1.5"
                    className="animate-ping"
                    style={{ transformOrigin: `${v.coordinates.x}px ${v.coordinates.y}px` }}
                  />
                )}
                
                {/* Highlight circle */}
                <circle
                  cx={v.coordinates.x}
                  cy={v.coordinates.y}
                  r={v.coordinates.r}
                  fill={`${markerColor}22`}
                  stroke={markerColor}
                  strokeWidth={isSelected ? 3.5 : 2}
                  className="transition-all duration-150 hover:stroke-[3.5]"
                />

                {/* Center dot/exclamation */}
                <circle cx={v.coordinates.x} cy={v.coordinates.y} r="5" fill={markerColor} />
                
                {/* Hover label */}
                <rect
                  x={v.coordinates.x - 60}
                  y={v.coordinates.y - v.coordinates.r - 28}
                  width="120"
                  height="22"
                  rx="4"
                  fill="#1E293B"
                  className="opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                />
                <text
                  x={v.coordinates.x}
                  y={v.coordinates.y - v.coordinates.r - 13}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  className="text-[9px] font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                >
                  {v.codeSection}
                </text>
              </g>
            );
          })}
      </svg>
    );
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-100 min-h-0 overflow-hidden relative">
      <PDFToolbar
        zoom={zoom}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onResetZoom={handleResetZoom}
        showHighlights={showHighlights}
        onToggleHighlights={() => setShowHighlights(!showHighlights)}
        fileName={report.name}
      />

      <div className="flex-1 overflow-auto relative p-6 bg-slate-100">
        <div className="relative inline-block">
          {renderBlueprintSVG()}
        </div>
        <ZoomControls
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onResetZoom={handleResetZoom}
        />
      </div>

      <HighlightPanel
        violations={report.violations}
        selectedViolation={selectedViolation}
        onSelectViolation={onSelectViolation}
      />
    </div>
  );
};

export default PDFViewer;
