'use client';

import '../globals.css';
import Sidebar from '@/components/Sidebar';
import { useState } from 'react';

// The 'metadata' object and 'Inter' font import have been removed.

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <html lang="en">
      <body className="font-sans">
        <div className="flex h-screen bg-gray-50">
          <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
          <main className="flex-1 p-8 overflow-y-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}