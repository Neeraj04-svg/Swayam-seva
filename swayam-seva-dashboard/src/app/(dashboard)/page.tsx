'use client'; 

import { useState } from 'react';
<<<<<<< HEAD
import { useReports } from '@/context/ReportContext';
import db from '@/data/db.json';
=======
>>>>>>> 0e19ced3ecc18f64d5049aee16a60f754d9e3743
import SummaryCard from '@/components/SummaryCard';
import { File, CheckCircle, Clock, Users, X } from 'lucide-react';
import CategoryBarChart from '@/components/CategoryBarChart';
import StatusDonutChart from '@/components/StatusDonutChart';
import HighlightedReportsTable from '@/components/HighlightedReportsTable';
import { Report } from '@/types';
import LogoutButton from '@/components/LogoutButton';


export default function DashboardPage() {
  const { reports } = useReports();
  const { users } = db; 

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
<<<<<<< HEAD
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Overview</h1>
        <LogoutButton />
      </div>
=======
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Overview</h1>
>>>>>>> 0e19ced3ecc18f64d5049aee16a60f754d9e3743
      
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

      <HighlightedReportsTable
        reports={highlightedReports}
        onViewReport={(report) => setSelectedReport(report)}
      />

<<<<<<< HEAD
      {selectedReport && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex justify-center items-center p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-lg">
            <div className="p-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-900">{selectedReport.title}</h3>
                <button 
                  onClick={() => setSelectedReport(null)} 
                  className="p-1 rounded-full text-gray-600 hover:bg-gray-200"
=======
      {/* Modal JSX */}
      {selectedReport && (
        // FIX: Update the classes on this line
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex justify-center items-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-lg">
            <div className="p-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{selectedReport.title}</h3>
                <button 
                  onClick={() => setSelectedReport(null)} 
                  className="p-1 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
>>>>>>> 0e19ced3ecc18f64d5049aee16a60f754d9e3743
                >
                  <X size={24} />
                </button>
              </div>
              <div className="border-t dark:border-gray-700 my-4"></div>
              <p className="text-gray-600 dark:text-gray-300">{selectedReport.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
