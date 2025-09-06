'use client'; // This must be a client component

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface Report {
  category: string;
}

export default function CategoryBarChart({ reports }: { reports: Report[] }) {
  // Process the data to count reports per category
  const dataByCategory = reports.reduce((acc, report) => {
    acc[report.category] = (acc[report.category] || 0) + 1;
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
        text: 'Reports by Category',
      },
    },
  };

  const data = {
    labels: Object.keys(dataByCategory),
    datasets: [
      {
        label: 'Total Reports',
        data: Object.values(dataByCategory),
        backgroundColor: 'rgba(54, 162, 235, 1)',
      },
    ],
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <Bar options={options} data={data} />
    </div>
  );
}