'use client';

import { useReports } from '@/context/ReportContext';
import { useRouter } from 'next/navigation';
import { formatDistanceToNow } from 'date-fns';
import ReportDetailsModal from '@/components/ReportDetailsModal';

export default function DashboardOverview() {
  const { reports } = useReports();
  const router = useRouter();

  // Calculate summary statistics
  const totalReports = reports.length;
  const pendingReports = reports.filter(r => r.status === 'Pending').length;
  const inProgressReports = reports.filter(r => r.status === 'In Progress').length;
  const resolvedReports = reports.filter(r => r.status === 'Resolved').length;

  // Get the 5 most recent reports for the table
  const recentReports = [...reports]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const handleViewReport = (id: string) => {
    router.push(`/?view=${id}`);
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-8 pb-10">
      {/* Hero Banner */}
      <section className="relative h-[280px] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] group border border-white/10">
        <div className="absolute inset-0 hero-gradient opacity-90"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="relative h-full flex flex-col justify-center px-8 md:px-10">
          <div className="max-w-2xl">
            <span className="font-label-caps text-xs tracking-widest font-semibold uppercase text-white bg-white/20 px-3 py-1 rounded-full backdrop-blur-md border border-white/20 shadow-sm">
              System Update 2.0.4 Available
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mt-4 mb-2 drop-shadow-md tracking-tight">Swayam Seva 2.0</h2>
            <p className="text-white/90 max-w-lg mb-8 drop-shadow-sm font-medium">
              Real-time governance dashboard for administrative excellence. Monitor, respond, and resolve with mission-critical precision.
            </p>
            <button className="bg-white text-blue-900 px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:bg-slate-50 transition-all active:scale-95">
              View Analytics
              <span className="material-symbols-outlined text-sm">trending_up</span>
            </button>
          </div>
        </div>

      </section>

      {/* Key Metric Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="glass-card glow-hover p-6 rounded-3xl border-t-white/20 transition-transform hover:-translate-y-1">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 shadow-[0_0_15px_rgba(176,198,255,0.1)]">
              <span className="material-symbols-outlined text-blue-300" style={{ fontVariationSettings: '"FILL" 1' }}>analytics</span>
            </div>
            <span className="text-emerald-400 text-xs font-bold bg-emerald-400/10 px-2 py-1 rounded-md border border-emerald-400/20">+12.5%</span>
          </div>
          <p className="text-slate-400 font-bold text-xs tracking-widest mb-1">TOTAL REPORTS</p>
          <h3 className="text-3xl font-bold text-white">{totalReports}</h3>
        </div>
        <div className="glass-card glow-hover p-6 rounded-3xl border-t-white/20 transition-transform hover:-translate-y-1">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20 shadow-[0_0_15px_rgba(255,182,144,0.1)]">
              <span className="material-symbols-outlined text-orange-300" style={{ fontVariationSettings: '"FILL" 1' }}>pending_actions</span>
            </div>
            <span className="text-red-400 text-xs font-bold bg-red-400/10 px-2 py-1 rounded-md border border-red-400/20">+2.4%</span>
          </div>
          <p className="text-slate-400 font-bold text-xs tracking-widest mb-1">PENDING</p>
          <h3 className="text-3xl font-bold text-white">{pendingReports}</h3>
        </div>
        <div className="glass-card glow-hover p-6 rounded-3xl border-t-white/20 transition-transform hover:-translate-y-1">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-400/10 flex items-center justify-center border border-blue-400/20 shadow-[0_0_15px_rgba(85,141,255,0.1)]">
              <span className="material-symbols-outlined text-blue-400" style={{ fontVariationSettings: '"FILL" 1' }}>sync</span>
            </div>
            <span className="text-blue-400 text-xs font-bold bg-blue-400/10 px-2 py-1 rounded-md border border-blue-400/20">-4.1%</span>
          </div>
          <p className="text-slate-400 font-bold text-xs tracking-widest mb-1">IN PROGRESS</p>
          <h3 className="text-3xl font-bold text-white">{inProgressReports}</h3>
        </div>
        <div className="glass-card glow-hover p-6 rounded-3xl border-t-white/20 transition-transform hover:-translate-y-1">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
              <span className="material-symbols-outlined text-emerald-400" style={{ fontVariationSettings: '"FILL" 1' }}>verified</span>
            </div>
            <span className="text-emerald-400 text-xs font-bold bg-emerald-400/10 px-2 py-1 rounded-md border border-emerald-400/20">+8.2%</span>
          </div>
          <p className="text-slate-400 font-bold text-xs tracking-widest mb-1">RESOLVED</p>
          <h3 className="text-3xl font-bold text-white">{resolvedReports}</h3>
        </div>
      </section>

      {/* Middle Section: Bento Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* All Services Grid & Filings */}
        <div className="col-span-1 lg:col-span-8 space-y-6">
          <section className="glass-card p-6 rounded-3xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white drop-shadow-sm">All Services</h2>
              <button className="text-blue-400 font-bold text-[10px] uppercase hover:text-white hover:underline transition-colors">VIEW ALL CATALOGUE</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div onClick={() => router.push('/reports?status=pending')} className="p-6 rounded-2xl bg-black/20 border border-white/5 hover:bg-black/40 hover:border-blue-400/40 hover:shadow-[0_0_20px_rgba(85,141,255,0.1)] transition-all duration-300 group cursor-pointer backdrop-blur-sm">
                <span className="material-symbols-outlined text-3xl text-orange-300 mb-3 group-hover:scale-110 transition-all">pending_actions</span>
                <p className="text-white font-semibold">Pending Reports</p>
                <p className="text-xs text-slate-400">{pendingReports} active</p>
              </div>
              <div onClick={() => router.push('/map')} className="p-6 rounded-2xl bg-black/20 border border-white/5 hover:bg-black/40 hover:border-blue-400/40 hover:shadow-[0_0_20px_rgba(85,141,255,0.1)] transition-all duration-300 group cursor-pointer backdrop-blur-sm">
                <span className="material-symbols-outlined text-3xl text-blue-400 mb-3 group-hover:scale-110 transition-all">map</span>
                <p className="text-white font-semibold">Live Map Tracker</p>
                <p className="text-xs text-slate-400">Active personnel: 84</p>
              </div>
              <div onClick={() => router.push('/departments')} className="p-6 rounded-2xl bg-black/20 border border-white/5 hover:bg-black/40 hover:border-blue-400/40 hover:shadow-[0_0_20px_rgba(85,141,255,0.1)] transition-all duration-300 group cursor-pointer backdrop-blur-sm">
                <span className="material-symbols-outlined text-3xl text-indigo-400 mb-3 group-hover:scale-110 transition-all">corporate_fare</span>
                <p className="text-white font-semibold">Dept Directory</p>
                <p className="text-xs text-slate-400">12 Active nodes</p>
              </div>
              <div onClick={() => router.push('/analytics')} className="p-6 rounded-2xl bg-black/20 border border-white/5 hover:bg-black/40 hover:border-blue-400/40 hover:shadow-[0_0_20px_rgba(85,141,255,0.1)] transition-all duration-300 group cursor-pointer backdrop-blur-sm">
                <span className="material-symbols-outlined text-3xl text-slate-300 mb-3 group-hover:scale-110 transition-all">query_stats</span>
                <p className="text-white font-semibold">Citizen Analytics</p>
                <p className="text-xs text-slate-400">Satisfaction: 94%</p>
              </div>
              <div onClick={() => router.push('/reports?priority=urgent')} className="p-6 rounded-2xl bg-black/20 border border-white/5 hover:bg-black/40 hover:border-red-400/40 hover:shadow-[0_0_20px_rgba(255,180,171,0.1)] transition-all duration-300 group cursor-pointer backdrop-blur-sm">
                <span className="material-symbols-outlined text-3xl text-red-400 mb-3 group-hover:scale-110 transition-all">emergency</span>
                <p className="text-white font-semibold">Urgent Interventions</p>
                <p className="text-xs text-slate-400">3 Priorities</p>
              </div>
              <div onClick={() => router.push('/reports?status=resolved')} className="p-6 rounded-2xl bg-black/20 border border-white/5 hover:bg-black/40 hover:border-emerald-400/40 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)] transition-all duration-300 group cursor-pointer backdrop-blur-sm">
                <span className="material-symbols-outlined text-3xl text-emerald-400 mb-3 group-hover:scale-110 transition-all">task_alt</span>
                <p className="text-white font-semibold">Resolved Cases</p>
                <p className="text-xs text-slate-400">Total: {resolvedReports}</p>
              </div>
            </div>
          </section>

          {/* Recent Filings Table */}
          <section className="glass-card rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
              <h2 className="text-2xl font-bold text-white drop-shadow-sm">Recent Filings</h2>
              <div className="flex gap-2">
                <button className="p-2 bg-black/20 rounded-lg border border-white/10 hover:bg-white/10 transition-all shadow-sm">
                  <span className="material-symbols-outlined text-sm">filter_list</span>
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-black/40 backdrop-blur-md">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold tracking-widest text-slate-400">ID & SUBJECT</th>
                    <th className="px-6 py-4 text-xs font-bold tracking-widest text-slate-400">DEPARTMENT</th>
                    <th className="px-6 py-4 text-xs font-bold tracking-widest text-slate-400">STATUS</th>
                    <th className="px-6 py-4 text-xs font-bold tracking-widest text-slate-400">TIMESTAMP</th>
                    <th className="px-6 py-4 text-xs font-bold tracking-widest text-slate-400 text-right">ACTION</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {recentReports.map(report => (
                    <tr key={report.id} className="hover:bg-white/[0.03] transition-colors group">
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-white font-semibold group-hover:text-blue-300 transition-colors">#{report.id}</p>
                          <p className="text-xs text-slate-400 truncate max-w-[150px]">{report.title}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-slate-300 truncate max-w-[120px]">{report.department || 'General'}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border backdrop-blur-sm ${
                          report.status === 'Resolved' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                          report.status === 'In Progress' ? 'bg-blue-500/10 text-blue-400 border-blue-500/30' :
                          'bg-orange-500/10 text-orange-400 border-orange-500/30'
                        }`}>
                          {report.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-xs text-slate-400">{formatDistanceToNow(new Date(report.createdAt), { addSuffix: true })}</p>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => handleViewReport(report.id)} className="bg-black/30 text-blue-400 px-4 py-1.5 rounded-lg text-xs font-bold border border-blue-400/20 hover:bg-blue-400/20 transition-all">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Side Panel: Status Overview */}
        <div className="col-span-1 lg:col-span-4 space-y-6">
          <section className="glass-card p-6 rounded-3xl sticky top-24">
            <h2 className="text-2xl font-bold text-white mb-8 drop-shadow-sm">Status Overview</h2>
            <div className="relative flex justify-center mb-10">
              <svg className="w-56 h-56 transform -rotate-90 drop-shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                <circle cx="112" cy="112" fill="transparent" r="90" stroke="rgba(255,255,255,0.05)" strokeWidth="24"></circle>
                <circle cx="112" cy="112" fill="transparent" r="90" stroke="#10B981" strokeDasharray="565.48" strokeDashoffset={565.48 - (565.48 * (resolvedReports / (totalReports || 1)))} strokeWidth="24"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Resolution</p>
                <p className="text-5xl font-black text-white drop-shadow-md my-1">{totalReports > 0 ? Math.round((resolvedReports / totalReports) * 100) : 0}%</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-black/20 border border-white/5 hover:bg-black/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></div>
                  <p className="text-sm font-medium text-slate-200">Resolved Cases</p>
                </div>
                <p className="text-sm font-bold text-white">{resolvedReports}</p>
              </div>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-black/20 border border-white/5 hover:bg-black/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(85,141,255,0.6)]"></div>
                  <p className="text-sm font-medium text-slate-200">In Progress</p>
                </div>
                <p className="text-sm font-bold text-white">{inProgressReports}</p>
              </div>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-black/20 border border-white/5 hover:bg-black/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-orange-400 shadow-[0_0_8px_rgba(255,182,144,0.6)]"></div>
                  <p className="text-sm font-medium text-slate-200">Pending</p>
                </div>
                <p className="text-sm font-bold text-white">{pendingReports}</p>
              </div>
            </div>
            

          </section>
        </div>
      </div>
      <ReportDetailsModal reports={reports} />
    </div>
  );
}