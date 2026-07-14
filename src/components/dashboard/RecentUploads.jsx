import React from 'react';
import { FiFile, FiCheck, FiRefreshCw, FiAlertCircle } from 'react-icons/fi';
import { formatDate } from '../../utils/helpers';

export const RecentUploads = ({ reports = [] }) => {
  // Sort reports to show most recent uploads first, capped at 4
  const sortedUploads = [...reports]
    .sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate))
    .slice(0, 4);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed':
        return (
          <div className="p-1 bg-emerald-50 text-emerald-500 rounded-full border border-emerald-100">
            <FiCheck size={12} />
          </div>
        );
      case 'Auditing':
        return (
          <div className="p-1 bg-amber-50 text-amber-500 rounded-full border border-amber-100 animate-spin">
            <FiRefreshCw size={12} />
          </div>
        );
      default:
        return (
          <div className="p-1 bg-red-50 text-red-500 rounded-full border border-red-100">
            <FiAlertCircle size={12} />
          </div>
        );
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-soft p-5 flex flex-col gap-4">
      <h4 className="text-xs font-bold text-slate-800">Recent File Uploads</h4>
      <div className="flex flex-col gap-3">
        {sortedUploads.length === 0 ? (
          <span className="text-xs text-slate-400 text-center py-6">
            No files uploaded yet.
          </span>
        ) : (
          sortedUploads.map((upload) => (
            <div key={upload.id} className="flex items-center justify-between border border-slate-100 p-3 rounded-lg hover:bg-slate-50/40 transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <span className="p-2 bg-blue-50 text-blue-500 border border-blue-150 rounded-lg">
                  <FiFile size={16} />
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-bold text-slate-800 truncate" title={upload.name}>
                    {upload.name}
                  </span>
                  <span className="text-[10px] text-slate-400 mt-0.5">
                    {upload.fileSize} • {formatDate(upload.uploadDate)}
                  </span>
                </div>
              </div>
              <div className="shrink-0">{getStatusIcon(upload.status)}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentUploads;
