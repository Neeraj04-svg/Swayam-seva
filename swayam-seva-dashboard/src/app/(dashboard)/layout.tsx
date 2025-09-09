'use client';

import { useState } from 'react';
import '../globals.css';
import Sidebar from '@/components/Sidebar';
import { CustomThemeProvider } from '@/context/ThemeContext'; // 1. Import your new provider
import { AuthProvider } from '@/context/AuthContext';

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
        </AuthProvider>
      </body>
    </html>
  );
}