import React from 'react';

export const Loader = ({ size = 'md', fullScreen = false }) => {
  const sizeClasses = {
    sm: 'w-5 h-5 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
  };

  const spinner = (
    <div
      className={`${sizeClasses[size]} border-blue-100 border-t-blue-600 rounded-full animate-spin`}
    />
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white/70 backdrop-blur-xs flex items-center justify-center z-50">
        <div className="flex flex-col items-center gap-3">
          {spinner}
          <span className="text-sm font-medium text-slate-600">Loading Auditor...</span>
        </div>
      </div>
    );
  }

  return spinner;
};

export const CardSkeleton = () => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-soft animate-pulse flex flex-col gap-4">
    <div className="h-4 bg-slate-200 rounded w-1/3" />
    <div className="h-8 bg-slate-200 rounded w-2/3" />
    <div className="h-3 bg-slate-100 rounded w-1/2 mt-2" />
  </div>
);

export const ListSkeleton = ({ rows = 4 }) => (
  <div className="flex flex-col gap-3 w-full">
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="flex items-center justify-between p-4 border border-slate-100 rounded-lg animate-pulse">
        <div className="flex flex-col gap-2 w-1/2">
          <div className="h-4 bg-slate-200 rounded w-3/4" />
          <div className="h-3 bg-slate-100 rounded w-1/2" />
        </div>
        <div className="h-6 bg-slate-200 rounded w-20" />
      </div>
    ))}
  </div>
);

export default Loader;
