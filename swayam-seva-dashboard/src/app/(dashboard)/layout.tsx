'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import '../globals.css';
import Sidebar from '@/components/Sidebar';
import { useAuth } from '@/context/AuthContext';
import Header from '@/components/Header';

// This component remains here to protect the dashboard routes
function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    } else {
      setIsVerified(true);
    }
  }, [isAuthenticated, router]);

  if (!isVerified) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }
  
  return <>{children}</>;
}


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false); // State for desktop collapse

  return (
    <ProtectedLayout>
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
        
        {/* Mobile Overlay */}
        {sidebarOpen && (
            <div 
                className="fixed inset-0 bg-gray-800 bg-opacity-50 z-30 md:hidden"
                onClick={() => setSidebarOpen(false)}
            />
        )}
        
        {/* Sidebar Container */}
        <div className={`
            fixed md:relative inset-y-0 left-0 z-40 
            transform transition-all duration-300 ease-in-out
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
            ${isCollapsed ? 'w-20' : 'w-64'}
        `}>
          {/* Pass the required props to the Sidebar component */}
          <Sidebar 
            isCollapsed={isCollapsed} 
            onCollapseToggle={() => setIsCollapsed(!isCollapsed)}
            onClose={() => setSidebarOpen(false)}
          />
        </div>
        
        {/* Main Content Area */}
        <div className="flex flex-col flex-1 overflow-hidden">
          <Header onMenuClick={() => setSidebarOpen(true)} />
          <main className="flex-1 p-4 md:p-8 overflow-y-auto">
            {children}
          </main>
        </div>

      </div>
    </ProtectedLayout>
  );
}

