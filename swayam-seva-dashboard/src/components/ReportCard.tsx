import Link from 'next/link';
import { Report } from '@/types';
import { MapPin, User, Mail, Calendar } from 'lucide-react';

// Helper functions for styling tags (already updated)
const getStatusColor = (status: Report['status']) => {
  switch (status) {
    case 'Pending': return 'bg-yellow-100 text-yellow-800';
    case 'In Progress': return 'bg-blue-100 text-blue-800';
    case 'Resolved': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getPriorityColor = (priority: Report['priority']) => {
  switch (priority) {
    case 'Urgent': return 'bg-red-100 text-red-800';
    case 'High': return 'bg-orange-100 text-orange-800';
    case 'Medium': return 'bg-yellow-100 text-yellow-800';
    case 'Low': return 'bg-blue-100 text-blue-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export default function ReportCard({ report }: { report: Report }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
      <img src={report.imageUrl} alt={report.title} className="w-full h-48 object-cover" />
      
      <div className="p-4 flex flex-col flex-grow">
        {/* Category & Priority Tags */}
        <div className="flex justify-between items-center mb-2">
          {/* FIX: Removed dark mode class */}
          <span className="text-sm font-semibold text-gray-800">{report.category}</span>
          <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getPriorityColor(report.priority)}`}>
            {report.priority}
          </span>
        </div>
        
        {/* Title & Description */}
        {/* FIX: Removed dark mode classes */}
        <h3 className="text-lg font-bold text-gray-900 truncate" title={report.title}>{report.title}</h3>
        <p className="text-sm text-gray-600 mt-1 flex-grow clamp-3">
          {report.description}
        </p>
        
        {/* FIX: Removed dark mode class */}
        <div className="border-t my-3"></div>

        {/* User & Location Details */}
        {/* FIX: Removed dark mode class */}
        <div className="space-y-2 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <User size={14} />
            <span>{report.user.name} - <a href={`mailto:${report.user.contact}`} className="text-blue-500 hover:underline">{report.user.contact}</a></span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={14} />
            <span>{report.location.lat}, {report.location.lng}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar size={14} />
            <span>Created: {new Date(report.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        {/* FIX: Removed dark mode class */}
        <div className="border-t my-3"></div>

        {/* Footer: ID, Status */}
        <div className="flex justify-between items-center">
          {/* FIX: Removed dark mode class */}
          <span className="text-xs text-gray-400">ID: {report.id}</span>
          <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getStatusColor(report.status)}`}>
            {report.status}
          </span>
        </div>
      </div>
    </div>
  );
}