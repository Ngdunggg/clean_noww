import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Calendar, MapPin, Wallet, Settings, LogOut, Users, ClipboardList, AlertCircle, TrendingUp } from 'lucide-react';

interface SidebarProps {
  role: 'customer' | 'staff' | 'admin';
}

export default function Sidebar({ role }: SidebarProps) {
  const location = useLocation();

  const menuItems = {
    customer: [
      { name: 'Overview', icon: LayoutDashboard, href: '/customer' },
      { name: 'My Bookings', icon: Calendar, href: '/customer/bookings' },
      { name: 'Address Book', icon: MapPin, href: '#' },
      { name: 'Wallet', icon: Wallet, href: '#' },
    ],
    staff: [
      { name: 'Overview', icon: LayoutDashboard, href: '/staff' },
      { name: 'Earnings & Tips', icon: Wallet, href: '/staff/earnings' },
      { name: 'Performance', icon: TrendingUp, href: '#' },
      { name: 'Payout History', icon: ClipboardList, href: '#' },
    ],
    admin: [
      { name: 'Overview', icon: LayoutDashboard, href: '/admin' },
      { name: 'Users', icon: Users, href: '/admin/users' },
      { name: 'Orders', icon: ClipboardList, href: '#' },
      { name: 'Finances', icon: Wallet, href: '/admin/revenue' },
      { name: 'Conflict Resolution', icon: AlertCircle, href: '#', badge: 14 },
    ],
  };

  const currentItems = menuItems[role];

  return (
    <aside className="w-64 border-r border-slate-200 bg-white p-6 hidden lg:flex flex-col gap-8 h-[calc(100vh-64px)] sticky top-16">
      <div className="flex items-center gap-3 px-2">
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVAUhpjrvStXiBHXVU-He6gF2Vjm-F5-5MGwjg_mTTeTscqBbfldPMunNc5Qdu6CpMhNDztjW-HfoqYwr0WmeQ9xySK8O085c15jubu19pWY_Ck_ek-8x1ymgnhQE3sTpC_YB8Cvc57zyzepQL1NtWhP_1_MJaUzBfc2ayGJIJWr9oPJpjz12Qxt0vH3-f6bZysVTv9nMHFwISM8uVtIBjjtZSLw-tgr-qdSofeVNyj1vynhZ1xRJK80hBo-ABDjql6dbwA2NkUTk"
            alt="User"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-900">Alex Johnson</h4>
          <p className="text-xs text-slate-500">Premium Member</p>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="px-3 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Main Menu</h3>
        {currentItems.map((item) => (
          <Link
            key={item.name}
            to={item.href}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors relative ${
              location.pathname === item.href
                ? 'bg-primary/10 text-primary font-semibold'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-sm">{item.name}</span>
            {item.badge && (
              <span className="ml-auto bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </Link>
        ))}
      </div>

      <div className="mt-auto flex flex-col gap-4">
        {role === 'staff' && (
          <div className="rounded-xl bg-gradient-to-br from-primary to-blue-600 p-4 text-white shadow-lg">
            <p className="text-xs font-medium opacity-80 uppercase tracking-wide">Top Performer</p>
            <p className="mt-1 text-lg font-bold">You're in the top 5%!</p>
            <p className="mt-2 text-xs opacity-90">Keep up the great work to maintain your bonus tier.</p>
          </div>
        )}
        
        <div className="flex flex-col gap-1">
          <Link to="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors">
            <Settings className="w-5 h-5" />
            <span className="text-sm font-medium">Settings</span>
          </Link>
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors w-full text-left">
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
