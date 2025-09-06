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
    <div className="bg-white p-6 rounded-lg shadow-md mt-8">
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
              <tr key={report.id} className="border-b hover:bg-gray-50">
                {/* ... (other table cells remain the same) ... */}
                <td className="p-3 font-medium text-gray-700">{report.id}</td>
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
                    className="flex items-center justify-center mx-auto gap-1 px-3 py-1 text-xs text-blue-600 bg-blue-100 rounded-lg hover:bg-blue-200"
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