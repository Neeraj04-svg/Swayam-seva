'use client'; // 1. Convert to a client component

import { useState } from 'react'; // 2. Import useState
import SummaryCard from '@/components/SummaryCard';
import { File, CheckCircle, Clock, Users, X } from 'lucide-react';
import db from '@/data/db.json';
import CategoryBarChart from '@/components/CategoryChart';
import StatusDonutChart from '@/components/StatusChart';
import HighlightedReportsTable from '@/components/HighlightedReportsTable';
import { Report } from '@/types';

export default function DashboardPage() {
  const { reports, users } = db as {
    reports: Report[];
    users: Array<any>;
  };

  // 3. State to manage the selected report for the modal
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  const totalReports = reports.length;
  const resolvedReports = reports.filter(r => r.status === 'Resolved').length;
  const pendingReports = reports.filter(r => r.status === 'Pending').length;
  const activeUsers = users.length;

  const highlightedReports = reports.filter(
    (report) => report.status !== 'Resolved'
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Overview
        </h1>

      {/* ... (Summary Cards and Charts sections remain the same) ... */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <SummaryCard title="All Reports" value={totalReports} icon={File} />
        <SummaryCard title="Resolved Reports" value={resolvedReports} icon={CheckCircle} />
        <SummaryCard title="Pending Reports" value={pendingReports} icon={Clock} />
        <SummaryCard title="Active Users" value={activeUsers} icon={Users} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CategoryBarChart reports={reports} />
        <StatusDonutChart reports={reports} />
      </div>

      {/* 4. Pass the handler function to the table component */}
      <HighlightedReportsTable
        reports={highlightedReports}
        onViewReport={(report) => setSelectedReport(report)}
      />

      {/* 5. Add the Modal JSX */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-lg">
            <div className="p-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold">{selectedReport.title}</h3>
                <button onClick={() => setSelectedReport(null)} className="p-1 rounded-full hover:bg-gray-200">
                  <X size={24} />
                </button>
              </div>
              <div className="border-t my-4"></div>
              <p className="text-gray-600">{selectedReport.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}