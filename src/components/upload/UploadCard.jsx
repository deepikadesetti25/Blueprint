import React from 'react';
import { FiCheckSquare, FiAlertCircle } from 'react-icons/fi';
import UploadArea from './UploadArea';

export const UploadCard = ({ onUploadStart, isUploading, progress }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-soft overflow-hidden">
      <div className="px-6 py-5 border-b border-slate-100">
        <h3 className="text-sm font-bold text-slate-800">Compliance Audit Upload</h3>
        <p className="text-xs text-slate-500 mt-1">
          Upload architectural blueprints to run auto-checking compliance against regulations.
        </p>
      </div>

      <div className="p-6 flex flex-col gap-6">
        <UploadArea
          onUploadStart={onUploadStart}
          isUploading={isUploading}
          progress={progress}
        />

        {/* Info panel */}
        <div className="border border-blue-100 bg-blue-50/30 rounded-lg p-4 flex gap-3 text-xs text-blue-700">
          <FiAlertCircle size={16} className="mt-0.5 shrink-0 text-blue-500" />
          <div className="flex flex-col gap-1">
            <span className="font-bold">Guidelines for optimal AI auditing:</span>
            <ul className="list-disc list-inside space-y-1 text-blue-600 pl-1 mt-1">
              <li>Blueprints should be in vector-based high-quality PDF.</li>
              <li>Ensure clear scale markings, annotations, and room labels are visible.</li>
              <li>Single-sheet floor plans analyze faster than multi-sheet mechanical layouts.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadCard;
