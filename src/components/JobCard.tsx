import React from 'react';
import { MapPin, Clock, Home, Package, CheckCircle, XCircle } from 'lucide-react';
import { Job } from '../types';

interface JobCardProps {
  job: Job;
}

export const JobCard: React.FC<JobCardProps> = ({ job }) => {
  const typeStyles = {
    premium: 'bg-primary/10 text-primary',
    standard: 'bg-slate-100 text-slate-600',
    urgent: 'bg-amber-100 text-amber-700',
  };

  return (
    <div className="flex flex-col md:flex-row bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow group">
      <div className="md:w-72 h-48 md:h-auto relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
          <img
            src={job.mapUrl}
            alt="Map"
            className="object-cover w-full h-full opacity-90 group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary">
            <MapPin className="w-10 h-10 fill-current" />
          </div>
        </div>
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-slate-900 border border-white/20">
          {job.distance}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap justify-between items-start gap-4 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${typeStyles[job.type]}`}>
                {job.type} Task
              </span>
              <span className="text-slate-400 text-xs">• Posted {job.postedTime}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">{job.title}</h3>
            <div className="flex items-center gap-2 mt-1 text-slate-500 text-sm">
              <MapPin className="w-4 h-4" />
              {job.location}
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-primary">${job.payout.toFixed(2)}</div>
            <div className="text-xs text-slate-400 font-medium">Est. ${(job.payout / job.estimatedHours).toFixed(2)}/hr</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mb-6">
          <div className="flex items-center gap-1.5 text-slate-600 text-sm bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
            <Clock className="w-4 h-4 text-primary" />
            {job.estimatedHours} Hours
          </div>
          <div className="flex items-center gap-1.5 text-slate-600 text-sm bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
            <Home className="w-4 h-4 text-primary" />
            Full Apartment
          </div>
          <div className="flex items-center gap-1.5 text-slate-600 text-sm bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
            <Package className="w-4 h-4 text-primary" />
            Supplies Provided
          </div>
        </div>

        <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-2">
          {job.description}
        </p>

        <div className="flex items-center gap-3 mt-auto">
          <button className="flex-1 md:flex-none md:min-w-[120px] h-11 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
            <CheckCircle className="w-5 h-5" />
            Accept
          </button>
          <button className="flex-1 md:flex-none md:min-w-[120px] h-11 bg-slate-100 text-slate-700 font-bold rounded-lg hover:bg-slate-200 transition-colors flex items-center justify-center gap-2">
            <XCircle className="w-5 h-5" />
            Reject
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
