import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export const StatusPieChart = ({ high = 4, medium = 6, low = 8 }) => {
  const chartData = {
    labels: ['High Severity', 'Medium Severity', 'Low Severity'],
    datasets: [
      {
        data: [high, medium, low],
        backgroundColor: ['#EF4444', '#F59E0B', '#2563EB'],
        borderColor: '#FFFFFF',
        borderWidth: 2,
        hoverOffset: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#64748B',
          font: { size: 10, weight: 'bold' },
          boxWidth: 8,
          boxHeight: 8,
          usePointStyle: true,
          padding: 15,
        },
      },
      tooltip: {
        backgroundColor: '#1E293B',
        padding: 10,
        titleFont: { size: 11, weight: 'bold' },
        bodyFont: { size: 12 },
      },
    },
  };

  return (
    <div className="h-64 relative flex items-center justify-center">
      <Doughnut data={chartData} options={options} />
      <div className="absolute flex flex-col items-center">
        <span className="text-2xl font-bold text-slate-800">{high + medium + low}</span>
        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Total Active</span>
      </div>
    </div>
  );
};

export default StatusPieChart;
