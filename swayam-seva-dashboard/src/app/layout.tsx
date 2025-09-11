import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { ReportProvider } from '@/context/ReportContext';
import { CustomThemeProvider } from '@/context/ThemeContext';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Swayam Seva',
  description: 'Civic Issue Reporting Dashboard',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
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
