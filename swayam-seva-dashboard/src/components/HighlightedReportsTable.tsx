import { Eye } from 'lucide-react';
import { Report } from '@/types';

// The component now accepts an onViewReport function as a prop
interface HighlightedReportsTableProps {
  reports: Report[];
  onViewReport: (report: Report) => void;
}

// ... (keep the getStatusColor and getPriorityColor helper functions as they are)
// Helper function to get badge colors based on status
const getStatusColor = (status: Report['status']) => {
  switch (status) {
    case 'Pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'In Progress':
      return 'bg-blue-100 text-blue-800';
    case 'Resolved':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

// Helper function to get badge colors based on priority
const getPriorityColor = (priority: Report['priority']) => {
  switch (priority) {
    case 'Urgent':
      return 'bg-red-100 text-red-800';
    case 'High':
      return 'bg-orange-100 text-orange-800';
    case 'Medium':
      return 'bg-yellow-100 text-yellow-800';
    case 'Low':
      return 'bg-blue-100 text-blue-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export default function HighlightedReportsTable({ reports, onViewReport }: HighlightedReportsTableProps) {
  return (
    <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700/50 mt-8 transition-all duration-300">
      <h3 className="text-xl font-bold mb-4 text-gray-800">Recent Reports</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          {/* ... (thead remains the same) ... */}
          <thead>
            <tr className="border-b">
              <th className="p-3 text-gray-800">Issue Number</th>
              <th className="p-3 text-gray-800">Status</th>
              <th className="p-3 text-gray-800">Priority</th>
              <th className="p-3 text-center text-gray-800">Action</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report) => (
              <tr key={report.id} className="border-b dark:border-gray-700/50 hover:bg-gray-50/80 dark:hover:bg-gray-700/30 transition-colors duration-200">
                {/* ... (other table cells remain the same) ... */}
                <td className="p-4 font-medium text-gray-700 dark:text-gray-300">{report.id}</td>
                <td className="p-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(report.status)}`}>{report.status}</span>
                </td>
                <td className="p-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getPriorityColor(report.priority)}`}>{report.priority}</span>
                </td>
                <td className="p-3 text-center">
                  {/* Change Link to a Button, make it smaller, and add onClick */}
                  <button
                    onClick={() => onViewReport(report)}
                    className="flex items-center justify-center mx-auto gap-2 px-4 py-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-100/80 dark:bg-blue-900/40 rounded-full hover:bg-blue-200 dark:hover:bg-blue-800/60 hover:scale-105 active:scale-95 transition-all duration-200 shadow-sm"
                  >
                    <Eye size={14} />
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}