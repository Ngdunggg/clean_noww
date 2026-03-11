import React from 'react';
import Layout from '../components/Layout';
import Sidebar from '../components/Sidebar';
import { BarChart3, TrendingUp, DollarSign, AlertCircle, ArrowUpRight, ArrowDownRight, Calendar, Download, ShieldAlert } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const REVENUE_DATA = [
  { month: 'Jan', revenue: 45000 },
  { month: 'Feb', revenue: 52000 },
  { month: 'Mar', revenue: 48000 },
  { month: 'Apr', revenue: 61000 },
  { month: 'May', revenue: 55000 },
  { month: 'Jun', revenue: 67000 },
  { month: 'Jul', revenue: 72000 },
];

export default function AdminOperations() {
  return (
    <Layout role="admin">
      <div className="flex max-w-[1600px] mx-auto">
        <Sidebar role="admin" />
        
        <main className="flex-1 p-6 md:p-10 flex flex-col gap-10">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col gap-1">
              <h1 className="text-slate-900 text-3xl font-black tracking-tight">Operations & Revenue</h1>
              <p className="text-slate-500 font-medium">Platform-wide performance metrics and financial tracking.</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center justify-center gap-2 h-12 px-6 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-colors">
                <Calendar className="w-5 h-5" />
                Last 30 Days
              </button>
              <button className="flex items-center justify-center gap-2 h-12 px-6 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
                <Download className="w-5 h-5" />
                Download Report
              </button>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Total Revenue</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-2xl font-black text-slate-900">$428,500</h3>
                  <span className="text-emerald-600 text-xs font-bold flex items-center"><ArrowUpRight className="w-3 h-3" /> +18%</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Net Profit</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-2xl font-black text-slate-900">$85,700</h3>
                  <span className="text-emerald-600 text-xs font-bold flex items-center"><ArrowUpRight className="w-3 h-3" /> +12%</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                <BarChart3 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Active Bookings</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-2xl font-black text-slate-900">1,240</h3>
                  <span className="text-red-600 text-xs font-bold flex items-center"><ArrowDownRight className="w-3 h-3" /> -4%</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Dispute Rate</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-2xl font-black text-slate-900">1.2%</h3>
                  <span className="text-emerald-600 text-xs font-bold flex items-center"><ArrowDownRight className="w-3 h-3" /> -0.5%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">Revenue Growth</h3>
                <select className="bg-slate-50 border-none text-xs font-bold rounded-lg px-3 py-1.5 focus:ring-0">
                  <option>Year 2024</option>
                  <option>Year 2023</option>
                </select>
              </div>
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={REVENUE_DATA}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                    <Tooltip 
                      cursor={{ fill: '#f8fafc' }}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
                      {REVENUE_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === REVENUE_DATA.length - 1 ? '#137fec' : '#cbd5e1'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="flex flex-col gap-8">
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-6">
                <h3 className="text-lg font-bold text-slate-900">Revenue by Service</h3>
                <div className="flex flex-col gap-4">
                  {[
                    { name: 'Deep Clean', value: 45, color: 'bg-primary' },
                    { name: 'Standard Clean', value: 30, color: 'bg-blue-400' },
                    { name: 'Move Out', value: 15, color: 'bg-blue-300' },
                    { name: 'Others', value: 10, color: 'bg-slate-200' },
                  ].map((item) => (
                    <div key={item.name} className="flex flex-col gap-2">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-slate-600">{item.name}</span>
                        <span className="text-slate-900">{item.value}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full ${item.color}`} style={{ width: `${item.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900 rounded-2xl p-8 text-white shadow-xl flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-primary">
                    <ShieldAlert className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold">Risk Management</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  We've detected a 5% increase in refund requests in the Brooklyn area. Recommend reviewing staff performance in that region.
                </p>
                <button className="w-full py-3 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-50 transition-colors">
                  Review Brooklyn Staff
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
}
