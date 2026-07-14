import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUploadCloud, FiFileText, FiMessageCircle, FiBarChart2 } from 'react-icons/fi';

export const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      title: 'Upload Blueprint',
      description: 'Submit PDF for code audit',
      icon: <FiUploadCloud size={18} />,
      onClick: () => navigate('/upload'),
      color: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
    },
    {
      title: 'Consult AI Expert',
      description: 'Ask questions about codes',
      icon: <FiMessageCircle size={18} />,
      onClick: () => navigate('/help'), // or trigger chat drawer
      color: 'bg-slate-800 text-white hover:bg-slate-900 focus:ring-slate-500',
    },
    {
      title: 'Compliance Trends',
      description: 'Analyze audit scores history',
      icon: <FiBarChart2 size={18} />,
      onClick: () => navigate('/analytics'),
      color: 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200/50 focus:ring-blue-300',
    },
    {
      title: 'Reports Registry',
      description: 'Browse all generated lists',
      icon: <FiFileText size={18} />,
      onClick: () => navigate('/reports'),
      color: 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 focus:ring-slate-500',
    },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-soft p-5 flex flex-col gap-4">
      <h4 className="text-xs font-bold text-slate-800">Quick Portal Operations</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {actions.map((act, idx) => (
          <button
            key={idx}
            onClick={act.onClick}
            className={`p-4 rounded-xl flex items-start gap-3 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${act.color}`}
          >
            <span className="p-2 bg-white/10 rounded-lg shrink-0 border border-white/5">{act.icon}</span>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold leading-snug">{act.title}</span>
              <span className="text-[10px] opacity-80 mt-0.5 leading-snug">{act.description}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
