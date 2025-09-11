'use client';

import { Suspense, useState } from 'react';
import { useReports } from '@/context/ReportContext';
import ReportCard from '@/components/ReportCard';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Report } from '@/types';
import ExpandedReportView from '@/components/ExpandedReportView';
import LogoutButton from '@/components/LogoutButton'; // Import the LogoutButton component

function ReportsPageClient() {
  const { reports } = useReports();
  const searchParams = useSearchParams();

  const [expandedReport, setExpandedReport] = useState<Report | null>(null);

  const activeStatus = searchParams.get('status') || 'all';

  const filteredReports = reports.filter(report => {
    if (activeStatus === 'all') return true;
    return report.status.toLowerCase().replace(' ', '-') === activeStatus;
  });

  const statusTabs = ['all', 'pending', 'in-progress', 'resolved', 'rejected'];

  if (expandedReport) {
    return <ExpandedReportView report={expandedReport} onClose={() => setExpandedReport(null)} />;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
        {/* Add the LogoutButton component here */}
        <LogoutButton />
      </div>

      <div className="flex space-x-2 border-b mb-6 overflow-x-auto pb-2">
        {statusTabs.map(status => (
          <Link
            key={status}
            href={status === 'all' ? '/reports' : `/reports?status=${status}`}
            className={`capitalize flex-shrink-0 px-4 py-2 text-sm font-medium transition-colors
              ${activeStatus === status 
                ? 'border-b-2 border-blue-600 text-blue-600' 
                : 'text-gray-500 hover:text-gray-800'
              }`}
          >
            {status.replace('-', ' ')}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredReports.map((report) => (
          <ReportCard 
            key={report.id} 
            report={report}
            onCardClick={() => setExpandedReport(report)}
          />
        ))}
      </div>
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

