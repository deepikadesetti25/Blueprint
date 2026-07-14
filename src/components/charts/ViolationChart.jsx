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

export const ViolationChart = ({ data = {} }) => {
  const chartData = {
    labels: data.labels || [
      'Egress Clearance',
      'ADA Access',
      'Stairs & Railings',
      'HVAC Ventilation',
      'Electrical Load',
    ],
    datasets: [
      {
        label: 'Active Violations',
        data: data.counts || [15, 12, 8, 5, 3],
        backgroundColor: [
          '#EF4444', // Red for Egress
          '#2563EB', // Primary Blue for ADA
          '#F59E0B', // Amber for Stairs
          '#10B981', // Emerald for HVAC
          '#6366F1', // Indigo for Electrical
        ],
        borderRadius: 6,
        barThickness: 16,
      },
    ],
  };

  const options = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#1E293B',
        padding: 10,
        titleFont: { size: 11, weight: 'bold' },
        bodyFont: { size: 12 },
      },
    },
    scales: {
      x: {
        grid: {
          color: '#F1F5F9',
        },
        ticks: {
          color: '#94A3B8',
          font: { size: 10, weight: 'bold' },
          stepSize: 2,
        },
      },
      y: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#475569',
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

export default ViolationChart;
