// src/app/(dashboard)/departments/page.tsx
'use client';

import { useMemo } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { differenceInHours } from 'date-fns';
import db from '@/data/db.json';
import { Report } from '@/types';
import { Wrench, Trash2, TrafficCone, Lightbulb, Building, type LucideIcon } from 'lucide-react';
import DepartmentLeaderboard from '@/components/DepartmentLeaderboard';

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend);

// Define a type for our processed department data
interface DepartmentStats {
  name: string;
  icon: LucideIcon;
  totalReports: number;
  openReports: number;
  avgResolutionTime: number | null;
  resolutionRate: number;
  statusCounts: {
    Pending: number;
    'In Progress': number;
    Resolved: number;
  };
}

// Chart options for the donut charts
const donutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '70%',
  plugins: {
    legend: {
      position: 'bottom' as const,
      labels: { boxWidth: 12, padding: 20 },
    },
    title: {
      display: true,
      text: 'Current Status',
      position: 'top' as const,
      align: 'center' as const,
      font: { size: 16 },
    },
  },
};

export default function DepartmentsPage() {
  const { reports } = db as { reports: Report[] };

  const departmentData = useMemo(() => {
    // A list of all potential departments from your db.json
    const allDepartmentNames = [
        "Public Works", 
        "Sanitation", 
        "Electrical Services", 
        "Traffic Management", 
        "Other Departments"
    ];

    const departmentInfo: Record<string, { icon: LucideIcon }> = {
      'Public Works': { icon: Wrench },
      'Sanitation': { icon: Trash2 },
      'Electrical Services': { icon: Lightbulb },
      'Traffic Management': { icon: TrafficCone },
      'Other Departments': { icon: Building },
    };

    const stats: DepartmentStats[] = allDepartmentNames.map(name => {
      const deptReports = reports.filter(r => r.department === name);
      
      const totalReports = deptReports.length;
      const resolvedReports = deptReports.filter(r => r.status === 'Resolved');
      const openReports = totalReports - resolvedReports.length;
      
      // FIX: Correctly calculate resolution rate
      const resolutionRate = totalReports > 0 ? parseFloat(((resolvedReports.length / totalReports) * 100).toFixed(1)) : 0;
      
      const resolvedTimes = resolvedReports.map(r => differenceInHours(new Date(r.updatedAt), new Date(r.createdAt)));
      // FIX: Handle cases with no resolved reports
      const avgResolutionTime = resolvedTimes.length > 0 ? parseFloat((resolvedTimes.reduce((a, b) => a + b, 0) / resolvedTimes.length).toFixed(1)) : null;

      const statusCounts = deptReports.reduce((acc, report) => {
        acc[report.status] = (acc[report.status] || 0) + 1;
        return acc;
      }, { Pending: 0, 'In Progress': 0, Resolved: 0 });

      return {
        name,
        icon: departmentInfo[name]?.icon || Building,
        totalReports,
        openReports,
        avgResolutionTime,
        resolutionRate,
        statusCounts,
      };
    });

    return stats;
  }, [reports]);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">Departments Overview</h1>
      
      <DepartmentLeaderboard departments={departmentData} />

      <h2 className="text-2xl font-bold text-gray-800 pt-4 border-t">Individual Stats</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {departmentData.map((dept) => (
          <div key={dept.name} className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center gap-4">
              <div className="bg-gray-100 p-3 rounded-lg">
                <dept.icon className="h-8 w-8 text-gray-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">{dept.name}</h2>
                <p className="text-sm text-gray-500">Performance & Workload</p>
              </div>
            </div>
            
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Side: Stats */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Total Reports</p>
                  <p className="font-semibold text-xl">{dept.totalReports}</p>
                </div>
                <div>
                  <p className="text-gray-500">Open Workload</p>
                  <p className="font-semibold text-xl">{dept.openReports}</p>
                </div>
                <div>
                  <p className="text-gray-500">Resolution Rate</p>
                  <p className="font-semibold text-xl">{dept.resolutionRate}%</p>
                </div>
                <div>
                  <p className="text-gray-500">Avg. Resolution Time</p>
                  <p className="font-semibold text-xl">{dept.avgResolutionTime ?? 'N/A'}{dept.avgResolutionTime ? ' hrs' : ''}</p>
                </div>
              </div>

              {/* Right Side: Donut Chart */}
              <div className="h-48">
                <Doughnut
                  options={donutOptions}
                  data={{
                    labels: ['Pending', 'In Progress', 'Resolved'],
                    datasets: [{
                      data: [dept.statusCounts.Pending, dept.statusCounts['In Progress'], dept.statusCounts.Resolved],
                      backgroundColor: ['#FFCE56', '#36A2EB', '#4BC0C0'],
                      borderColor: '#fff',
                      borderWidth: 4,
                    }],
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}