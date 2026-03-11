import React from 'react';
import Layout from '../components/Layout';
import JobCard from '../components/JobCard';
import { Job } from '../types';
import { ChevronDown, Filter } from 'lucide-react';

const MOCK_JOBS: Job[] = [
  {
    id: '1',
    title: 'Deep House Cleaning - 3BR Apartment',
    location: 'Park Slope, Brooklyn',
    distance: '1.2 miles away',
    payout: 120,
    estimatedHours: 4,
    type: 'premium',
    postedTime: '10m ago',
    description: 'Comprehensive cleaning of all rooms including kitchen deep scrub, bathroom sanitization, and window interiors. Client requested eco-friendly products if possible.',
    requirements: ['Supplies Provided', 'Full Apartment'],
    mapUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB02yi7y60VZ38U-huw0yXQtwb_zsTrD2N6ZHgxJld6hMK3N6BVKKZHu-yk8B7jTfubl0-vN9hC_azg-1l2DFzD1YXPdY3JAMVCtyfPJ1f5nONEaZTKB7yj5rnPZbo0V-xdlgsvF86Zca3tCMWs-C9J9tlpMLYBDn_t31Yaps-b6vlossIBAMsHNAa55LNttvvHxKf-D9lchVQEXJAraEHsoUnXuGCJfnkfMOUzal6f2gwiCjZ_dHoI9eXQYqCLFxlYXZW0kX4p_Dc'
  },
  {
    id: '2',
    title: 'Standard Recurring Cleaning',
    location: 'Williamsburg, Brooklyn',
    distance: '2.8 miles away',
    payout: 65,
    estimatedHours: 2,
    type: 'standard',
    postedTime: '1h ago',
    description: 'Bi-weekly maintenance clean. Dusting, vacuuming, mopping, and 1 load of laundry (towels and sheets). No heavy lifting required.',
    requirements: ['1BR Studio', 'Laundry Service'],
    mapUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBB2LuyKdQXcZX3F4qgByKMq7whiHW6L1NLXr3UOh-nilqZU9n240kG9QrTDoX-iAFQSNtcoKo1dwOoNR-lnQuXzdajAvBducGxCM60cswFFpRP2azt3CW87X_Gd26EKLnm_q8uvJHmDRC9-hyRcqWuhvAXsimGsi5X_voqmopUUXOSSytSzC60xkc6JfcjiE-Xa_mu9EbXbV7OvonYZIhMy1NhPyfn2B9I2f9TlD0Feaiu_cxqKa09-1LmlHBw8Wly0XDU-hd3qQg'
  },
  {
    id: '3',
    title: 'Move-Out Clean: 2BR Condo',
    location: 'Downtown, Jersey City',
    distance: '4.5 miles away',
    payout: 180,
    estimatedHours: 5,
    type: 'urgent',
    postedTime: '5m ago',
    description: 'Complete move-out scrub including inside all cabinets, baseboards, and interior appliances. Condo is currently empty of furniture. High priority!',
    requirements: ['Inside Cabinets', 'Oven & Fridge'],
    mapUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4nTTf4t0_9-WD5vqpoPEoqG9camiqHW6i7EfA8QVBWc1zg294G7WL5oKAqFCtspN7D-pYVUamtkmzDCuPs5wLaPKnA9J1qUb1t2Ogp_Gi0jpGhKjUDnALHqJiUL5cYmTLxQ-d1f_FWW-M6waE1AyIixhinvRWumoO-7aBWCHlp9rTgHdh5O2QDLTtm-jIhb-BLWtaVFfCi_jP5QANIJV9fCIDBtgCiCnboasyu-fdciUOxv2qxdSL9Zj9qtbmQVxR4T_eSPZJgig'
  }
];

export default function StaffJobBoard() {
  return (
    <Layout role="staff">
      <main className="flex flex-1 justify-center py-8 px-4 md:px-10">
        <div className="flex flex-col max-w-5xl flex-1 gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="text-slate-900 text-3xl font-black leading-tight tracking-tight">Staff Job Board</h1>
              <p className="text-slate-500 text-base">You have 12 cleaning opportunities available near Brooklyn, NY.</p>
            </div>
            <div className="flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-sm font-bold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Online & Ready
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 bg-white p-3 rounded-xl shadow-sm border border-slate-200">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 flex items-center gap-1">
              <Filter className="w-3 h-3" /> Filters:
            </span>
            <button className="flex h-9 items-center justify-center gap-2 rounded-lg bg-slate-100 px-4 text-sm font-semibold text-slate-700 hover:bg-primary/10 hover:text-primary transition-all">
              Distance: &lt; 5 mi
              <ChevronDown className="w-4 h-4" />
            </button>
            <button className="flex h-9 items-center justify-center gap-2 rounded-lg bg-slate-100 px-4 text-sm font-semibold text-slate-700 hover:bg-primary/10 hover:text-primary transition-all">
              Date: Today
              <ChevronDown className="w-4 h-4" />
            </button>
            <button className="flex h-9 items-center justify-center gap-2 rounded-lg bg-slate-100 px-4 text-sm font-semibold text-slate-700 hover:bg-primary/10 hover:text-primary transition-all">
              Payout: &gt; $50
              <ChevronDown className="w-4 h-4" />
            </button>
            <button className="flex h-9 items-center justify-center gap-2 rounded-lg bg-slate-100 px-4 text-sm font-semibold text-slate-700 hover:bg-primary/10 hover:text-primary transition-all">
              Service: Deep Clean
              <ChevronDown className="w-4 h-4" />
            </button>
            <div className="ml-auto">
              <button className="text-primary text-sm font-bold hover:underline">Clear all</button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {MOCK_JOBS.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          <div className="flex justify-center py-6">
            <button className="flex items-center gap-2 px-8 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 hover:border-primary hover:text-primary transition-all">
              Load more opportunities
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>
    </Layout>
  );
}
