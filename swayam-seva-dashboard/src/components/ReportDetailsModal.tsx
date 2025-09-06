'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

// Define the full Report type
interface Report {
    id: string;
    title: string;
    description: string;
    status: string;
    priority: string;
    category: string;
    imageUrl: string;
    createdAt: string;
    user: { name: string };
}

export default function ReportDetailsModal({ reports }: { reports: Report[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  const reportId = searchParams.get('view');

  useEffect(() => {
    if (reportId) {
      const report = reports.find((r) => r.id === reportId) || null;
      setSelectedReport(report);
    } else {
      setSelectedReport(null);
    }
  }, [reportId, reports]);

  const handleClose = () => {
    router.push('/reports'); // Clear the search param by navigating
  };

  if (!selectedReport) {
    return null; // Don't render anything if no report is selected
  }

  return (
    // Backdrop
    <div 
      onClick={handleClose} 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4"
    >
      {/* Modal Content */}
      <div 
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
        className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="p-6">
          <div className="flex justify-between items-start">
            <h2 className="text-2xl font-bold">{selectedReport.title}</h2>
            <button onClick={handleClose} className="p-1 rounded-full hover:bg-gray-200">
              <X size={24} />
            </button>
          </div>
          <p className="text-sm text-gray-500">ID: {selectedReport.id}</p>
          <div className="border-t my-4"></div>
          <img src={selectedReport.imageUrl} alt={selectedReport.title} className="w-full h-64 object-cover rounded-md mb-4" />
          <p>{selectedReport.description}</p>
        </div>
      </div>
    </div>
  );
}