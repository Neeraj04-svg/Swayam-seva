'use client';

import { useState } from 'react';
import { Report } from '@/types';
import { MapPin, User, Mail, Calendar, MoreVertical, Map } from 'lucide-react';
import Link from 'next/link';

// Helper functions for styling tags (remain the same)
const getStatusColor = (status: Report['status']) => {
  switch (status) {
    case 'Pending': return 'bg-yellow-100 text-yellow-800';
    case 'In Progress': return 'bg-blue-100 text-blue-800';
    case 'Resolved': return 'bg-green-100 text-green-800';
    case 'Rejected': return 'bg-red-100 text-red-800';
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

interface ReportCardProps {
  report: Report;
  onCardClick: () => void;
}

export default function ReportCard({ report, onCardClick }: ReportCardProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // stopPropagation prevents other click events from firing when a button is clicked
  const stopPropagation = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div className="bg-white rounded-lg shadow-md flex flex-col border border-black overflow-hidden">
        {/* Main clickable area of the card */}
        <button onClick={onCardClick} className="text-left w-full h-full flex flex-col flex-grow hover:bg-gray-50 transition-colors">
            <img src={report.imageUrl} alt={report.title} className="w-full h-48 object-cover" />
            <div className="p-4 flex flex-col flex-grow">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold text-blue-600">{report.category}</span>
                    <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getPriorityColor(report.priority)}`}>
                            {report.priority}
                        </span>
                        <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getStatusColor(report.status)}`}>
                            {report.status}
                        </span>
                    </div>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 truncate" title={report.title}>{report.title}</h3>
                <p className="text-sm text-gray-600 mt-1 flex-grow clamp-3">{report.description}</p>
                <div className="border-t my-3"></div>
                <div className="space-y-2 text-sm text-gray-500">
                    <div className="flex items-center gap-2"><User size={14} /><span>{report.user.name}</span></div>
                    <div className="flex items-center gap-2"><MapPin size={14} /><span>{report.location.lat}, {report.location.lng}</span></div>
                    <div className="flex items-center gap-2"><Calendar size={14} /><span>Created: {new Date(report.createdAt).toLocaleDateString()}</span></div>
                </div>

                <div className="border-t my-3"></div>

                <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-400">ID: {report.id}</span>
                    <div className="relative" onClick={stopPropagation}>
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="p-2 rounded-full hover:bg-gray-100"
                        >
                            <MoreVertical size={16} className="text-black" />
                        </button>
                        {isMenuOpen && (
                        <div className="absolute right-0 bottom-full mb-2 w-48 bg-white border rounded-md shadow-lg z-10">
                            <Link href={`/map?view=${report.id}`} className="flex items-center gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                <Map size={14} /> View on Map
                            </Link>
                            {/* The "Delete Report" button has been removed */}
                        </div>
                        )}
                    </div>
                </div>
            </div>
        </button>

        {/* Action Buttons Container */}
        <div className="p-2 border-t bg-gray-50" onClick={stopPropagation}>
            <div className="grid grid-cols-3 gap-2">
                <button onClick={() => alert(`Acknowledged report: ${report.id}`)} className="bg-sky-500 text-white text-sm font-semibold py-2 hover:bg-sky-600 transition-colors">Acknowledge</button>
                <button onClick={() => alert(`Assigned report: ${report.id}`)} className="bg-sky-500 text-white text-sm font-semibold py-2 hover:bg-sky-600 transition-colors">Assign</button>
                <button onClick={() => alert(`Rejected report: ${report.id}`)} className="bg-red-400 text-white text-sm font-semibold py-2 hover:bg-red-500 transition-colors">Reject</button>
            </div>
        </div>
    </div>
  );
}

