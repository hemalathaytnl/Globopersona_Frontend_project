
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Megaphone, 
  Users, 
  Settings, 
  Menu, 
  X, 
  Search, 
  Bell, 
  ChevronDown,
  LogOut,
  User,
  ChevronRight,
  Home,
  Zap
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activePage: string;
  onNavigate: (page: any) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activePage, onNavigate }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Updated to a high-quality nature profile image from Pexels
  const profileImageUrl = "https://images.pexels.com/photos/3225517/pexels-photo-3225517.jpeg?auto=compress&cs=tinysrgb&w=150";

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'campaigns', label: 'Campaigns', icon: Megaphone },
    { id: 'contacts', label: 'Contacts', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const getPageTitle = (id: string) => {
    const item = navItems.find(i => i.id === id);
    if (item) return item.label;
    if (id === 'create-campaign') return 'Create Campaign';
    return 'Dashboard';
  };

  return (
    <div className="min-h-screen bg-slate-50 flex overflow-hidden">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-[#0f172a] text-slate-300 transition-transform duration-300 transform
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:relative lg:translate-x-0
      `}>
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="p-8 flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-teal-500/20">
              <Zap className="w-6 h-6 fill-current" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">Globopersona</span>
          </div>

          {/* Sidebar Navigation */}
          <nav className="flex-1 px-4 py-4 space-y-1">
            <p className="px-4 mb-2 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">General</p>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${activePage === item.id 
                    ? 'bg-teal-500/10 text-teal-400 font-medium' 
                    : 'hover:bg-slate-800 hover:text-white'}
                `}
              >
                <item.icon className={`w-5 h-5 ${activePage === item.id ? 'text-teal-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* User Section */}
          <div className="p-4 bg-slate-900/50 m-4 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-700 overflow-hidden ring-2 ring-slate-800">
                <img 
                  src={profileImageUrl} 
                  alt="Hemalatha Profile" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold text-white truncate">Hemalatha</p>
                <p className="text-xs text-slate-500 truncate">Pro Account</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-40 bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 lg:px-8 shadow-sm shadow-slate-100/50">
          <div className="flex items-center gap-8 h-full">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg lg:hidden"
            >
              {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            
            {/* Desktop Horizontal Nav Bar */}
            <nav className="hidden lg:flex items-center gap-6 h-full">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`
                    relative h-full flex items-center px-1 text-sm font-semibold transition-all duration-200
                    ${activePage === item.id 
                      ? 'text-teal-600' 
                      : 'text-slate-500 hover:text-slate-900'}
                  `}
                >
                  {item.label}
                  {activePage === item.id && (
                    <span className="absolute bottom-[-1px] left-0 right-0 h-[3px] bg-teal-500 rounded-full"></span>
                  )}
                </button>
              ))}
            </nav>

            <div className="hidden xl:flex items-center bg-slate-100 px-4 py-2 rounded-xl w-80 group focus-within:ring-2 focus-within:ring-teal-500 transition-all">
              <Search className="w-4 h-4 text-slate-400 mr-3" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-transparent border-none focus:outline-none text-sm w-full placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-teal-500 border-2 border-white rounded-full"></span>
            </button>
            
            <div className="h-6 w-px bg-slate-200 mx-2 hidden sm:block"></div>
            
            <div className="relative">
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 pl-2 pr-1 py-1 border border-slate-200 rounded-full hover:bg-slate-50 transition-all"
              >
                <div className="w-7 h-7 rounded-full bg-slate-200 overflow-hidden ring-1 ring-slate-100">
                   <img 
                    src={profileImageUrl} 
                    alt="Hemalatha Thumbnail" 
                    className="w-full h-full object-cover"
                   />
                </div>
                <span className="hidden sm:inline text-sm font-semibold text-slate-700 ml-1">Hemalatha</span>
                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-4 py-2 border-b border-slate-50 mb-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Account Details</p>
                  </div>
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 hover:text-teal-600 transition-colors">
                    <User className="w-4 h-4" /> Profile
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Sub-header Breadcrumb Navigation Bar */}
        <div className="bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 lg:px-8 py-2 flex items-center gap-2 overflow-x-auto whitespace-nowrap">
          <button 
            onClick={() => onNavigate('dashboard')}
            className="text-slate-400 hover:text-teal-600 transition-colors p-1"
          >
            <Home className="w-4 h-4" />
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <span className="text-xs font-medium text-slate-500">Globopersona</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-lg border border-slate-200 shadow-sm">
            {getPageTitle(activePage)}
          </span>
          
          {activePage === 'create-campaign' && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
              <span className="text-xs font-bold text-teal-600">New Configuration</span>
            </>
          )}
        </div>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
