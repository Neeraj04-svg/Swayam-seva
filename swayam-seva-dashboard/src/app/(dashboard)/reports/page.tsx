'use client';

import { Suspense, useState, useEffect } from 'react';
import { useReports } from '@/context/ReportContext';
import ReportCard from '@/components/ReportCard';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Report } from '@/types';
import ExpandedReportView from '@/components/ExpandedReportView';
import ReportActionModals, { ModalType } from '@/components/ReportActionModals';
import EmailNotificationToast, { EmailParams } from '@/components/EmailNotificationToast';
import { Filter, X, Check, Search, Bell } from 'lucide-react';

function ReportsPageClient() {
  const { reports, acknowledgeReport, assignReport, rejectReport } = useReports();
  const searchParams = useSearchParams();

  const [expandedReport, setExpandedReport] = useState<Report | null>(null);
  
  // Modal State
  const [modalType, setModalType] = useState<ModalType>(null);
  const [actionReport, setActionReport] = useState<Report | null>(null);
  
  // Toast State
  const [emailToastState, setEmailToastState] = useState<EmailParams | null>(null);

  // Filter Panel State
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState('Newest');
  const [selectedServiceType, setSelectedServiceType] = useState('All');

  const activeStatus = searchParams.get('status') || 'all';

  const filteredReports = reports.filter(report => {
    if (activeStatus === 'all') return true;
    return report.status.toLowerCase().replace(' ', '-') === activeStatus;
  });

  const statusTabs = ['all', 'pending', 'in-progress', 'resolved', 'rejected'];

  // Prevent background scrolling when filter is open
  useEffect(() => {
    if (isFilterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isFilterOpen]);

  if (expandedReport) {
    return <ExpandedReportView report={expandedReport} onClose={() => setExpandedReport(null)} />;
  }

  const handleOpenActionModal = (report: Report, type: ModalType) => {
    setActionReport(report);
    setModalType(type);
  };

  const handleCloseModal = () => {
    setModalType(null);
    setActionReport(null);
  };

  const handleConfirmReject = (reportId: string, reason: string) => {
    if (actionReport) {
      rejectReport(reportId, reason);
      setEmailToastState({
        type: 'reject',
        reportId: reportId,
        citizenName: actionReport.user.name,
        issueTitle: actionReport.title,
        reasonOrDept: reason
      });
    }
    handleCloseModal();
  };

  const handleConfirmAcknowledge = (reportId: string, department?: string) => {
    if (actionReport) {
      if (department) {
        assignReport(reportId, department);
      } else {
        acknowledgeReport(reportId);
      }
      
      // Simulate Email logic described:
      // "once the report is acknowledged and assigned to a department like Public Works"
      // If there is no specific department chosen, we default to "Appropriate Department" to match the email format cleanly.
      const assignedDept = department || 'Appropriate Department';
      
      setEmailToastState({
        type: 'acknowledge',
        reportId: actionReport.id,
        citizenName: actionReport.user.name,
        issueTitle: actionReport.title,
        reasonOrDept: assignedDept
      });
    }
    handleCloseModal();
  };

  return (
    <div className="relative min-h-[calc(100vh-100px)]">
      {/* Top Action Bar */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Reports</h1>
        <button 
          onClick={() => setIsFilterOpen(true)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full shadow-md hover:bg-blue-700 hover:shadow-lg transition-all active:scale-95"
        >
          <Filter size={18} />
          <span className="font-semibold text-sm">Filter</span>
        </button>
      </div>

      <div className="flex space-x-2 border-b border-gray-200 dark:border-gray-800 mb-6 overflow-x-auto pb-2 scrollbar-none">
        {statusTabs.map(status => (
          <Link
            key={status}
            href={status === 'all' ? '/reports' : `/reports?status=${status}`}
            className={`capitalize flex-shrink-0 px-4 py-2 text-sm font-bold transition-all
              ${activeStatus === status 
                ? 'border-b-2 border-blue-600 text-blue-600 dark:text-blue-400 opacity-100' 
                : 'text-gray-500 hover:text-gray-900 dark:hover:text-white opacity-70 hover:opacity-100'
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
            onAcknowledge={() => handleOpenActionModal(report, 'acknowledge')}
            onAssign={() => handleOpenActionModal(report, 'acknowledge')} // Assign uses the Acknowledge modal
            onReject={() => handleOpenActionModal(report, 'reject')}
          />
        ))}
      </div>

      <ReportActionModals 
        report={actionReport}
        modalType={modalType}
        onClose={handleCloseModal}
        onConfirmReject={handleConfirmReject}
        onConfirmAcknowledge={handleConfirmAcknowledge}
      />

      <EmailNotificationToast 
        emailParams={emailToastState} 
        onClose={() => setEmailToastState(null)} 
      />

      {/* Modern B2C Filter Slide-out Dialog (UMANG Style) */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity" onClick={() => setIsFilterOpen(false)} />
          <div className="w-full max-w-md bg-white dark:bg-[#0a0a0a] h-full shadow-2xl relative flex flex-col animate-in slide-in-from-right duration-300">
            {/* Filter Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800 bg-blue-600 text-white">
              <button onClick={() => setIsFilterOpen(false)} className="p-2 hover:bg-blue-700 rounded-full transition-colors">
                <X size={20} />
              </button>
              <h2 className="text-lg font-bold">Filter</h2>
              <button className="text-sm font-semibold text-blue-100 hover:text-white uppercase tracking-wider">Reset</button>
            </div>

            {/* Filter Content body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              
              {/* SORT BY */}
              <div>
                <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-4">Sort By</h3>
                <div className="grid grid-cols-3 gap-3">
                  {['Alphabetic', 'Most Popular', 'Newest'].map((sort) => (
                    <button 
                      key={sort}
                      onClick={() => setSelectedSort(sort)}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                        selectedSort === sort 
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400' 
                        : 'border-gray-100 dark:border-gray-800 hover:border-gray-300 text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      {selectedSort === sort && <Check size={16} className="mb-1" />}
                      <span className="text-xs font-semibold text-center">{sort}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* SERVICE TYPE */}
              <div>
                <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-4">Service Type</h3>
                <div className="grid grid-cols-3 gap-3">
                  {['All', 'Central Govt.', 'Regional'].map((type) => (
                    <button 
                      key={type}
                      onClick={() => setSelectedServiceType(type)}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                        selectedServiceType === type 
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400' 
                        : 'border-gray-100 dark:border-gray-800 hover:border-gray-300 text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      {selectedServiceType === type && <Check size={16} className="mb-1" />}
                      <span className="text-xs font-semibold text-center">{type}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* CATEGORIES */}
              <div>
                <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-4 border-b border-gray-100 dark:border-gray-800 pb-2">Categories</h3>
                <div className="space-y-4 pt-2">
                  {['Infrastructure', 'Sanitation', 'Traffic & Transport', 'Health & Safety', 'Public Services'].map((category) => (
                    <label key={category} className="flex items-center justify-between cursor-pointer group">
                      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 group-hover:text-blue-600 transition-colors">{category}</span>
                      <div className="relative flex items-center justify-center w-5 h-5 border-2 border-gray-300 dark:border-gray-600 rounded">
                        <input type="checkbox" className="opacity-0 absolute inset-0 cursor-pointer" />
                        <Check size={14} className="text-transparent" />
                      </div>
                    </label>
                  ))}
                </div>
              </div>

            </div>

            {/* Filter Footer */}
            <div className="p-5 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-[#0a0a0a]">
              <button 
                onClick={() => setIsFilterOpen(false)}
                className="w-full py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl shadow-md transition-colors"
              >
                APPLY
              </button>
            </div>
          </div>
        </div>
      )}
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
