import React from 'react';
import { FiDatabase, FiCpu, FiCheckCircle } from 'react-icons/fi';

export const Topbar = () => {
  return (
    <div className="bg-blue-50/50 border-b border-blue-100 px-6 py-2 flex items-center justify-between flex-wrap gap-2 text-[11px] font-semibold text-blue-700">
      <div className="flex items-center gap-1.5">
        <FiCpu size={14} className="text-blue-500 animate-pulse" />
        <span>AI Engine: <strong className="text-blue-900 font-bold">RAG Auditor v2.4 (LangGraph Active)</strong></span>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          <FiDatabase size={13} className="text-blue-400" />
          <span>Database: <strong className="text-blue-900 font-bold">IBC 2026, ADA 2010, NFPA 101</strong></span>
        </div>
        <div className="flex items-center gap-1">
          <FiCheckCircle size={13} className="text-emerald-500" />
          <span className="text-emerald-700 font-bold">Systems Operational</span>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
