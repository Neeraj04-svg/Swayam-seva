'use client';

import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { X, Sparkles, Upload, CheckCircle, AlertTriangle, ShieldAlert } from 'lucide-react';
import { useEffect, useState, Suspense, useRef } from 'react';
import { useReports } from '@/context/ReportContext';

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

function ReportDetailsModalContent({ reports }: { reports: Report[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const { rejectReport } = useReports();
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  const reportId = searchParams.get('view');

  // AI Rejection State
  const [isGeneratingRejection, setIsGeneratingRejection] = useState(false);
  const [rejectionMessage, setRejectionMessage] = useState<string | null>(null);

  // Fix Verification State
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<{is_fixed: boolean, confidence: number, verification_note: string} | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (reportId) {
      const report = reports.find((r) => r.id === reportId) || null;
      setSelectedReport(report);
      // Reset states
      setRejectionMessage(null);
      setVerificationResult(null);
    } else {
      setSelectedReport(null);
    }
  }, [reportId, reports]);

  const handleClose = () => {
    router.push(pathname); 
  };

  const handleAIReject = async () => {
    if (!selectedReport) return;
    setIsGeneratingRejection(true);
    try {
      const res = await fetch('/api/generate-rejection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reportDetails: selectedReport })
      });
      const data = await res.json();
      setRejectionMessage(data.rejection_message);
    } catch (e) {
      console.error(e);
      setRejectionMessage("Error generating message. Please manually reject.");
    } finally {
      setIsGeneratingRejection(false);
    }
  };

  const confirmRejection = () => {
    if (selectedReport && rejectionMessage) {
      rejectReport(selectedReport.id, rejectionMessage);
      handleClose();
    }
  };

  const handleVerifyFix = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedReport) return;

    setIsVerifying(true);
    setVerificationResult(null);

    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const afterImageB64 = reader.result as string;
        
        // Ensure before image is also base64. If it's a URL in production, we'd need to fetch it as blob.
        // Assuming selectedReport.imageUrl is a data URL for this hackathon context:
        let beforeImageB64 = selectedReport.imageUrl;
        
        // If it's not a data URL, we might need a proxy or we just send it if the API supports URLs
        // But the prompt said "inlineData: { data: beforeImageB64 }", so it must be base64.
        
        const res = await fetch('/api/verify-fix', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            beforeImageB64: beforeImageB64,
            afterImageB64: afterImageB64
          })
        });

        const data = await res.json();
        setVerificationResult(data);
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error(err);
    } finally {
      setIsVerifying(false);
    }
  };

  if (!selectedReport) return null;

  return (
    <div 
      onClick={handleClose} 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-center items-center p-4"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-[#111] border border-gray-200 dark:border-gray-800 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto flex flex-col"
      >
        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50 dark:bg-black/20 rounded-t-2xl">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              {selectedReport.title}
            </h2>
            <p className="text-sm text-gray-500 mt-1 font-mono">ID: {selectedReport.id} • {selectedReport.category}</p>
          </div>
          <button onClick={handleClose} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors">
            <X size={24} className="text-gray-500" />
          </button>
        </div>

        <div className="p-6 flex-1 space-y-6">
          <div className="flex gap-6 flex-col md:flex-row">
            <div className="flex-1">
               <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Original Report (Before)</h3>
               <img src={selectedReport.imageUrl} alt={selectedReport.title} className="w-full h-48 object-cover rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm" />
            </div>
            
            <div className="flex-1 flex flex-col justify-center">
               <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Issue Description</h3>
               <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{selectedReport.description}</p>
               
               <div className="mt-4 flex gap-2">
                 <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${
                          selectedReport.status === 'Resolved' ? 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/30' :
                          selectedReport.status === 'In Progress' ? 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/30' :
                          'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-500/30'
                 }`}>
                   {selectedReport.status}
                 </span>
                 <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase border bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700">
                   {selectedReport.priority} Priority
                 </span>
               </div>
            </div>
          </div>

          <div className="border-t border-gray-100 dark:border-gray-800 pt-6 space-y-6">
            
            {/* Feature 14: AI Fix Verification */}
            <div className="bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="text-blue-500 w-5 h-5" />
                  <h3 className="font-bold text-gray-900 dark:text-white">AI Fix Verification</h3>
                </div>
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  ref={fileInputRef} 
                  onChange={handleVerifyFix} 
                />
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isVerifying}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors disabled:opacity-50"
                >
                  <Upload size={16} />
                  {isVerifying ? 'Verifying...' : 'Upload "After" Photo'}
                </button>
              </div>
              
              {verificationResult && (
                <div className={`p-4 rounded-lg border flex gap-4 items-start ${verificationResult.is_fixed ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-800/50' : 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800/50'}`}>
                  {verificationResult.is_fixed ? <CheckCircle className="text-emerald-500 mt-1 shrink-0" /> : <AlertTriangle className="text-red-500 mt-1 shrink-0" />}
                  <div>
                    <h4 className={`font-bold ${verificationResult.is_fixed ? 'text-emerald-800 dark:text-emerald-400' : 'text-red-800 dark:text-red-400'}`}>
                      {verificationResult.is_fixed ? 'Fix Verified (Confidence: ' + verificationResult.confidence + '%)' : 'Fix Rejected (Confidence: ' + verificationResult.confidence + '%)'}
                    </h4>
                    <p className="text-sm mt-1 text-gray-700 dark:text-gray-300">{verificationResult.verification_note}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Feature 9: AI Rejection Message */}
            <div className="bg-orange-50/50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-900/30 rounded-xl p-5">
               <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="text-orange-500 w-5 h-5" />
                  <h3 className="font-bold text-gray-900 dark:text-white">Reject Report</h3>
                </div>
                <button 
                  onClick={handleAIReject}
                  disabled={isGeneratingRejection}
                  className="bg-white dark:bg-black/40 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
                >
                  <Sparkles size={16} className="text-orange-500" />
                  {isGeneratingRejection ? 'Drafting...' : 'Draft AI Rejection'}
                </button>
               </div>
               
               {rejectionMessage && (
                 <div className="mt-4 space-y-3">
                   <div className="p-3 bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-600 dark:text-gray-300 italic">
                     "{rejectionMessage}"
                   </div>
                   <button 
                     onClick={confirmRejection}
                     className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors"
                   >
                     Confirm Rejection & Send to Citizen
                   </button>
                 </div>
               )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default function ReportDetailsModal({ reports }: { reports: Report[] }) {
  return (
    <Suspense fallback={null}>
      <ReportDetailsModalContent reports={reports} />
    </Suspense>
  );
}