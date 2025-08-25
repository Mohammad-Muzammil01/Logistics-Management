import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const DeliveryChart = ({ onTimeDeliveries, lateDeliveries }) => {
  const data = {
    labels: ['On Time', 'Late'],
    datasets: [
      {
        data: [onTimeDeliveries, lateDeliveries],
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)', // Green
          'rgba(239, 68, 68, 0.8)',  // Red
        ],
        borderColor: [
          'rgba(34, 197, 94, 1)',
          'rgba(239, 68, 68, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((context.parsed / total) * 100).toFixed(1);
            return `${context.label}: ${context.parsed} (${percentage}%)`;
          },
        },
      },
    },
  };

  const total = onTimeDeliveries + lateDeliveries;
  const onTimePercentage = total > 0 ? ((onTimeDeliveries / total) * 100).toFixed(1) : 0;

  return (
    <div className="card">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Delivery Performance</h3>
        <p className="text-sm text-gray-600">On-time vs Late Deliveries</p>
      </div>
      
      <div className="h-64">
        <Doughnut data={data} options={options} />
      </div>
      
      <div className="mt-4 text-center">
        <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
          <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
          {onTimePercentage}% On Time
        </div>
      </div>
    </div>
  );
};

export default DeliveryChart;
