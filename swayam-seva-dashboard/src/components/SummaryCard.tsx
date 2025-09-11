import { type LucideIcon } from 'lucide-react';

interface SummaryCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
}

export default function SummaryCard({ title, value, icon: Icon }: SummaryCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
        <p className="text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
      </div>
      <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-full">
        <Icon className="h-6 w-6 text-blue-500 dark:text-blue-400" />
      </div>
    </div>
  );
}
