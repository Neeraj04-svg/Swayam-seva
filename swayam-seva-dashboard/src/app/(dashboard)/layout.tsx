'use client';

<<<<<<< HEAD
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

=======
import { useState } from 'react';
import '../globals.css';
import Sidebar from '@/components/Sidebar';
import { CustomThemeProvider } from '@/context/ThemeContext'; // 1. Import your new provider
import { AuthProvider } from '@/context/AuthContext';
>>>>>>> 0e19ced3ecc18f64d5049aee16a60f754d9e3743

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
<<<<<<< HEAD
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
=======
          {/* 2. Wrap your layout with the CustomThemeProvider */}
          <CustomThemeProvider>
            {/* Note: The old ThemeProvider is removed */}
            <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
              <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
              <main className="flex-1 p-8 overflow-y-auto">
                {children}
              </main>
            </div>
          </CustomThemeProvider>
>>>>>>> 0e19ced3ecc18f64d5049aee16a60f754d9e3743
        </AuthProvider>
      </body>
    </html>
  );
}

