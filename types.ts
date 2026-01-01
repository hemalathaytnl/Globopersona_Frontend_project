
export type CampaignStatus = 'Active' | 'Paused' | 'Draft' | 'Completed' | 'Archived';

export interface Campaign {
  id: string;
  name: string;
  status: CampaignStatus;
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
  clicks: number;
  impressions: number;
  conversions: number;
  owner: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  company: string;
  role: string;
  tags: string[];
  lastActive: string;
  status: 'Lead' | 'Customer' | 'Prospect';
}

export interface Stat {
  label: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down' | 'neutral';
  icon: any;
}
