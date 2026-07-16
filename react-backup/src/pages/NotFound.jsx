import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import { FiAlertTriangle } from 'react-icons/fi';

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="bg-white max-w-md w-full p-8 rounded-2xl border border-slate-200 shadow-glass flex flex-col items-center gap-4">
        <div className="p-4 bg-rose-50 text-rose-500 rounded-full border border-rose-100">
          <FiAlertTriangle size={32} />
        </div>
        
        <h2 className="text-xl font-black text-slate-800">404 - Page Not Found</h2>
        <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
          The compliance route you are attempting to visit does not exist or has been relocated in the directory.
        </p>

        <Button onClick={() => navigate('/dashboard')} className="mt-2 w-full py-2.5 font-bold">
          Return to Dashboard
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
