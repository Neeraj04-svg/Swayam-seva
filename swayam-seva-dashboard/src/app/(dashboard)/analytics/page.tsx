// src/app/(dashboard)/analytics/page.tsx
'use client';

import { useMemo } from 'react';
import { Bar, Line, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
  ArcElement,
  Filler,
} from 'chart.js';
import { differenceInHours, format } from 'date-fns';
import db from '@/data/db.json';
import { Report } from '@/types';
import { FileText, CheckCircle, Clock, Hourglass, type LucideIcon } from 'lucide-react';

// Register all necessary Chart.js components
ChartJS.register(
  CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement, ArcElement, Filler
);

// A reusable card component for summary stats
const SummaryCard = ({ title, value, subtext, icon: Icon }: { title: string; value: string | number; subtext?: string, icon: LucideIcon }) => (
  <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between h-full">
    <div>
      <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
      <p className="text-3xl font-bold mt-2">{value}</p>
      {subtext && <p className="text-gray-400 text-xs mt-1">{subtext}</p>}
    </div>
    <div className="bg-gray-100 p-3 rounded-full">
      <Icon className="h-6 w-6 text-gray-600" />
    </div>
  </div>
);

export default function AnalyticsPage() {
  const { reports } = db as { reports: Report[] };

  const analyticsData = useMemo(() => {
    // === 1. Summary Card Calculations ===
    const totalReports = reports.length;
    const resolvedReports = reports.filter(r => r.status === 'Resolved').length;
    const pendingReports = reports.filter(r => r.status === 'Pending').length;
    const resolutionRate = totalReports > 0 ? ((resolvedReports / totalReports) * 100).toFixed(1) : 0;

    const resolvedTimes = reports
      .filter(r => r.status === 'Resolved' && r.createdAt && r.updatedAt)
      .map(r => differenceInHours(new Date(r.updatedAt), new Date(r.createdAt)));

    const avgResolutionTime = resolvedTimes.length > 0
      ? (resolvedTimes.reduce((a, b) => a + b, 0) / resolvedTimes.length).toFixed(1)
      : 0;

    // === 2. Chart Data Calculations ===
    const timeSeries = reports.reduce((acc, report) => {
        const date = format(new Date(report.createdAt), 'yyyy-MM-dd');
        if (!acc[date]) acc[date] = { created: 0, resolved: 0 };
        acc[date].created += 1;
        if (report.status === 'Resolved') {
            const resolvedDate = format(new Date(report.updatedAt), 'yyyy-MM-dd');
            if (!acc[resolvedDate]) acc[resolvedDate] = { created: 0, resolved: 0 };
            acc[resolvedDate].resolved += 1;
        }
        return acc;
    }, {} as Record<string, { created: number, resolved: number }>);

    const sortedDates = Object.keys(timeSeries).sort();
    let cumulativeCreated = 0;
    let cumulativeResolved = 0;
    const cumulativeFlow = sortedDates.map(date => {
        cumulativeCreated += timeSeries[date].created;
        cumulativeResolved += timeSeries[date].resolved;
        return { date, created: cumulativeCreated, resolved: cumulativeResolved };
    });

    const categoryCounts = reports.reduce((acc, report) => {
      acc[report.category] = (acc[report.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const departmentTimes = reports
      .filter(r => r.status === 'Resolved' && r.department)
      .reduce((acc, report) => {
        const time = differenceInHours(new Date(report.updatedAt), new Date(report.createdAt));
        if (!acc[report.department!]) acc[report.department!] = [];
        acc[report.department!].push(time);
        return acc;
      }, {} as Record<string, number[]>);

    const departmentResponseStats = Object.keys(departmentTimes).reduce((acc, department) => {
      const times = departmentTimes[department];
      const avg = times.reduce((a, b) => a + b, 0) / times.length;
      acc[department] = {
        avg: parseFloat(avg.toFixed(1)),
        best: Math.min(...times),
        worst: Math.max(...times)
      };
      return acc;
    }, {} as Record<string, { avg: number, best: number, worst: number }>);

    return {
      summary: {
        total: totalReports,
        resolved: resolvedReports,
        pending: pendingReports,
        resolutionRate: `Resolution Rate: ${resolutionRate}%`,
        avgResolutionTime: `${avgResolutionTime} hrs`,
      },
      charts: {
        cumulativeFlow: {
            labels: cumulativeFlow.map(d => d.date),
            datasets: [
                { label: 'Total Created', data: cumulativeFlow.map(d => d.created), borderColor: '#36A2EB', fill: false, tension: 0.4 },
                { label: 'Total Resolved', data: cumulativeFlow.map(d => d.resolved), borderColor: '#4BC0C0', fill: false, tension: 0.4 }
            ]
        },
        categoryDistribution: {
            labels: Object.keys(categoryCounts),
            datasets: [{ data: Object.values(categoryCounts), backgroundColor: ['#36A2EB', '#FF6384', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'] }]
        },
        departmentResponse: {
            labels: Object.keys(departmentResponseStats),
            datasets: [
                { label: 'Best Time (hrs)', data: Object.values(departmentResponseStats).map(d => d.best), backgroundColor: '#4BC0C0' },
                { label: 'Average Time (hrs)', data: Object.values(departmentResponseStats).map(d => d.avg), backgroundColor: '#FFCE56' },
                { label: 'Worst Time (hrs)', data: Object.values(departmentResponseStats).map(d => d.worst), backgroundColor: '#FF6384' }
            ]
        }
      }
    };
  }, [reports]);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
      
      {/* Summary Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard title="Total Reports" value={analyticsData.summary.total} icon={FileText} />
        <SummaryCard 
          title="Resolved Reports" 
          value={analyticsData.summary.resolved} 
          subtext={analyticsData.summary.resolutionRate}
          icon={CheckCircle}
        />
        <SummaryCard title="Pending Reports" value={analyticsData.summary.pending} icon={Clock} />
        <SummaryCard title="Avg. Resolution Time" value={analyticsData.summary.avgResolutionTime} icon={Hourglass} />
      </div>

      {/* Top Full-Width Chart */}
      <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="h-80">
              <Line 
                options={{ 
                    responsive: true, 
                    maintainAspectRatio: false, 
                    plugins: { 
                        legend: { position: 'top', align: 'end' },
                        title: { display: true, text: 'Reports vs. Time', font: { size: 18 } }
                    } 
                }} 
                data={analyticsData.charts.cumulativeFlow} 
              />
          </div>
      </div>

      {/* Bottom Two-Column Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 bg-white p-6 rounded-lg shadow-md">
              <div className="h-80">
                  <Bar 
                    options={{ 
                        responsive: true, 
                        maintainAspectRatio: false, 
                        plugins: { 
                            legend: { position: 'top', align: 'end' },
                            title: { display: true, text: 'Department Response Time', font: { size: 18 } }
                        } 
                    }} 
                    data={analyticsData.charts.departmentResponse} 
                  />
              </div>
          </div>
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
              <div className="h-80 flex justify-center">
                  <Pie 
                    options={{ 
                        responsive: true, 
                        maintainAspectRatio: false, 
                        plugins: { 
                            legend: { position: 'right' },
                            title: { display: true, text: 'Reports by Category', font: { size: 18 } }
                        } 
                    }} 
                    data={analyticsData.charts.categoryDistribution} 
                  />
              </div>
          </div>
      </div>
    </div>
  );
}