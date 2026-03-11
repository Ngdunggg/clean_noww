import React from 'react';
import { Star, MessageSquare, Phone, MoreHorizontal, Check, Car, Play, ShieldCheck } from 'lucide-react';
import { Booking } from '../types';

interface BookingCardProps {
  booking: Booking;
}

export const BookingCard: React.FC<BookingCardProps> = ({ booking }) => {
  const steps = [
    { name: 'Confirmed', icon: Check, time: '9:30 AM', status: 'completed' },
    { name: 'Staff Arriving', icon: Car, time: '9:55 AM', status: 'completed' },
    { name: 'In Progress', icon: Play, time: 'Started at 10:15 AM', status: 'active' },
    { name: 'Completed', icon: ShieldCheck, time: 'Pending', status: 'upcoming' },
  ];

  return (
    <section className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <HomeIcon className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">{booking.serviceName}</h3>
            <p className="text-xs text-slate-500 font-medium">
              Booking ID: {booking.bookingId} • Scheduled: {booking.date}, {booking.time}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold capitalize">
            {booking.status.replace('-', ' ')}
          </span>
          <button className="text-slate-500 hover:text-slate-700">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-8">
        <div className="relative flex justify-between">
          <div className="absolute top-5 left-0 w-full h-1 bg-slate-100 -z-0"></div>
          <div className="absolute top-5 left-0 w-1/2 h-1 bg-primary -z-0"></div>
          
          {steps.map((step, index) => (
            <div key={step.name} className="relative z-10 flex flex-col items-center gap-3 text-center bg-white px-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ring-4 ring-white ${
                step.status === 'completed' ? 'bg-primary text-white' :
                step.status === 'active' ? 'border-4 border-primary bg-white text-primary' :
                'bg-slate-100 text-slate-400'
              }`}>
                {step.status === 'active' ? (
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                ) : (
                  <step.icon className="w-5 h-5" />
                )}
              </div>
              <div className="flex flex-col">
                <span className={`text-xs font-bold ${step.status === 'active' ? 'text-primary' : 'text-slate-900'}`}>
                  {step.name}
                </span>
                <span className="text-[10px] text-slate-500">{step.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {booking.professional && (
        <div className="px-6 py-6 bg-slate-50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full border-2 border-white shadow-sm overflow-hidden">
              <img
                src={booking.professional.avatar}
                alt={booking.professional.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-base font-bold text-slate-900">{booking.professional.name}</h4>
                <span className="flex items-center text-xs font-bold text-amber-500">
                  <Star className="w-3 h-3 fill-current mr-1" /> {booking.professional.rating}
                </span>
              </div>
              <p className="text-sm text-slate-500">Top Rated Professional • {booking.professional.jobsDone}+ Jobs</p>
            </div>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <button className="flex-1 md:flex-none px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
              <MessageSquare className="w-4 h-4" /> Message
            </button>
            <button className="flex-1 md:flex-none px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
              <Phone className="w-4 h-4" /> Call
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function HomeIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

export default BookingCard;
