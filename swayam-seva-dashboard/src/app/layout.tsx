import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { ReportProvider } from '@/context/ReportContext';
import { CustomThemeProvider } from '@/context/ThemeContext';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Swayam Seva',
  description: 'Civic Issue Reporting Dashboard',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body>
        <AuthProvider>
          <ReportProvider>
            {/* The Theme Provider must wrap all visible components */}
            <CustomThemeProvider>
              {children}
            </CustomThemeProvider>
          </ReportProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
