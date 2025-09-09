// src/types.ts

export interface Report {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'Pending' | 'In Progress' | 'Resolved';
  department?: string; // <-- This is the required addition
  location: { lat: number; lng: number };
  user: { name: string; contact: string };
  createdAt: string;
  updatedAt: string;
  imageUrl: string;
}

export interface Department {
  id: string;
  name: string;
  head: string;
  contact: string;
  totalReports: number;
  resolvedReports: number;
}