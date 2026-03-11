import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Search, Bell, Settings, Menu } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  role?: 'customer' | 'staff' | 'admin' | 'public';
}

export default function Layout({ children, role = 'public' }: LayoutProps) {
  const location = useLocation();

  const navLinks = {
    public: [
      { name: 'Services', href: '/' },
      { name: 'Pricing', href: '#' },
      { name: 'Reviews', href: '#' },
      { name: 'About', href: '#' },
    ],
    staff: [
      { name: 'Available Jobs', href: '/staff/jobs' },
      { name: 'My Schedule', href: '#' },
      { name: 'Earnings', href: '/staff/earnings' },
      { name: 'Support', href: '#' },
    ],
    customer: [
      { name: 'Dashboard', href: '/customer' },
      { name: 'My Bookings', href: '/customer/bookings' },
      { name: 'Payments', href: '#' },
      { name: 'Support', href: '#' },
    ],
    admin: [
      { name: 'Dashboard', href: '/admin' },
      { name: 'Orders', href: '#' },
      { name: 'Cleaners', href: '#' },
      { name: 'Revenue', href: '/admin/revenue' },
      { name: 'Settings', href: '#' },
    ],
  };

  const currentLinks = navLinks[role];

  return (
    <div className="min-h-screen flex flex-col bg-background-light">
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 px-4 md:px-10 py-3 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-3 text-primary">
            <div className="p-1.5 bg-primary/10 rounded-lg">
              <Sparkles className="w-6 h-6" />
            </div>
            <h1 className="text-slate-900 text-xl font-bold tracking-tight">Clean Now</h1>
          </Link>
          
          <nav className="hidden lg:flex items-center gap-6">
            {currentLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === link.href ? 'text-primary border-b-2 border-primary pb-1' : 'text-slate-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center bg-slate-100 rounded-lg px-3 py-1.5 border border-slate-200">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent border-none focus:ring-0 text-sm w-40 lg:w-64 placeholder:text-slate-500 ml-2"
            />
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20 ml-2">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCC-3DTXs0XPFPWaFiFn23msSTtKAAZ-NBVgvYyq9BZTgkZcp2YyRyWkMfqPI9RjDHOqhfIJ2EaiRVhY6M_SwAxQx00VFXysZ-WFKKOEO_E62ld1TIF9WX0_m8ZqeY4EUXAP6NHfApnR5DZ61uQUDkC2DwwK79Vc7cY2lu6ZKiyp3TWlphKRoZJbTT154-E0esV2yanxUIYTrBR6HFPwa_Ps0rob11zoo3OFGmtp2lqwPdf2fkdSmzIUyyRBMnv_g7njdzFjNKu_B4"
                alt="Profile"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
