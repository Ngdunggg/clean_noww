import React from 'react';
import Layout from '../components/Layout';
import Sidebar from '../components/Sidebar';
import { Wallet, TrendingUp, Star, Clock, ArrowUpRight, ArrowDownLeft, Download, Filter } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const DATA = [
  { name: 'Mon', earnings: 120 },
  { name: 'Tue', earnings: 210 },
  { name: 'Wed', earnings: 180 },
  { name: 'Thu', earnings: 320 },
  { name: 'Fri', earnings: 280 },
  { name: 'Sat', earnings: 450 },
  { name: 'Sun', earnings: 380 },
];

export default function StaffEarnings() {
  return (
    <Layout role="staff">
      <div className="flex max-w-[1600px] mx-auto">
        <Sidebar role="staff" />
        
        <main className="flex-1 p-6 md:p-10 flex flex-col gap-10">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col gap-1">
              <h1 className="text-slate-900 text-3xl font-black tracking-tight">Earnings & Performance</h1>
              <p className="text-slate-500 font-medium">You've earned $1,940.00 this week. Great job!</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center justify-center gap-2 h-12 px-6 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-colors">
                <Download className="w-5 h-5" />
                Export CSV
              </button>
              <button className="flex items-center justify-center gap-2 h-12 px-6 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
                <Wallet className="w-5 h-5" />
                Instant Payout
              </button>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                <Wallet className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Available Balance</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-2xl font-black text-slate-900">$840.50</h3>
                  <span className="text-emerald-600 text-xs font-bold flex items-center"><ArrowUpRight className="w-3 h-3" /> +12%</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Weekly Gross</p>
                <h3 className="text-2xl font-black text-slate-900">$1,940.00</h3>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                <Star className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Average Rating</p>
                <h3 className="text-2xl font-black text-slate-900">4.92 / 5.0</h3>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Hours Worked</p>
                <h3 className="text-2xl font-black text-slate-900">38.5 Hours</h3>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">Earnings Overview</h3>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 text-xs font-bold rounded-lg bg-slate-100 text-slate-600">Weekly</button>
                  <button className="px-3 py-1.5 text-xs font-bold rounded-lg text-slate-400 hover:bg-slate-50">Monthly</button>
                </div>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={DATA}>
                    <defs>
                      <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#137fec" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#137fec" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      itemStyle={{ fontWeight: 'bold', color: '#137fec' }}
                    />
                    <Area type="monotone" dataKey="earnings" stroke="#137fec" strokeWidth={3} fillOpacity={1} fill="url(#colorEarnings)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-6">
              <h3 className="text-lg font-bold text-slate-900">Recent Payouts</h3>
              <div className="flex flex-col gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-slate-50 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                        <ArrowDownLeft className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">Bank Transfer</p>
                        <p className="text-xs text-slate-500">Oct {24 - i}, 2024</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-slate-900">$450.00</p>
                      <p className="text-[10px] font-bold text-emerald-600 uppercase">Success</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full py-3 text-primary text-sm font-bold border border-primary/20 rounded-xl hover:bg-primary/5 transition-colors">
                View All History
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Job History</h3>
              <button className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                <Filter className="w-4 h-4" /> Filter
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                    <th className="px-6 py-4">Job Details</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Duration</th>
                    <th className="px-6 py-4">Base Pay</th>
                    <th className="px-6 py-4">Tips</th>
                    <th className="px-6 py-4">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-slate-900">Deep Clean - 3BR Apt</span>
                          <span className="text-xs text-slate-500">Brooklyn, NY</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">Oct 22, 2024</td>
                      <td className="px-6 py-4 text-sm text-slate-600">4.5 hrs</td>
                      <td className="px-6 py-4 text-sm text-slate-600">$135.00</td>
                      <td className="px-6 py-4 text-sm text-emerald-600 font-bold">+$25.00</td>
                      <td className="px-6 py-4 text-sm font-black text-slate-900">$160.00</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
}
