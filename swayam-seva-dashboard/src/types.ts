// src/types.ts

export interface Report {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'Pending' | 'In Progress' | 'Resolved';
  location: { lat: number; lng: number };
  user: { name: string; contact: string };
  createdAt: string;
  updatedAt: string;
  imageUrl: string;
}