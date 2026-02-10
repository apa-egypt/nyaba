
import React from 'react';
import { 
  LayoutDashboard, Briefcase, Users, History, BarChart3, Settings,
  Scale, CalendarDays, ShieldAlert, LogOut, UserCircle, FileBarChart, X, RefreshCw
} from 'lucide-react';
import { UserRole, UserAccount } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: UserAccount;
  onLogout: () => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, currentUser, onLogout, isOpen, onClose }) => {
  const menuItems = [
    { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard },
    { id: 'cases', label: 'إدارة القضايا', icon: Briefcase },
    { id: 'members', label: 'أعضاء النيابة', icon: Users },
    { id: 'movements', label: 'حركة القضايا', icon: History },
    { id: 'stats', label: 'الإحصائية الشهرية', icon: BarChart3 },
    { id: 'quarterly', label: 'الإحصائية الربع سنوية', icon: CalendarDays },
    { id: 'secondary_stats', label: 'الإحصائية السنوية', icon: FileBarChart },
    { id: 'update', label: 'تحديث البرنامج', icon: RefreshCw },
    { id: 'users', label: 'إدارة المستخدمين', icon: ShieldAlert, adminOnly: true },
    { id: 'profile', label: 'إعدادات الحساب', icon: UserCircle },
    { id: 'settings', label: 'إعدادات النيابة', icon: Settings, adminOnly: true },
  ];

  const handleTabClick = (id: string) => {
    setActiveTab(id);
    if (onClose) onClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] lg:hidden" 
          onClick={onClose}
        />
      )}

      <div className={`
        fixed right-0 top-0 h-screen w-64 bg-slate-900 text-white flex flex-col border-l border-slate-800 z-[101]
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <Scale className="text-amber-500" size={32} />
            <div>
              <h1 className="text-xl font-bold leading-none">النيابة الإدارية</h1>
              <p className="text-[10px] text-slate-400 mt-1 truncate max-w-[120px] font-bold">نظام الإحصاء المتطور</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        </div>
        
        <nav className="flex-1 mt-6 px-4 space-y-2 overflow-y-auto">
          {menuItems
            .filter(item => !item.adminOnly || currentUser?.role === UserRole.Admin)
            .map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive 
                    ? 'bg-amber-600 text-white shadow-lg shadow-amber-900/20' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium text-sm">{item.label}</span>
                </button>
              );
            })}
        </nav>
        
        <div className="p-4 bg-slate-950/50 mt-auto border-t border-slate-800">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">تسجيل الخروج</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
