
import React from 'react';
import { 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  MousePointer2, 
  Eye, 
  Target,
  ArrowRight,
  Zap,
  Clock,
  ExternalLink
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { Card, Button, Badge } from '../components/UI';

interface DashboardProps {
  onNavigateToCreate: () => void;
}

const chartData = [
  { name: 'Mon', views: 4000, clicks: 2400 },
  { name: 'Tue', views: 3000, clicks: 1398 },
  { name: 'Wed', views: 2000, clicks: 9800 },
  { name: 'Thu', views: 2780, clicks: 3908 },
  { name: 'Fri', views: 1890, clicks: 4800 },
  { name: 'Sat', views: 2390, clicks: 3800 },
  { name: 'Sun', views: 3490, clicks: 4300 },
];

const conversionData = [
  { name: 'Email', value: 45 },
  { name: 'Social', value: 30 },
  { name: 'Direct', value: 15 },
  { name: 'Referral', value: 10 },
];

const COLORS = ['#0d9488', '#0891b2', '#0284c7', '#2563eb'];

// Nature-themed collaborator profile images
const TEAM_IMAGES = [
  "https://images.pexels.com/photos/15286/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=150",
  "https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=150",
  "https://images.pexels.com/photos/3244513/pexels-photo-3244513.jpeg?auto=compress&cs=tinysrgb&w=150",
  "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=150"
];

export const Dashboard: React.FC<DashboardProps> = ({ onNavigateToCreate }) => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">System Overview</h1>
          <p className="text-slate-500 mt-1">Real-time performance metrics for your automation workflows.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="hidden md:flex">
             View Reports
          </Button>
          <Button onClick={onNavigateToCreate}>
            <Plus className="w-5 h-5" />
            Launch Campaign
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Impressions', value: '2,482,102', icon: Eye, color: 'text-teal-600', bg: 'bg-teal-50', change: '+12.5%', trend: 'up' },
          { label: 'Total Clicks', value: '45,210', icon: MousePointer2, color: 'text-cyan-600', bg: 'bg-cyan-50', change: '+8.2%', trend: 'up' },
          { label: 'Conversions', value: '1,240', icon: Target, color: 'text-blue-600', bg: 'bg-blue-50', change: '+24.1%', trend: 'up' },
          { label: 'Conversion Rate', value: '5.2%', icon: Zap, color: 'text-rose-600', bg: 'bg-rose-50', change: '-2.4%', trend: 'down' },
        ].map((stat, i) => (
          <Card key={i} className="p-6 group hover:border-teal-200 transition-all cursor-default">
            <div className="flex items-start justify-between">
              <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color} ring-4 ring-white shadow-sm`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-lg ${stat.trend === 'up' ? 'text-emerald-700 bg-emerald-50' : 'text-rose-700 bg-rose-50'}`}>
                {stat.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {stat.change}
              </div>
            </div>
            <div className="mt-5">
              <h3 className="text-slate-500 text-xs font-bold uppercase tracking-widest">{stat.label}</h3>
              <p className="text-2xl font-black text-slate-900 mt-1">{stat.value}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-bold text-slate-900">Campaign Performance</h3>
              <p className="text-xs text-slate-400">Comparing views and clicks over time</p>
            </div>
            <select className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-500 font-medium text-slate-600">
              <option>Past Week</option>
              <option>Past Month</option>
              <option>Last Quarter</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="views" stroke="#0d9488" strokeWidth={4} fillOpacity={1} fill="url(#colorViews)" />
                <Area type="monotone" dataKey="clicks" stroke="#0ea5e9" strokeWidth={4} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Channels Card */}
        <Card className="p-6">
          <h3 className="font-bold text-slate-900 mb-2">Acquisition</h3>
          <p className="text-xs text-slate-400 mb-8">Top performing conversion channels</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={conversionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis hide />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '12px'}} />
                <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={36}>
                  {conversionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 space-y-4">
            {conversionData.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-sm group cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }}></div>
                  <span className="text-slate-600 font-medium group-hover:text-slate-900 transition-colors">{item.name}</span>
                </div>
                <div className="flex items-center gap-2">
                   <span className="text-slate-900 font-bold">{item.value}%</span>
                   <ArrowRight className="w-3 h-3 text-slate-300 opacity-0 group-hover:opacity-100 transition-all" />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-slate-900">Recent Activity</h3>
                <Button variant="ghost" className="text-xs">View Log</Button>
            </div>
            <div className="space-y-6">
                {[
                    { user: 'Alex Rivera', action: 'launched', target: 'Summer Sale 2024', time: '12 mins ago', type: 'campaign' },
                    { user: 'Hemalatha', action: 'imported', target: '250 new contacts', time: '1 hour ago', type: 'contacts' },
                    { user: 'System', action: 'auto-paused', target: 'Low performance campaign', time: '2 hours ago', type: 'alert' }
                ].map((act, i) => (
                    <div key={i} className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                            <Clock className="w-5 h-5 text-slate-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm text-slate-700">
                                <span className="font-bold text-slate-900">{act.user}</span> {act.action} <span className="font-semibold text-teal-600 italic">"{act.target}"</span>
                            </p>
                            <p className="text-xs text-slate-400 mt-1">{act.time}</p>
                        </div>
                        <div className="p-1 text-slate-300 hover:text-slate-600 cursor-pointer">
                            <ExternalLink className="w-4 h-4" />
                        </div>
                    </div>
                ))}
            </div>
        </Card>

        <Card className="p-6 bg-slate-900 text-white border-none shadow-xl shadow-teal-900/10">
            <h3 className="text-lg font-bold mb-2">Campaign Quick Actions</h3>
            <p className="text-slate-400 text-sm mb-6">Most frequent tasks for your current role.</p>
            <div className="grid grid-cols-2 gap-4">
                {[
                    { label: 'Bulk Export', color: 'bg-slate-800 hover:bg-slate-700' },
                    { label: 'Schedule A/B', color: 'bg-slate-800 hover:bg-slate-700' },
                    { label: 'Audience Insight', color: 'bg-teal-600 hover:bg-teal-500' },
                    { label: 'Template Gallery', color: 'bg-slate-800 hover:bg-slate-700' }
                ].map((action, i) => (
                    <button key={i} className={`p-4 rounded-xl text-sm font-bold transition-all ${action.color} border border-slate-700`}>
                        {action.label}
                    </button>
                ))}
            </div>
            <div className="mt-8 pt-6 border-t border-slate-800 flex items-center justify-between">
                <div className="flex -space-x-2">
                    {TEAM_IMAGES.map((img, i) => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-700 overflow-hidden ring-1 ring-slate-800 shadow-sm">
                            <img 
                              src={img} 
                              alt={`Collaborator ${i + 1}`} 
                              className="w-full h-full object-cover"
                            />
                        </div>
                    ))}
                </div>
                <p className="text-xs text-slate-500 font-medium">4 team members online</p>
            </div>
        </Card>
      </div>
    </div>
  );
};
