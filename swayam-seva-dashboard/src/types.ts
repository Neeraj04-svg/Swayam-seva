export interface AIAnalysis {
  is_valid: boolean;
  rejection_reason: string | null;
  rejection_code: string | null;
  needs_human_review: boolean;
  confidence_score: number | null;
  detected_category: 'Sanitation' | 'Roads' | 'Electricity' | 'Water' | null;
  detected_sub_category: string | null;
  urgency: 'High' | 'Medium' | 'Low' | null;
  urgency_reason: string | null;
  affected_scope: 'Spot' | 'Section' | 'Zone' | null;
  tags: string[];
  summary_for_staff: string | null;
  recommended_action: string | null;
  citizen_safety_tip: string | null;
  estimated_resolution_hours: number | null;
}

export interface Report {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  department?: string;
  status: 'Pending' | 'In Progress' | 'Resolved' | 'Rejected'; 
  location: { lat: number; lng: number };
  user: { name: string; contact: string };
  createdAt: string;
  updatedAt: string;
  imageUrl: string;
  aiAnalysis?: AIAnalysis;
}

export interface Department {
  id: string;
  name: string;
  head: string;
  contact: string;
  totalReports: number;
  resolvedReports: number;
}