'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import '../globals.css';
import Sidebar from '@/components/Sidebar';
import { useAuth } from '@/context/AuthContext';
import Header from '@/components/Header'; // Import the new Header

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
  return (
    <ProtectedLayout>
      <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
        {/* The new Header component is placed at the top */}
        <Header />
        <div className="flex flex-1 overflow-hidden">
          {/* The Sidebar and main content now sit below the header */}
          <Sidebar />
          <main className="flex-1 p-4 md:p-8 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </ProtectedLayout>
  );
}

