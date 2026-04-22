// src/app/(dashboard)/departments/page.tsx
'use client';

import { useMemo } from 'react';
import { differenceInHours } from 'date-fns';
import db from '@/data/db.json';
import { Report } from '@/types';
import { Wrench, Trash2, TrafficCone, Lightbulb, Building, Star, Heart, MoreVertical, type LucideIcon } from 'lucide-react';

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
    Rejected: number;
  };
}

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
      }, { Pending: 0, 'In Progress': 0, Resolved: 0, Rejected: 0 } as { Pending: number; 'In Progress': number; Resolved: number; Rejected: number });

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

  // Helper to render stars based on percentage (0-100)
  const renderPerformanceStars = (rate: number) => {
    const activeStars = Math.max(1, Math.round(rate / 20));
    return (
      <div className="flex items-center gap-1 justify-center mt-2 mb-4">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star 
            key={star} 
            size={16} 
            className={star <= activeStars ? 'fill-amber-400 text-amber-400' : 'fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700'} 
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-10 pb-10">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 border-l-4 border-blue-600 pl-4">All Services ({departmentData.length})</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departmentData.map((dept) => (
            <div key={dept.name} className="glass-card glow-hover rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100/10 p-6 flex flex-col items-center relative group overflow-hidden">
              
              {/* LIVE Indicator */}
              <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-red-500/10 border border-red-500/20 px-2 py-1 rounded-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                <span className="text-[9px] font-bold text-red-500 uppercase tracking-widest">Live</span>
              </div>

              {/* Overlays / Icons */}
              <button className="absolute top-4 right-4 text-gray-400 hover:text-blue-400 transition-colors">
                <Heart size={18} />
              </button>
              <button className="absolute bottom-4 right-4 text-gray-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                <MoreVertical size={18} />
              </button>

              {/* Department Crest / Logo */}
              <div className="w-20 h-20 bg-blue-900/20 rounded-full flex items-center justify-center mb-4 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.2)] mt-4">
                <dept.icon className="h-10 w-10 text-blue-400" />
              </div>
              
              <h2 className="text-lg font-bold text-white text-center">{dept.name}</h2>
              
              {/* 5-Star Performance */}
              {renderPerformanceStars(dept.resolutionRate)}

              <div className="w-full border-t border-white/10 my-4"></div>
              
              {/* Live Progress Bar */}
              <div className="w-full mb-5">
                <div className="flex justify-between text-[10px] uppercase font-bold text-gray-400 mb-1">
                  <span>Progress tracking</span>
                  <span className="text-green-400">{dept.resolutionRate}%</span>
                </div>
                <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full transition-all duration-1000 ease-out" 
                    style={{ width: `${dept.resolutionRate}%` }}
                  />
                </div>
              </div>
              
              {/* B2C Style Stats Footer */}
              <div className="w-full grid grid-cols-3 gap-2 text-center text-sm">
                <div className="flex flex-col">
                  <span className="text-slate-400 text-[10px] font-semibold uppercase tracking-wider mb-1">Open</span>
                  <span className="font-bold text-white">{dept.openReports}</span>
                </div>
                <div className="flex flex-col border-x border-white/10">
                  <span className="text-slate-400 text-[10px] font-semibold uppercase tracking-wider mb-1">Resolved</span>
                  <span className="font-bold text-green-400">{dept.resolutionRate}%</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-400 text-[10px] font-semibold uppercase tracking-wider mb-1">Avg Time</span>
                  <span className="font-bold text-blue-400">{dept.avgResolutionTime ?? '-'}h</span>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}