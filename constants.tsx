
import { Campaign, Contact } from './types';

export const MOCK_CAMPAIGNS: Campaign[] = [
  {
    id: '1',
    name: 'Summer Brand Launch 2024',
    status: 'Active',
    startDate: '2024-06-01',
    endDate: '2024-08-31',
    budget: 25000,
    spent: 12450,
    clicks: 45200,
    impressions: 1200000,
    conversions: 890,
    owner: 'Hemalatha'
  },
  {
    id: '2',
    name: 'Product Feature Retargeting',
    status: 'Paused',
    startDate: '2024-05-15',
    endDate: '2024-06-15',
    budget: 5000,
    spent: 4200,
    clicks: 12400,
    impressions: 340000,
    conversions: 145,
    owner: 'Mike Chen'
  },
  {
    id: '3',
    name: 'Q3 Enterprise Outreach',
    status: 'Draft',
    startDate: '2024-07-01',
    endDate: '2024-09-30',
    budget: 45000,
    spent: 0,
    clicks: 0,
    impressions: 0,
    conversions: 0,
    owner: 'Hemalatha'
  },
  {
    id: '4',
    name: 'Flash Sale: Tech Week',
    status: 'Completed',
    startDate: '2024-04-10',
    endDate: '2024-04-17',
    budget: 8000,
    spent: 7980,
    clicks: 32000,
    impressions: 800000,
    conversions: 2400,
    owner: 'Alex Rivera'
  }
];

export const MOCK_CONTACTS: Contact[] = [
  {
    id: 'c1',
    name: 'Alice Henderson',
    email: 'alice@cloudscale.io',
    company: 'CloudScale',
    role: 'CTO',
    tags: ['Tech', 'Enterprise'],
    lastActive: '2 hours ago',
    status: 'Customer'
  },
  {
    id: 'c2',
    name: 'Bob Miller',
    email: 'bob.m@fintech.com',
    company: 'FinTech Solutions',
    role: 'Marketing Lead',
    tags: ['Finance'],
    lastActive: '1 day ago',
    status: 'Lead'
  },
  {
    id: 'c3',
    name: 'Charlie Davis',
    email: 'cdavis@retail.com',
    company: 'Retail Group',
    role: 'Operations',
    tags: ['Retail', 'High Value'],
    lastActive: '3 days ago',
    status: 'Prospect'
  }
];
