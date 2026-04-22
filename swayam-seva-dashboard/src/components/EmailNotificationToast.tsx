'use client';

import { X, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';

export interface EmailParams {
  type: 'reject' | 'acknowledge';
  reportId: string;
  citizenName: string;
  issueTitle: string;
  reasonOrDept: string; // The reason (if rejected) or the department (if acknowledged)
}

interface EmailNotificationToastProps {
  emailParams: EmailParams | null;
  onClose: () => void;
}

export default function EmailNotificationToast({ emailParams, onClose }: EmailNotificationToastProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (emailParams) {
      setIsVisible(true);
      
      // Auto-hide after 15 seconds so the user has time to read it
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onClose, 300); // Wait for fade out animation to finish before unmounting
      }, 15000);

      return () => clearTimeout(timer);
    }
  }, [emailParams, onClose]);

  if (!emailParams) return null;

  const isReject = emailParams.type === 'reject';
  const currentDate = new Date().toLocaleDateString();

  return (
    <div 
      className={`fixed bottom-6 right-6 w-full max-w-md bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50 transition-all duration-500 ease-in-out transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'
      }`}
    >
      {/* Toast Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50 rounded-t-xl">
        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-semibold text-sm">
          <Mail size={16} className={isReject ? "text-blue-500" : "text-green-500"} />
          <span className="animate-pulse flex h-2 w-2 rounded-full bg-green-500 mr-1"></span>
          System Notification Sent
        </div>
        <button onClick={() => { setIsVisible(false); setTimeout(onClose, 300); }} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
          <X size={16} />
        </button>
      </div>

      {/* Email Content Preview */}
      <div className="p-5 overflow-y-auto max-h-[60vh] text-sm text-gray-700 dark:text-gray-300">
        <div className="mb-4 pb-4 border-b dark:border-gray-700 border-dashed">
          <p className="mb-1"><span className="font-semibold text-gray-500 dark:text-gray-400">To:</span> {emailParams.citizenName} &lt;citizen@swayam-seva.gov.in&gt;</p>
          <p><span className="font-semibold text-gray-500 dark:text-gray-400">Subject:</span> {
            isReject 
              ? `Update on your Swayam Seva Report: ${emailParams.reportId}`
              : `Acknowledgment: Your Swayam Seva Report ${emailParams.reportId} has been received.`
          }</p>
        </div>

        <div className="space-y-4 font-serif leading-relaxed text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg border dark:border-gray-700">
          <p>Dear {emailParams.citizenName},</p>
          
          {isReject ? (
            <>
              <p>Thank you for reaching out to Swayam Seva. We have reviewed your report regarding &quot;{emailParams.issueTitle}&quot; (Ref No: {emailParams.reportId}).</p>
              <p>We regret to inform you that we are unable to process this request at this time.</p>
              <div className="pl-4 border-l-4 border-red-400 bg-red-50 dark:bg-red-900/10 p-3 rounded-r-md">
                <p className="font-semibold text-red-800 dark:text-red-400">Reason: {emailParams.reasonOrDept}</p>
              </div>
              <p>We appreciate your civic engagement. If you have further details, please submit a new report.</p>
            </>
          ) : (
            <>
              <p>Greetings from Swayam Seva!</p>
              <p>We have successfully received and acknowledged your report regarding &quot;{emailParams.issueTitle}&quot; filed on {currentDate}.</p>
              <p>Your request has been forwarded to the <span className="font-semibold">{emailParams.reasonOrDept}</span> for prompt review and resolution. Our team is working to address this issue at the earliest.</p>
              <p>You can track the status of your request on the Swayam Seva portal using your Reference ID: <span className="font-bold">{emailParams.reportId}</span>.</p>
              <p>Thank you for your active participation in keeping our community safe and clean.</p>
            </>
          )}

          <div className="pt-4 text-gray-500 dark:text-gray-400 italic">
            <p>Sincerely,</p>
            <p>The Swayam Seva Administration Team</p>
          </div>
        </div>
      </div>
    </div>
  );
}
