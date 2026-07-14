import React from 'react';
import { FiAlertOctagon } from 'react-icons/fi';
import Button from './Button';

export const ErrorState = ({
  title = 'System error occurred',
  message = 'We failed to retrieve reports from the database. Please try again.',
  onRetry,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 border border-red-100 rounded-xl bg-red-50/20 text-center">
      <div className="p-3 bg-red-50 text-red-600 rounded-full mb-3">
        <FiAlertOctagon size={28} />
      </div>
      <h3 className="text-sm font-bold text-slate-800 mb-1">{title}</h3>
      <p className="text-xs text-slate-500 max-w-sm mb-4">{message}</p>
      {onRetry && (
        <Button size="sm" variant="danger" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </div>
  );
};

export default ErrorState;
