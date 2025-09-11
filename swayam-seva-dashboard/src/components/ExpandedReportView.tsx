'use client';

import { Report } from "@/types";
import { X, MapPin, User, Calendar, Tag } from "lucide-react";

// Helper functions for styling tags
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

interface ExpandedReportViewProps {
    report: Report;
    onClose: () => void;
}

export default function ExpandedReportView({ report, onClose }: ExpandedReportViewProps) {
    return (
        <div className="fixed inset-0 bg-white z-50 p-8 overflow-y-auto">
            <button 
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full text-black hover:bg-gray-100"
            >
                <X size={28} />
            </button>

            <div className="max-w-4xl mx-auto">
                <div className="flex items-start gap-4 mb-4">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900">{report.title}</h1>
                        <p className="text-gray-500 mt-1">ID: {report.id}</p>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                        <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getPriorityColor(report.priority)}`}>
                            {report.priority}
                        </span>
                        <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(report.status)}`}>
                            {report.status}
                        </span>
                    </div>
                </div>

                <div className="border-t my-6"></div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <img src={report.imageUrl} alt={report.title} className="w-full rounded-lg shadow-lg" />
                    <div>
                        <h2 className="text-2xl font-semibold mb-4">Details</h2>
                        <p className="text-gray-700 leading-relaxed mb-6">
                            {report.description}
                        </p>
                        <div className="space-y-3 text-gray-600">
                            <div className="flex items-center gap-3"><Tag size={18} /> <strong>Category:</strong> {report.category}</div>
                            <div className="flex items-center gap-3"><User size={18} /> <strong>Reported by:</strong> {report.user.name} (<a href={`mailto:${report.user.contact}`} className="text-blue-500 hover:underline">{report.user.contact}</a>)</div>
                            <div className="flex items-center gap-3"><MapPin size={18} /> <strong>Location:</strong> {report.location.lat}, {report.location.lng}</div>
                            <div className="flex items-center gap-3"><Calendar size={18} /> <strong>Created:</strong> {new Date(report.createdAt).toLocaleDateString()}</div>
                            <div className="flex items-center gap-3"><Calendar size={18} /> <strong>Last Updated:</strong> {new Date(report.updatedAt).toLocaleDateString()}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

