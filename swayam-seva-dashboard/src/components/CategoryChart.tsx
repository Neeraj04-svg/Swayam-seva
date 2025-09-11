'use client';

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
  const dataByCategory = reports.reduce((acc, report) => {
    acc[report.category] = (acc[report.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const barColors = [
    'rgba(255, 99, 132, 0.7)',  // Red
    'rgba(75, 192, 192, 0.7)',  // Teal
    'rgba(255, 206, 86, 0.7)',  // Yellow
    'rgba(153, 102, 255, 0.7)', // Purple
  ];

  const backgroundColors = Object.keys(dataByCategory).map((category, index) => {
    if (category === 'Others') {
      return 'rgba(156, 163, 175, 0.7)'; // Grey color for "Others"
    }
    return barColors[index % barColors.length];
  });

  const options = {
    responsive: true,
    plugins: {
      // 1. Hide the legend to remove the "Total Reports" label
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Reports by Category',
        // 2. Increase the font size of the title
        font: {
          size: 20,
        },
      },
    },
  };

  const data = {
    labels: Object.keys(dataByCategory),
    datasets: [
      {
        label: 'Total Reports', // This is no longer displayed
        data: Object.values(dataByCategory),
        backgroundColor: backgroundColors,
      },
    ],
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <Bar options={options} data={data} />
    </div>
  );
}