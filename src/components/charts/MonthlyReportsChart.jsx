import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export const MonthlyReportsChart = ({ data = {} }) => {
  const chartData = {
    labels: data.labels || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'Passed Audits',
        data: data.audited || [10, 12, 16, 20, 18, 24, 26],
        backgroundColor: '#2563EB',
        borderRadius: 4,
        barThickness: 10,
      },
      {
        label: 'Failed Audits',
        data: data.failed || [2, 2, 2, 2, 2, 1, 2],
        backgroundColor: '#EF4444',
        borderRadius: 4,
        barThickness: 10,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#64748B',
          font: { size: 10, weight: 'bold' },
          boxWidth: 8,
          boxHeight: 8,
          usePointStyle: true,
        },
      },
      tooltip: {
        backgroundColor: '#1E293B',
        padding: 10,
      },
    },
    scales: {
      y: {
        grid: {
          color: '#F1F5F9',
        },
        ticks: {
          color: '#94A3B8',
          font: { size: 10, weight: 'bold' },
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#94A3B8',
          font: { size: 10, weight: 'bold' },
        },
      },
    },
  };

  return (
    <div className="h-64">
      <Bar data={chartData} options={options} />
    </div>
  );
};

export default MonthlyReportsChart;
