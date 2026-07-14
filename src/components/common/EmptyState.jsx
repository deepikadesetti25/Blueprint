import React from 'react';
import { FiInbox } from 'react-icons/fi';
import Button from './Button';

export const EmptyState = ({
  title = 'No records found',
  description = 'There are no active audits matching your filters.',
  actionLabel,
  onActionClick,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 border border-dashed border-slate-200 rounded-xl bg-slate-50/50 text-center">
      <div className="p-3 bg-white border border-slate-100 rounded-lg text-slate-400 mb-3 shadow-xs">
        <FiInbox size={24} />
      </div>
      <h3 className="text-sm font-bold text-slate-800 mb-1">{title}</h3>
      <p className="text-xs text-slate-500 max-w-sm mb-4">{description}</p>
      {actionLabel && onActionClick && (
        <Button size="sm" onClick={onActionClick}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
