import React from 'react';
import Layout from '../components/Layout';
import Sidebar from '../components/Sidebar';
import BookingCard from '../components/BookingCard';
import { Booking } from '../types';
import { Plus, Calendar, CreditCard, Gift, ArrowUpRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const MOCK_BOOKINGS: Booking[] = [
  {
    id: '1',
    serviceName: 'Full Apartment Deep Clean',
    status: 'in-progress',
    date: 'Today, Oct 24',
    time: '10:15 AM',
    bookingId: 'CN-88291',
    totalPaid: 145.00,
    professional: {
      name: 'Sarah Miller',
      rating: 4.9,
      jobsDone: 1240,
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVAUhpjrvStXiBHXVU-He6gF2Vjm-F5-5MGwjg_mTTeTscqBbfldPMunNc5Qdu6CpMhNDztjW-HfoqYwr0WmeQ9xySK8O085c15jubu19pWY_Ck_ek-8x1ymgnhQE3sTpC_YB8Cvc57zyzepQL1NtWhP_1_MJaUzBfc2ayGJIJWr9oPJpjz12Qxt0vH3-f6bZysVTv9nMHFwISM8uVtIBjjtZSLw-tgr-qdSofeVNyj1vynhZ1xRJK80hBo-ABDjql6dbwA2NkUTk'
    }
  }
];

export default function CustomerDashboard() {
  return (
    <Layout role="customer">
      <div className="flex max-w-[1600px] mx-auto">
        <Sidebar role="customer" />
        
        <main className="flex-1 p-6 md:p-10 flex flex-col gap-10">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col gap-1">
              <h1 className="text-slate-900 text-3xl font-black tracking-tight">Welcome back, Alex!</h1>
              <p className="text-slate-500 font-medium">You have 1 active cleaning session in progress.</p>
            </div>
            <Link to="/booking" className="flex items-center justify-center gap-2 h-12 px-6 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
              <Plus className="w-5 h-5" />
              Book New Service
            </Link>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Upcoming</p>
                <h3 className="text-2xl font-black text-slate-900">3 Bookings</h3>
              </div>
              <Link to="#" className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
                View Schedule <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Total Spent</p>
                <h3 className="text-2xl font-black text-slate-900">$1,240.50</h3>
              </div>
              <Link to="#" className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
                View Invoices <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                <Gift className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Rewards</p>
                <h3 className="text-2xl font-black text-slate-900">450 Points</h3>
              </div>
              <Link to="#" className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
                Redeem Rewards <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Hours Saved</p>
                <h3 className="text-2xl font-black text-slate-900">124 Hours</h3>
              </div>
              <p className="text-slate-400 text-xs font-medium">Since joining in 2023</p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Active Booking</h2>
              <Link to="/customer/bookings" className="text-primary text-sm font-bold hover:underline">View All</Link>
            </div>
            {MOCK_BOOKINGS.map((booking) => (
              <BookingCard key={booking.id} booking={booking} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 flex flex-col gap-6">
              <h2 className="text-xl font-bold text-slate-900">Recent Activity</h2>
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-4 border-b border-slate-100 last:border-0 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">Completed: Standard Clean</p>
                        <p className="text-xs text-slate-500">Oct {20 - i}, 2024 • $85.00</p>
                      </div>
                    </div>
                    <button className="text-primary text-xs font-bold px-3 py-1.5 rounded-lg border border-primary/20 hover:bg-primary/5">Rebook</button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <h2 className="text-xl font-bold text-slate-900">Refer a Friend</h2>
              <div className="bg-gradient-to-br from-primary to-blue-600 rounded-2xl p-6 text-white shadow-xl flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <Gift className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">Get $20 Off</h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  Share your referral code with friends and you both get $20 credit when they complete their first clean.
                </p>
                <div className="bg-white/10 rounded-lg p-3 border border-white/20 flex items-center justify-between">
                  <code className="font-mono font-bold">CLEAN20-ALEX</code>
                  <button className="text-xs font-bold uppercase tracking-widest bg-white text-primary px-3 py-1 rounded">Copy</button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
}
