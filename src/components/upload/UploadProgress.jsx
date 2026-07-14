import React from 'react';
import { FiLoader, FiCheckCircle } from 'react-icons/fi';

export const UploadProgress = ({ progress = 0 }) => {
  const getStageLabel = () => {
    if (progress < 25) return 'Uploading blueprint PDF to server...';
    if (progress < 50) return 'Extracting layout geometry & building vectors...';
    if (progress < 75) return 'Running LangGraph agent compliance search...';
    if (progress < 95) return 'Analyzing building code violations...';
    return 'Finalizing report and compliance score...';
  };

  const getStageStep = () => {
    if (progress < 25) return 1;
    if (progress < 50) return 2;
    if (progress < 75) return 3;
    if (progress < 95) return 4;
    return 5;
  };

  const currentStep = getStageStep();

  const steps = [
    { num: 1, label: 'Upload' },
    { num: 2, label: 'Extract Vectors' },
    { num: 3, label: 'Query RAG' },
    { num: 4, label: 'Audit Rules' },
    { num: 5, label: 'Save Report' },
  ];

  return (
    <div className="bg-slate-50 border border-slate-100 p-6 rounded-xl flex flex-col gap-5 w-full">
      {/* Steps Visualizer */}
      <div className="flex items-center justify-between relative w-full px-2">
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 z-0" />
        <div 
          className="absolute top-1/2 left-0 h-0.5 bg-blue-500 -translate-y-1/2 z-0 transition-all duration-300"
          style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
        />
        
        {steps.map((step) => {
          const isDone = currentStep > step.num;
          const isActive = currentStep === step.num;
          
          return (
            <div key={step.num} className="flex flex-col items-center gap-1.5 relative z-10">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center border font-bold text-xs transition-all ${
                  isDone
                    ? 'bg-emerald-500 border-emerald-500 text-white'
                    : isActive
                    ? 'bg-blue-600 border-blue-600 text-white ring-4 ring-blue-100'
                    : 'bg-white border-slate-200 text-slate-400'
                }`}
              >
                {isDone ? <FiCheckCircle size={14} /> : step.num}
              </div>
              <span className={`text-[9px] font-bold uppercase tracking-wider ${isActive ? 'text-blue-600' : 'text-slate-400'}`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="flex flex-col gap-2 mt-2">
        <div className="flex justify-between items-center text-xs">
          <span className="font-bold text-slate-700 flex items-center gap-1.5">
            <FiLoader className="animate-spin text-blue-500" size={14} />
            {getStageLabel()}
          </span>
          <span className="font-bold text-blue-600">{progress}%</span>
        </div>
        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default UploadProgress;
