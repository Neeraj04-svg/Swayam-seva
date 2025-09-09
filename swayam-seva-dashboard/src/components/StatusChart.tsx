'use client';

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

interface Report {
  status: string;
}

export default function StatusDonutChart({ reports }: { reports: Report[] }) {
  const dataByStatus = reports.reduce((acc, report) => {
    acc[report.status] = (acc[report.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Reports by Status',
        // Add this font object to increase the title size
        font: {
            size: 20,
        },
      },
    },
  };

  const data = {
    labels: Object.keys(dataByStatus),
    datasets: [
      {
        label: '# of Reports',
        data: Object.values(dataByStatus),
        backgroundColor: [
          'rgba(255, 206, 86, 0.7)', // Pending
          'rgba(54, 162, 235, 0.7)', // In Progress
          'rgba(75, 192, 192, 0.7)',  // Resolved
        ],
        borderColor: [
          'rgba(255, 206, 86, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(75, 192, 192, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <Doughnut data={data} options={options} />
    </div>
  );
}