
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Icons, COLORS } from '../constants';
import { Link, useLocation } from 'react-router-dom';

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { label: 'My Files', icon: Icons.File, path: '/dashboard' },
    { label: 'Security', icon: Icons.Shield, path: '/security' },
    { label: 'Activity Logs', icon: Icons.Activity, path: '/logs' },
    { label: 'Settings', icon: Icons.Settings, path: '/settings' },
  ];

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden" 
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 ${COLORS.DARK_NAVY} text-slate-300 transition-transform duration-300 transform lg:relative lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center text-white font-bold">Q</div>
              <span className="text-xl font-bold text-white tracking-tight">QuantumSecure</span>
            </div>
            <button onClick={closeSidebar} className="lg:hidden text-slate-400 p-1">
              <Icons.X />
            </button>
          </div>

          <nav className="flex-1 px-4 space-y-1 mt-4">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={closeSidebar}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all
                    ${isActive ? 'bg-cyan-500/10 text-cyan-400 font-semibold border border-cyan-500/20 shadow-lg shadow-cyan-500/5' : 'hover:bg-slate-800/50 hover:text-white'}`}
                >
                  <item.icon />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-slate-800">
            <div className="bg-slate-800/40 rounded-2xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-cyan-400 font-bold uppercase ring-2 ring-slate-800 ring-offset-2 ring-offset-slate-900">
                {user?.name?.[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Pro Tier</p>
              </div>
              <button onClick={logout} className="text-slate-500 hover:text-red-400 p-1.5 transition-colors">
                <Icons.Logout />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 px-4 lg:px-6 flex items-center justify-between sticky top-0 z-30 shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-slate-600 p-2 hover:bg-slate-50 rounded-lg">
              <Icons.Menu />
            </button>
            <h2 className="text-base lg:text-lg font-bold text-slate-800 truncate">
              {menuItems.find(i => i.path === location.pathname)?.label || 'Dashboard'}
            </h2>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 border border-green-100 rounded-full text-[10px] font-bold uppercase tracking-tight">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              QS-Active
            </div>
            <button className="p-2 text-slate-400 hover:text-cyan-500 transition-colors">
              <Icons.Shield />
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-6xl mx-auto w-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
