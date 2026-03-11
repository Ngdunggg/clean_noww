import React from 'react';
import Layout from '../components/Layout';
import Sidebar from '../components/Sidebar';
import { Users, UserCheck, UserX, ShieldAlert, Search, Filter, MoreVertical, Mail, Phone, MapPin } from 'lucide-react';

const USERS = [
  { id: '1', name: 'James Wilson', email: 'james.w@gmail.com', role: 'Staff', status: 'Active', joined: 'Oct 12, 2023', rating: 4.8, avatar: 'https://picsum.photos/seed/user1/100/100' },
  { id: '2', name: 'Maria Garcia', email: 'm.garcia@outlook.com', role: 'Customer', status: 'Active', joined: 'Jan 05, 2024', rating: null, avatar: 'https://picsum.photos/seed/user2/100/100' },
  { id: '3', name: 'Robert Chen', email: 'r.chen88@yahoo.com', role: 'Staff', status: 'Disputed', joined: 'Mar 15, 2024', rating: 3.2, avatar: 'https://picsum.photos/seed/user3/100/100' },
  { id: '4', name: 'Sarah Miller', email: 'sarah.m@clean.com', role: 'Staff', status: 'Active', joined: 'Jun 22, 2023', rating: 4.9, avatar: 'https://picsum.photos/seed/user4/100/100' },
  { id: '5', name: 'David Brown', email: 'd.brown@gmail.com', role: 'Customer', status: 'Banned', joined: 'Feb 10, 2024', rating: null, avatar: 'https://picsum.photos/seed/user5/100/100' },
];

export default function AdminUserManagement() {
  return (
    <Layout role="admin">
      <div className="flex max-w-[1600px] mx-auto">
        <Sidebar role="admin" />
        
        <main className="flex-1 p-6 md:p-10 flex flex-col gap-10">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col gap-1">
              <h1 className="text-slate-900 text-3xl font-black tracking-tight">User Management</h1>
              <p className="text-slate-500 font-medium">Manage all customers and cleaning professionals on the platform.</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center justify-center gap-2 h-12 px-6 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-colors">
                Export Data
              </button>
              <button className="flex items-center justify-center gap-2 h-12 px-6 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
                Add New User
              </button>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Total Users</p>
                <h3 className="text-2xl font-black text-slate-900">12,480</h3>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Active Staff</p>
                <h3 className="text-2xl font-black text-slate-900">842</h3>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Pending Disputes</p>
                <h3 className="text-2xl font-black text-slate-900">14</h3>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
                <UserX className="w-6 h-6" />
              </div>
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Banned Users</p>
                <h3 className="text-2xl font-black text-slate-900">124</h3>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search by name, email, or ID..."
                  className="w-full h-10 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 h-10 px-4 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-50">
                  <Filter className="w-4 h-4" /> Filter
                </button>
                <select className="h-10 px-4 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-600 focus:ring-0">
                  <option>All Roles</option>
                  <option>Staff</option>
                  <option>Customer</option>
                </select>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                    <th className="px-6 py-4">User</th>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Joined Date</th>
                    <th className="px-6 py-4">Rating</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {USERS.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-100">
                            <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-bold text-slate-900">{user.name}</span>
                            <span className="text-xs text-slate-500">{user.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                          user.role === 'Staff' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                          user.status === 'Active' ? 'bg-emerald-100 text-emerald-700' :
                          user.status === 'Disputed' ? 'bg-amber-100 text-amber-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{user.joined}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {user.rating ? (
                          <div className="flex items-center gap-1 font-bold text-amber-500">
                            <span className="material-symbols-outlined text-sm">star</span> {user.rating}
                          </div>
                        ) : '—'}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                          <MoreVertical className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-6 border-t border-slate-100 flex items-center justify-between">
              <p className="text-sm text-slate-500">Showing 1-5 of 12,480 users</p>
              <div className="flex items-center gap-2">
                <button className="px-3 py-1 text-sm font-bold border border-slate-200 rounded-lg text-slate-400 cursor-not-allowed">Previous</button>
                <button className="px-3 py-1 text-sm font-bold border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">Next</button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
}
