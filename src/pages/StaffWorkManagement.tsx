import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { Play, Pause, CheckCircle, Camera, ClipboardList, MapPin, Clock, AlertCircle, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export default function StaffWorkManagement() {
  const [timer, setTimer] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [checklist, setChecklist] = useState([
    { id: 1, task: 'Kitchen deep scrub', completed: true },
    { id: 2, task: 'Bathroom sanitization', completed: true },
    { id: 3, task: 'Window interiors', completed: false },
    { id: 4, task: 'Living room dusting', completed: false },
    { id: 5, task: 'Floor mopping', completed: false },
  ]);

  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        setTimer((timer) => timer + 1);
      }, 1000);
    } else if (!isActive && timer !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, timer]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTask = (id: number) => {
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, completed: !item.completed } : item));
  };

  return (
    <Layout role="staff">
      <div className="max-w-4xl mx-auto px-4 py-8 flex flex-col gap-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <Clock className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900">Job in Progress</h1>
              <p className="text-slate-500 font-medium">Deep House Cleaning • Brooklyn, NY</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className="text-4xl font-black text-primary font-mono tracking-tighter">
              {formatTime(timer)}
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Elapsed Time</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 flex flex-col gap-8">
            <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <ClipboardList className="w-5 h-5 text-primary" /> Task Checklist
                </h2>
                <span className="text-xs font-bold text-slate-400">{checklist.filter(t => t.completed).length}/{checklist.length} Completed</span>
              </div>
              <div className="flex flex-col gap-3">
                {checklist.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => toggleTask(item.id)}
                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all text-left ${
                      item.completed ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-white border-slate-100 text-slate-600 hover:border-slate-200'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                      item.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200'
                    }`}>
                      {item.completed && <CheckCircle className="w-4 h-4" />}
                    </div>
                    <span className={`font-bold ${item.completed ? 'line-through opacity-60' : ''}`}>{item.task}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <Camera className="w-5 h-5 text-primary" /> Job Photos
                </h2>
                <button className="text-primary text-sm font-bold hover:underline">Upload All</button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <button className="aspect-square rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-2 text-slate-400 hover:border-primary hover:text-primary transition-all">
                  <Camera className="w-6 h-6" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Add Photo</span>
                </button>
                {[1, 2].map((i) => (
                  <div key={i} className="aspect-square rounded-xl bg-slate-100 overflow-hidden relative group">
                    <img src={`https://picsum.photos/seed/clean${i}/300/300`} alt="Job" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button className="text-white bg-red-500 p-1.5 rounded-lg">
                        <AlertCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400 italic">Please take photos of the kitchen and bathroom before and after cleaning.</p>
            </section>
          </div>

          <div className="flex flex-col gap-8">
            <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-6">
              <h3 className="text-lg font-bold text-slate-900">Controls</h3>
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => setIsActive(!isActive)}
                  className={`w-full h-14 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${
                    isActive ? 'bg-amber-100 text-amber-700 shadow-amber-200/50' : 'bg-primary text-white shadow-primary/30'
                  }`}
                >
                  {isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  {isActive ? 'Pause Timer' : 'Start / Resume'}
                </button>
                <button className="w-full h-14 bg-emerald-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-200/50 hover:bg-emerald-700 transition-colors">
                  <CheckCircle className="w-5 h-5" />
                  Finish Job
                </button>
              </div>
            </section>

            <section className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/20">
                  <img src="https://picsum.photos/seed/client/100/100" alt="Client" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="text-sm font-bold">Alex Johnson</h4>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Client</p>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <button className="w-full py-3 bg-white/10 border border-white/20 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-white/20 transition-colors">
                  <MessageSquare className="w-4 h-4" /> Message Client
                </button>
                <button className="w-full py-3 bg-white/10 border border-white/20 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-white/20 transition-colors">
                  <MapPin className="w-4 h-4" /> View Address
                </button>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-2">Special Instructions</p>
                <p className="text-xs text-slate-200 leading-relaxed">
                  "Please pay extra attention to the baseboards in the living room. The key is under the blue mat."
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
}
