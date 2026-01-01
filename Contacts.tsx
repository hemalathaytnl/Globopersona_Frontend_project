
import React from 'react';
import { Mail, Phone, MoreHorizontal, UserPlus, FileDown, Search, Filter, Tag, Hash, Activity } from 'lucide-react';
import { MOCK_CONTACTS } from '../constants';
import { Card, Button, Badge } from '../components/UI';

export const Contacts: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Audience Insights</h1>
          <p className="text-slate-500 mt-1">Manage your customer relationships and lead pipelines.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <FileDown className="w-4 h-4" /> Export CSV
          </Button>
          <Button>
            <UserPlus className="w-4 h-4" /> Import Contacts
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Left Filter Sidebar */}
        <div className="md:col-span-1 space-y-6">
          <Card className="p-6 border-none shadow-sm">
            <div className="flex items-center gap-2 mb-6 text-slate-900">
                <Filter className="w-4 h-4" />
                <h3 className="font-black text-xs uppercase tracking-widest">Segmentation</h3>
            </div>
            <div className="space-y-1.5">
              {[
                { label: 'All Records', count: 1240, active: true },
                { label: 'Qualified Leads', count: 85, active: false },
                { label: 'Active Customers', count: 412, active: false },
                { label: 'Inactive/Lost', count: 18, active: false },
                { label: 'Unsubscribed', count: 5, active: false },
              ].map((s, idx) => (
                <button 
                    key={idx} 
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-all group ${s.active ? 'bg-teal-500 text-white font-bold shadow-md shadow-teal-500/20' : 'text-slate-500 hover:bg-slate-50'}`}
                >
                  <span className="flex items-center gap-2">
                    <Hash className={`w-3.5 h-3.5 ${s.active ? 'text-teal-200' : 'text-slate-300'}`} />
                    {s.label}
                  </span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-lg ${s.active ? 'bg-white/20' : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'}`}>
                    {s.count}
                  </span>
                </button>
              ))}
            </div>
          </Card>
          
          <Card className="p-6 border-none shadow-sm">
            <div className="flex items-center gap-2 mb-6 text-slate-900">
                <Tag className="w-4 h-4" />
                <h3 className="font-black text-xs uppercase tracking-widest">Aura Tags</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['VIP', 'Early Adopter', 'Enterprise', 'Tech', 'Retail', 'Urgent'].map((t, idx) => (
                <Badge key={idx} className="cursor-pointer hover:bg-teal-50 hover:border-teal-200 hover:text-teal-700 transition-colors py-1">
                  {t}
                </Badge>
              ))}
            </div>
          </Card>
        </div>

        {/* Contacts List */}
        <div className="md:col-span-3 space-y-4">
          <div className="relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-teal-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search by name, company, or custom attribute..."
              className="w-full pl-14 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-teal-500 transition-all font-medium"
            />
          </div>

          <div className="space-y-4">
            {MOCK_CONTACTS.map((contact) => (
              <Card key={contact.id} className="p-5 hover:border-teal-100 hover:shadow-lg hover:shadow-slate-200/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-6 group">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors font-black text-xl shadow-inner">
                    {contact.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 text-lg tracking-tight group-hover:text-teal-700 transition-colors">{contact.name}</h4>
                    <div className="flex items-center gap-3 mt-1 text-slate-400">
                        <span className="text-xs font-bold uppercase tracking-wider">{contact.role}</span>
                        <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                        <span className="text-xs font-bold text-teal-600">{contact.company}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="hidden lg:flex flex-col text-right">
                    <span className="text-[10px] text-slate-300 uppercase font-black tracking-widest mb-1">Last Interaction</span>
                    <div className="flex items-center justify-end gap-1.5 text-xs font-bold text-slate-600">
                        <Activity className="w-3.5 h-3.5 text-emerald-500" />
                        {contact.lastActive}
                    </div>
                  </div>
                  
                  <div className="h-10 w-px bg-slate-100 hidden sm:block"></div>

                  <div className="flex items-center gap-2">
                    <Button variant="outline" className="p-3">
                      <Mail className="w-5 h-5 text-slate-400" />
                    </Button>
                    <Button variant="outline" className="p-3">
                      <Phone className="w-5 h-5 text-slate-400" />
                    </Button>
                    <Button variant="ghost" className="p-2">
                      <MoreHorizontal className="w-5 h-5 text-slate-400" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="pt-4 flex justify-center">
             <Button variant="ghost" className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em] py-6">
                Load 1,237 more contacts
             </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
