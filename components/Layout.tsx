import React from 'react';
import { LayoutDashboard, CalendarDays, Users, Settings, FileText, Shield } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentView: string;
  setCurrentView: (view: string) => void;
  subjectName: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, setCurrentView, subjectName }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'attendance', label: 'Attendance Log', icon: CalendarDays },
    { id: 'people', label: 'People & Staff', icon: Users },
    { id: 'reports', label: 'Weekly Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-ib-blue text-white flex flex-col shadow-xl z-20">
        <div className="p-6 flex items-center gap-3 border-b border-white/10">
          <div className="bg-white p-2 rounded-full">
             <Shield className="w-6 h-6 text-ib-blue" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">
              IB {subjectName ? subjectName + ' ' : ''}Tracker
            </h1>
            <p className="text-xs text-blue-200">SEK Paraguay</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-ib-blue font-semibold shadow-md'
                    : 'text-blue-100 hover:bg-white/10'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 text-xs text-blue-200 text-center">
          SEK Paraguay ©
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-16 bg-white border-b flex items-center px-8 justify-between shrink-0">
          <h2 className="text-xl font-bold text-gray-800 capitalize">{currentView.replace('-', ' ')}</h2>
          <div className="flex items-center gap-4">
             <span className="text-sm text-gray-500">Academic Year 2024-2025</span>
             <div className="h-8 w-8 rounded-full bg-ib-blue text-white flex items-center justify-center font-bold text-xs">
               TC
             </div>
          </div>
        </header>
        <div className="flex-1 overflow-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
};