
import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Edit,
  Trash2,
  Calendar,
  MoreHorizontal,
  Megaphone
} from 'lucide-react';
import { MOCK_CAMPAIGNS } from '../constants';
import { CampaignStatus } from '../types';
import { Card, Button, Badge, Input } from '../components/UI';

interface CampaignsProps {
  onNavigateToCreate: () => void;
}

export const Campaigns: React.FC<CampaignsProps> = ({ onNavigateToCreate }) => {
  const [filter, setFilter] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusConfig = (status: CampaignStatus) => {
    switch (status) {
      case 'Active': return { color: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500' };
      case 'Paused': return { color: 'bg-amber-50 text-amber-700 border-amber-200', dot: 'bg-amber-500' };
      case 'Completed': return { color: 'bg-blue-50 text-blue-700 border-blue-200', dot: 'bg-blue-500' };
      case 'Draft': return { color: 'bg-slate-50 text-slate-600 border-slate-200', dot: 'bg-slate-400' };
      default: return { color: 'bg-slate-50 text-slate-500 border-slate-100', dot: 'bg-slate-300' };
    }
  };

  const filteredCampaigns = MOCK_CAMPAIGNS.filter(c => {
    const matchesFilter = filter === 'All' || c.status === filter;
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Active Campaigns</h1>
          <p className="text-slate-500 mt-1">Deploy, monitor, and scale your reach efficiently.</p>
        </div>
        <Button onClick={onNavigateToCreate}>
          <Plus className="w-5 h-5" />
          Create Campaign
        </Button>
      </div>

      {/* Filters Bar */}
      <Card className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto scrollbar-hide">
          {['All', 'Active', 'Paused', 'Draft', 'Completed'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`
                px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all
                ${filter === tab 
                  ? 'bg-slate-900 text-white shadow-lg shadow-slate-200' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
              `}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Filter by name..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
            />
          </div>
          <Button variant="outline" className="p-3">
            <Filter className="w-5 h-5" />
          </Button>
        </div>
      </Card>

      {/* Campaigns Table */}
      <Card className="border-none shadow-sm shadow-slate-200">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Campaign Info</th>
                <th className="px-6 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Budgeting</th>
                <th className="px-6 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Reach</th>
                <th className="px-6 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/50">
              {filteredCampaigns.map((campaign) => {
                const status = getStatusConfig(campaign.status);
                return (
                  <tr key={campaign.id} className="hover:bg-slate-50/30 transition-colors group cursor-default">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-200 shadow-sm group-hover:border-teal-200 transition-colors`}>
                           {/* Added Megaphone to lucide-react imports */}
                           <Megaphone className="w-6 h-6 text-slate-400 group-hover:text-teal-600" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900 flex items-center gap-1.5 leading-tight">
                            {campaign.name}
                          </span>
                          <span className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                             <Calendar className="w-3 h-3" /> {campaign.startDate} — {campaign.endDate}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider border ${status.color}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${status.dot} animate-pulse`}></span>
                        {campaign.status}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="text-sm font-black text-slate-900">${campaign.budget.toLocaleString()}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex-1 w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                           <div 
                             className="h-full bg-teal-500 rounded-full" 
                             style={{ width: `${Math.min((campaign.spent / campaign.budget) * 100, 100)}%` }}
                           ></div>
                        </div>
                        <span className="text-[10px] font-bold text-slate-500">{Math.round((campaign.spent / campaign.budget) * 100)}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-sm font-bold text-slate-900">{(campaign.clicks / 1000).toFixed(1)}K clicks</div>
                          <div className="text-[10px] text-slate-400 uppercase font-black">{(campaign.impressions / 1000000).toFixed(1)}M Imp.</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex items-center justify-end gap-1">
                         <Button variant="ghost" className="p-2 h-auto text-slate-400 hover:text-teal-600">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" className="p-2 h-auto text-slate-400 hover:text-rose-600">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" className="p-2 h-auto text-slate-400">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Showing <span className="text-slate-900">{filteredCampaigns.length}</span> records
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="p-2 h-auto disabled:opacity-30" disabled>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="outline" className="p-2 h-auto hover:border-teal-200">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
