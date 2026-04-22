// src/components/DepartmentLeaderboard.tsx
'use client';

import { Trophy, Zap, ShieldCheck } from 'lucide-react';

interface LeaderboardData {
  name: string;
  avgResolutionTime: number | null;
  resolutionRate: number;
}

interface DepartmentLeaderboardProps {
  departments: LeaderboardData[];
}

const LeaderboardRow = ({ rank, name, value, unit }: { rank: number; name: string; value: string | number; unit: string }) => {
  const rankColors = ['text-yellow-500', 'text-gray-400', 'text-yellow-700'];
  return (
    <div className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50">
      <div className="flex items-center gap-3">
        <Trophy className={`h-5 w-5 ${rankColors[rank - 1] || 'text-gray-300 dark:text-gray-600'}`} />
        <span className="font-semibold text-gray-700 dark:text-gray-300">{name}</span>
      </div>
      <span className="font-bold text-gray-900 dark:text-white">{value} {unit}</span>
    </div>
  );
};

export default function DepartmentLeaderboard({ departments }: DepartmentLeaderboardProps) {
  const sortedByTime = [...departments]
    .filter(d => d.avgResolutionTime !== null)
    .sort((a, b) => a.avgResolutionTime! - b.avgResolutionTime!);
  
  const sortedByRate = [...departments]
    .sort((a, b) => b.resolutionRate - a.resolutionRate);

  return (
    <div className="bg-white dark:bg-[#111] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 text-center">Performance Leaderboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Zap className="h-5 w-5 text-blue-500" />
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">Fastest Average Resolution</h3>
          </div>
          <div className="space-y-1">
            {sortedByTime.map((dept, index) => (
              <LeaderboardRow key={dept.name} rank={index + 1} name={dept.name} value={dept.avgResolutionTime!} unit="hrs" />
            ))}
          </div>
        </div>
        <div>
           <div className="flex items-center gap-2 mb-3">
            <ShieldCheck className="h-5 w-5 text-green-500" />
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">Highest Resolution Rate</h3>
          </div>
          <div className="space-y-1">
            {sortedByRate.map((dept, index) => (
              <LeaderboardRow key={dept.name} rank={index + 1} name={dept.name} value={dept.resolutionRate} unit="%" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}