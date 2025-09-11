export interface Report {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  // Reverted to the original four statuses
  status: 'Pending' | 'In Progress' | 'Resolved' | 'Rejected'; 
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