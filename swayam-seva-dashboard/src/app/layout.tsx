import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { ReportProvider } from '@/context/ReportContext';
import { CustomThemeProvider } from '@/context/ThemeContext';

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
            <CustomThemeProvider>
              {children}
            </CustomThemeProvider>
          </ReportProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
