import React from 'react';
import { FiTrendingUp, FiCheckCircle, FiFileText } from 'react-icons/fi';

export const AnalyticsCards = ({ trends = {} }) => {
  const cards = [
    {
      title: 'Compliance Momentum',
      value: '+13% MoM',
      sub: 'Increase in average score since Jan',
      icon: <FiTrendingUp size={20} className="text-emerald-500" />,
      bg: 'bg-emerald-50/50',
    },
    {
      title: 'Remediation Velocity',
      value: '72%',
      sub: 'Violations resolved within 7 days',
      icon: <FiCheckCircle size={20} className="text-blue-500" />,
      bg: 'bg-blue-50/50',
    },
    {
      title: 'Vector Coverage',
      value: '184k',
      sub: 'Blueprint geometries indexed',
      icon: <FiFileText size={20} className="text-indigo-500" />,
      bg: 'bg-indigo-50/50',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {cards.map((card, idx) => (
        <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200 shadow-soft flex items-start gap-4">
          <div className={`p-3 rounded-lg ${card.bg} shrink-0`}>
            {card.icon}
          </div>
          <div className="flex-grow text-left min-w-0">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{card.title}</span>
            <h3 className="text-xl font-black text-slate-800 mt-0.5">{card.value}</h3>
            <p className="text-[10px] text-slate-500 mt-1 truncate">{card.sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AnalyticsCards;
