'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import db from '@/data/db.json';
import { Report } from '@/types';

interface ReportContextType {
  reports: Report[];
  deleteReport: (reportId: string) => void;
  acknowledgeReport: (reportId: string) => void;
}

const ReportContext = createContext<ReportContextType | undefined>(undefined);

export function ReportProvider({ children }: { children: ReactNode }) {
  const [reports, setReports] = useState<Report[]>(db.reports as Report[]);

  const deleteReport = (reportId: string) => {
    setReports(currentReports => currentReports.filter(report => report.id !== reportId));
  };

  const acknowledgeReport = (reportId: string) => {
    setReports(currentReports => 
      currentReports.map(report => 
        report.id === reportId ? { ...report, status: 'Pending' } : report
      )
    );
  };

  return (
    <ReportContext.Provider value={{ reports, deleteReport, acknowledgeReport }}>
      {children}
    </ReportContext.Provider>
  );
}

export function useReports() {
  const context = useContext(ReportContext);
  if (context === undefined) {
    throw new Error('useReports must be used within a ReportProvider');
  }
  return context;
}

