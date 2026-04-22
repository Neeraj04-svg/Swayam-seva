'use client';

import { useState } from 'react';
import { X, AlertTriangle, CheckCircle } from 'lucide-react';
import { Report } from '@/types';

export type ModalType = 'reject' | 'acknowledge' | null;

interface ReportActionModalsProps {
  report: Report | null;
  modalType: ModalType;
  onClose: () => void;
  onConfirmReject: (reportId: string, reason: string) => void;
  onConfirmAcknowledge: (reportId: string, department?: string) => void;
}

const REJECT_REASONS = [
  'Duplicate',
  'Out of Jurisdiction',
  'Invalid Information',
  'Issue Already Resolved',
  'Other'
];

const DEPARTMENTS = [
  'Public Works Department',
  'Sanitation Department',
  'Water & Sewage Board',
  'Traffic & Transport',
  'Parks & Recreation'
];

export default function ReportActionModals({ 
  report, 
  modalType, 
  onClose, 
  onConfirmReject, 
  onConfirmAcknowledge 
}: ReportActionModalsProps) {

  const [rejectReason, setRejectReason] = useState<string>('');
  const [customReason, setCustomReason] = useState<string>('');
  const [assignDepartment, setAssignDepartment] = useState<string>('');

  if (!report || !modalType) return null;

  const handleRejectSubmit = () => {
    const finalReason = rejectReason === 'Other' ? customReason : rejectReason;
    if (!finalReason) return;
    onConfirmReject(report.id, finalReason);
    setRejectReason('');
    setCustomReason('');
  };

  const handleAcknowledgeSubmit = (assignNow: boolean) => {
    if (assignNow && assignDepartment) {
      onConfirmAcknowledge(report.id, assignDepartment);
    } else {
      onConfirmAcknowledge(report.id);
    }
    setAssignDepartment('');
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex justify-center items-center p-4">
      <div 
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Reject Modal */}
        {modalType === 'reject' && (
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-full">
                  <AlertTriangle className="text-red-600 dark:text-red-400" size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Reject Report {report.id}</h2>
              </div>
              <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500">
                <X size={20} />
              </button>
            </div>
            
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Are you sure you want to reject this report? Please select or enter a reason below. 
              <span className="block mt-1 font-semibold text-gray-800 dark:text-gray-200">This reason will be communicated to the citizen.</span>
            </p>

            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Reason for Rejection</label>
                <select 
                  className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2.5 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 focus:outline-none"
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                >
                  <option value="" disabled>Select a reason...</option>
                  {REJECT_REASONS.map(reason => (
                    <option key={reason} value={reason}>{reason}</option>
                  ))}
                </select>
              </div>

              {rejectReason === 'Other' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Custom Reason</label>
                  <textarea 
                    className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2.5 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-red-500 focus:outline-none"
                    rows={3}
                    placeholder="Enter explicit reason..."
                    value={customReason}
                    onChange={(e) => setCustomReason(e.target.value)}
                  />
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t dark:border-gray-700">
              <button 
                onClick={onClose}
                className="px-4 py-2 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleRejectSubmit}
                disabled={!rejectReason || (rejectReason === 'Other' && !customReason)}
                className="px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        )}

        {/* Acknowledge & Assign Modal */}
        {modalType === 'acknowledge' && (
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-full">
                  <CheckCircle className="text-green-600 dark:text-green-400" size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Report Acknowledged</h2>
              </div>
              <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500">
                <X size={20} />
              </button>
            </div>
            
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Report <span className="font-semibold">{report.id}</span> has been successfully verified and acknowledged.
              <span className="block mt-2">Would you like to assign this to a department now?</span>
            </p>

            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Select Department (Optional)</label>
                <select 
                  className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2.5 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:outline-none"
                  value={assignDepartment}
                  onChange={(e) => setAssignDepartment(e.target.value)}
                >
                  <option value="">Do not assign yet...</option>
                  {DEPARTMENTS.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t dark:border-gray-700">
              <button 
                onClick={() => handleAcknowledgeSubmit(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-lg transition-colors"
              >
                Assign Later
              </button>
              <button 
                onClick={() => handleAcknowledgeSubmit(true)}
                disabled={!assignDepartment}
                className="px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Assign to Department
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
