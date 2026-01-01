
import React from 'react';
import { Shield, Bell, Globe, CreditCard, User, Zap } from 'lucide-react';

export const Settings: React.FC = () => {
  const sections = [
    { id: 'profile', label: 'Profile Settings', icon: User, desc: 'Update your personal details and public profile' },
    { id: 'billing', label: 'Plan & Billing', icon: CreditCard, desc: 'Manage your subscription and payment methods', badge: 'Active' },
    { id: 'notif', label: 'Notifications', icon: Bell, desc: 'Choose how and when you want to be notified' },
    { id: 'security', label: 'Security & Access', icon: Shield, desc: 'Password, 2FA, and login history' },
    { id: 'api', label: 'API & Integrations', icon: Zap, desc: 'Connect with your favorite tools and platforms' },
    { id: 'regions', label: 'Language & Region', icon: Globe, desc: 'Set your preferred language and time zone' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Account Settings</h1>
        <p className="text-slate-500">Global configuration and preference management.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((sec) => (
          <button 
            key={sec.id}
            className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all text-left group"
          >
            <div className="p-3 bg-slate-50 text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600 rounded-xl transition-colors">
              <sec.icon className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{sec.label}</h3>
                {sec.badge && (
                  <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase rounded tracking-wide">
                    {sec.badge}
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">{sec.desc}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="bg-indigo-600 rounded-2xl p-8 text-white relative overflow-hidden shadow-xl shadow-indigo-100">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold mb-2">Need help with your workspace?</h3>
            <p className="text-indigo-100 max-w-md">Our support team is available 24/7 to help you optimize your campaign results.</p>
          </div>
          <button className="px-8 py-3 bg-white text-indigo-600 rounded-xl font-bold shadow-lg hover:bg-indigo-50 transition-all whitespace-nowrap">
            Contact Support
          </button>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-12 -mb-12 blur-xl"></div>
      </div>
    </div>
  );
};
