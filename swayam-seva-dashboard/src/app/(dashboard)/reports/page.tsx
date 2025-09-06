'use client';

import { Suspense } from 'react';
import db from '@/data/db.json';
import ReportCard from '@/components/ReportCard';
import ReportDetailsModal from '@/components/ReportDetailsModal';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Report } from '@/types'; // Import the central Report type

function ReportsPageClient() {
  const { reports } = db as { reports: Report[] };
  const searchParams = useSearchParams();

  const activeStatus = searchParams.get('status') || 'all';

  const filteredReports = reports.filter(report => {
    if (activeStatus === 'all') return true;
    return report.status.toLowerCase().replace(' ', '-') === activeStatus;
  });

  const statusTabs = ['all', 'pending', 'in-progress', 'resolved'];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 ">Reports</h1>
      </div>

      <div className="flex space-x-2 border-b dark:border-gray-800 mb-6">
        {statusTabs.map(status => (
          <Link
            key={status}
            href={status === 'all' ? '/reports' : `/reports?status=${status}`}
            className={`capitalize px-4 py-2 text-sm font-medium transition-colors
              ${activeStatus === status 
                ? 'border-b-2 border-blue-600 text-blue-600 dark:text-blue-400' 
                : 'text-gray-800 dark:text-gray-800 hover:text-gray-800 dark:hover:text-gray-800'
              }`}
          >
            {status.replace('-', ' ')}
          </Link>
        ))}
      </div>

      {/* This grid layout will have 3 columns on large screens */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredReports.map((report) => (
          <ReportCard key={report.id} report={report} />
        ))}
      </div>
      
      {/* The modal is no longer needed on this page, but you can keep it for quick views if you like */}
      {/* <ReportDetailsModal reports={reports} /> */}
    </div>
  );
}

export default function ReportsPage() {
    return (
        <Suspense fallback={<div className="text-center p-8">Loading reports...</div>}>
            <ReportsPageClient />
        </Suspense>
    );
}