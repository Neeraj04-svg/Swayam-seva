'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import db from '@/data/db.json';
import { Report } from '@/types';

interface ReportContextType {
  reports: Report[];
  addReport: (report: Report) => void;
  deleteReport: (reportId: string) => void;
  acknowledgeReport: (reportId: string) => void;
  assignReport: (reportId: string, department: string) => void;
  rejectReport: (reportId: string, reason: string) => void;
}

const ReportContext = createContext<ReportContextType | undefined>(undefined);

export function ReportProvider({ children }: { children: ReactNode }) {
  const [reports, setReports] = useState<Report[]>(db.reports as Report[]);

  const addReport = (report: Report) => {
    setReports(currentReports => [report, ...currentReports]);
  };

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

  const assignReport = (reportId: string, department: string) => {
    console.log(`Assigning report ${reportId} to ${department}`);
    setReports(currentReports => 
      currentReports.map(report => 
        report.id === reportId ? { ...report, status: 'In Progress', department } : report
      )
    );
  };

  const rejectReport = (reportId: string, reason: string) => {
    console.log(`Rejecting report ${reportId} for reason: ${reason}`);
    setReports(currentReports => 
      currentReports.map(report => 
        report.id === reportId ? { ...report, status: 'Rejected' } : report
      )
    );
  };

  return (
    <ReportContext.Provider value={{ reports, addReport, deleteReport, acknowledgeReport, assignReport, rejectReport }}>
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