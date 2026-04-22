'use client';

import { useState } from 'react';
import { useReports } from '@/context/ReportContext';
import { Search, ArrowLeft, CheckCircle, Clock, FileText, AlertCircle, User, Calendar, Hourglass } from 'lucide-react';
import Link from 'next/link';

export default function TrackReportPage() {
  const { reports } = useReports();
  const [searchQuery, setSearchQuery] = useState('');
  const [searched, setSearched] = useState(false);
  
  // Search by either Report ID (exact match, case insensitive) or User Contact (contains or exact match)
  const matchedReports = reports.filter(r => {
    const q = searchQuery.toLowerCase().trim();
    return r.id.toLowerCase() === q || r.user.contact.replace(/\s+/g, '').includes(q.replace(/\s+/g, ''));
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearched(true);
    }
  };

  const renderTimeline = (currentStatus: string) => {
    const statuses = ['Pending', 'In Progress', 'Resolved'];
    const currentIndex = statuses.indexOf(currentStatus) !== -1 ? statuses.indexOf(currentStatus) : 0;

    return (
      <div className="relative mt-8">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-800 -translate-y-1/2 rounded-full" />
        <div 
          className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 -translate-y-1/2 rounded-full transition-all duration-1000"
          style={{ width: currentIndex === 0 ? '0%' : currentIndex === 1 ? '50%' : '100%' }}
        />
        <div className="relative flex justify-between w-full">
          {statuses.map((status, idx) => {
            const isCompleted = currentIndex >= idx;
            const isActive = currentIndex === idx;
            return (
              <div key={status} className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 z-10 bg-[#050505] transition-colors duration-500 ${isCompleted ? (status === 'Resolved' ? 'border-emerald-500 text-emerald-500' : 'border-blue-500 text-blue-500') : 'border-gray-700 text-gray-700'} ${isActive ? 'shadow-[0_0_15px_rgba(59,130,246,0.5)]' : ''}`}>
                  {idx === 0 ? <FileText size={14} /> : idx === 1 ? <Clock size={14} /> : <CheckCircle size={14} />}
                </div>
                <span className={`mt-2 text-xs font-bold uppercase tracking-wider ${isCompleted ? 'text-gray-300' : 'text-gray-600'}`}>{status}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const getEstimatedTime = (priority: string) => {
    if (priority.toLowerCase() === 'urgent' || priority.toLowerCase() === 'high') return 'Within 24 Hours';
    if (priority.toLowerCase() === 'medium') return 'Within 48 Hours';
    return 'Within 72 Hours';
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[150px] mix-blend-screen pointer-events-none" />

      {/* Navbar */}
      <nav className="relative z-10 border-b border-white/10 bg-black/30 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/landing" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={20} />
            <span className="text-sm font-semibold">Back to Home</span>
          </Link>
          <h1 className="text-lg font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Track Issue</h1>
          <div className="w-24" /> {/* Spacer */}
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-start px-6 relative z-10 py-12 overflow-y-auto">
        <div className="w-full max-w-xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Track Your Report</h2>
            <p className="text-gray-400">Enter your Report ID or Registered Phone Number to check the real-time status.</p>
          </div>

          <form onSubmit={handleSearch} className="relative group mb-8">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-500 group-focus-within:text-blue-400 transition-colors" />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-lg backdrop-blur-sm"
              placeholder="e.g., RPT001 or +91 98765 43210"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearched(false);
              }}
              required
            />
            <button
              type="submit"
              className="absolute inset-y-2 right-2 px-6 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-xl font-bold transition-all shadow-md"
            >
              Track
            </button>
          </form>

          {searched && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
              {matchedReports.length > 0 ? (
                <>
                  <h3 className="text-gray-400 text-sm font-semibold mb-4">Found {matchedReports.length} {matchedReports.length === 1 ? 'Report' : 'Reports'}</h3>
                  {matchedReports.map((report) => (
                    <div key={report.id} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                      {report.imageUrl && (
                         <div className="w-full h-48 relative border-b border-white/10">
                            <img src={report.imageUrl} alt={report.title} className="w-full h-full object-cover" />
                            <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold border border-white/20">
                              {report.id}
                            </div>
                         </div>
                      )}
                      <div className="p-6 md:p-8">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-xl font-bold text-white leading-tight">{report.title}</h3>
                        </div>
                        <p className="text-gray-400 text-sm mb-6">{report.description}</p>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                          <div className="bg-black/40 border border-white/5 rounded-xl p-4 flex flex-col justify-center">
                             <span className="flex items-center gap-1 text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1"><User size={10} /> Reported By</span>
                             <span className="font-semibold text-white truncate">{report.user.name}</span>
                          </div>
                          <div className="bg-black/40 border border-white/5 rounded-xl p-4 flex flex-col justify-center">
                             <span className="flex items-center gap-1 text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1"><Calendar size={10} /> Date Filed</span>
                             <span className="font-semibold text-white">{new Date(report.createdAt).toLocaleDateString()}</span>
                          </div>
                          <div className="bg-black/40 border border-white/5 rounded-xl p-4 flex flex-col justify-center">
                             <span className="block text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">Department</span>
                             <span className="font-semibold text-blue-400">{report.department}</span>
                          </div>
                          <div className="bg-black/40 border border-white/5 rounded-xl p-4 flex flex-col justify-center">
                             <span className="flex items-center gap-1 text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1"><Hourglass size={10} /> Est. Time</span>
                             <span className="font-semibold text-orange-400">{report.status === 'Resolved' ? 'Completed' : getEstimatedTime(report.priority)}</span>
                          </div>
                        </div>

                        {/* Timeline */}
                        <div className="px-2 pb-2">
                           {renderTimeline(report.status)}
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 flex flex-col items-center text-center">
                  <AlertCircle className="text-red-400 w-12 h-12 mb-3" />
                  <h3 className="text-lg font-bold text-red-400 mb-1">No Reports Found</h3>
                  <p className="text-red-400/70 text-sm">We couldn't find any reports matching <span className="text-red-300 font-mono">"{searchQuery}"</span>. Please check the ID or Phone Number and try again.</p>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
