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

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const FuelCostChart = ({ fuelCosts }) => {
  const data = {
    labels: ['Electric', 'Hybrid', 'Biofuel', 'Traditional'],
    datasets: [
      {
        label: 'Cost ($)',
        data: [
          fuelCosts.electric || 0,
          fuelCosts.hybrid || 0,
          fuelCosts.biofuel || 0,
          fuelCosts.traditional || 0,
        ],
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',   // Green
          'rgba(59, 130, 246, 0.8)',   // Blue
          'rgba(168, 85, 247, 0.8)',   // Purple
          'rgba(239, 68, 68, 0.8)',    // Red
        ],
        borderColor: [
          'rgba(34, 197, 94, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(168, 85, 247, 1)',
          'rgba(239, 68, 68, 1)',
        ],
        borderWidth: 2,
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `Cost: $${context.parsed.y.toLocaleString()}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return '$' + value.toLocaleString();
          },
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 12,
          },
        },
      },
    },
  };

  const totalCost = Object.values(fuelCosts).reduce((sum, cost) => sum + (cost || 0), 0);

  return (
    <div className="card">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Fuel Cost Breakdown</h3>
        <p className="text-sm text-gray-600">Cost distribution by fuel type</p>
      </div>
      
      <div className="h-64">
        <Bar data={data} options={options} />
      </div>
      
      <div className="mt-4 text-center">
        <div className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
          <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
          Total: ${totalCost.toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default FuelCostChart;
