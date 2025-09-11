'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import '../globals.css';
import Sidebar from '@/components/Sidebar';
import { CustomThemeProvider } from '@/context/ThemeContext';
import { AuthProvider, useAuth } from '@/context/AuthContext';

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


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AuthProvider>
            <CustomThemeProvider>
              <ProtectedLayout>
                <div className="flex h-screen bg-white">
                  <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
                  <main className="flex-1 p-8 overflow-y-auto">
                    {children}
                  </main>
                </div>
              </ProtectedLayout>
            </CustomThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

