import React, { useState } from 'react';
import Layout from '../components/Layout';
import { motion, AnimatePresence } from 'motion/react';
import { Home, MapPin, Calendar, CreditCard, CheckCircle, ArrowRight, ArrowLeft, Plus, Minus, Info, ShieldCheck } from 'lucide-react';

const STEPS = [
  { id: 'service', title: 'Service', icon: Home },
  { id: 'details', title: 'Details', icon: Info },
  { id: 'schedule', title: 'Schedule', icon: Calendar },
  { id: 'payment', title: 'Payment', icon: CreditCard },
];

const SERVICES = [
  { id: 'standard', name: 'Standard Clean', price: 85, desc: 'Perfect for regular maintenance' },
  { id: 'deep', name: 'Deep Clean', price: 145, desc: 'Intense detailing for every corner' },
  { id: 'move', name: 'Move In/Out', price: 195, desc: 'Complete scrub for empty homes' },
];

export default function BookingFlow() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedService, setSelectedService] = useState('standard');
  const [rooms, setRooms] = useState({ bedrooms: 2, bathrooms: 1 });

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, STEPS.length - 1));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const updateRooms = (type: 'bedrooms' | 'bathrooms', delta: number) => {
    setRooms(prev => ({ ...prev, [type]: Math.max(1, prev[type] + delta) }));
  };

  return (
    <Layout role="customer">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="flex flex-col gap-10">
          <div className="flex items-center justify-between">
            {STEPS.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center gap-2">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    index <= currentStep ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400'
                  }`}>
                    <step.icon className="w-5 h-5" />
                  </div>
                  <span className={`text-xs font-bold uppercase tracking-wider ${
                    index <= currentStep ? 'text-primary' : 'text-slate-400'
                  }`}>{step.title}</span>
                </div>
                {index < STEPS.length - 1 && (
                  <div className={`flex-1 h-1 mx-4 rounded-full ${
                    index < currentStep ? 'bg-primary' : 'bg-slate-100'
                  }`} />
                )}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {currentStep === 0 && (
                  <motion.div
                    key="step-service"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex flex-col gap-6"
                  >
                    <h2 className="text-2xl font-black text-slate-900">Select your service</h2>
                    <div className="grid grid-cols-1 gap-4">
                      {SERVICES.map((service) => (
                        <button
                          key={service.id}
                          onClick={() => setSelectedService(service.id)}
                          className={`flex items-center justify-between p-6 rounded-2xl border-2 transition-all text-left ${
                            selectedService === service.id ? 'border-primary bg-primary/5' : 'border-slate-100 bg-white hover:border-slate-200'
                          }`}
                        >
                          <div className="flex flex-col gap-1">
                            <h3 className="text-lg font-bold text-slate-900">{service.name}</h3>
                            <p className="text-slate-500 text-sm">{service.desc}</p>
                          </div>
                          <div className="text-xl font-black text-slate-900">${service.price}</div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {currentStep === 1 && (
                  <motion.div
                    key="step-details"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex flex-col gap-8"
                  >
                    <h2 className="text-2xl font-black text-slate-900">Home Details</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl border border-slate-200">
                        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Bedrooms</h3>
                        <div className="flex items-center justify-between">
                          <button onClick={() => updateRooms('bedrooms', -1)} className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200"><Minus className="w-5 h-5" /></button>
                          <span className="text-3xl font-black text-slate-900">{rooms.bedrooms}</span>
                          <button onClick={() => updateRooms('bedrooms', 1)} className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200"><Plus className="w-5 h-5" /></button>
                        </div>
                      </div>
                      <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl border border-slate-200">
                        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Bathrooms</h3>
                        <div className="flex items-center justify-between">
                          <button onClick={() => updateRooms('bathrooms', -1)} className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200"><Minus className="w-5 h-5" /></button>
                          <span className="text-3xl font-black text-slate-900">{rooms.bathrooms}</span>
                          <button onClick={() => updateRooms('bathrooms', 1)} className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200"><Plus className="w-5 h-5" /></button>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-4">
                      <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Address</h3>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input
                          type="text"
                          placeholder="Enter your home address"
                          className="w-full h-14 pl-12 pr-4 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep >= 2 && (
                  <motion.div
                    key="step-final"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex flex-col gap-6 items-center justify-center py-12 text-center"
                  >
                    <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                      <CheckCircle className="w-12 h-12" />
                    </div>
                    <h2 className="text-3xl font-black text-slate-900">Ready to confirm?</h2>
                    <p className="text-slate-500 max-w-[400px]">Review your booking details on the right and proceed to secure your professional cleaner.</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex items-center justify-between mt-12 pt-8 border-t border-slate-100">
                <button
                  onClick={prevStep}
                  disabled={currentStep === 0}
                  className={`flex items-center gap-2 font-bold transition-colors ${
                    currentStep === 0 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ArrowLeft className="w-5 h-5" /> Back
                </button>
                <button
                  onClick={nextStep}
                  className="flex items-center gap-2 h-14 px-10 bg-primary text-white font-bold rounded-xl shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform"
                >
                  {currentStep === STEPS.length - 1 ? 'Confirm Booking' : 'Continue'}
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sticky top-24">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Booking Summary</h3>
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Service</span>
                    <span className="text-slate-900 font-bold">{SERVICES.find(s => s.id === selectedService)?.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Size</span>
                    <span className="text-slate-900 font-bold">{rooms.bedrooms}BR, {rooms.bathrooms}BA</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Frequency</span>
                    <span className="text-slate-900 font-bold">One-time</span>
                  </div>
                  <div className="h-px bg-slate-100 my-2" />
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Subtotal</span>
                    <span className="text-slate-900 font-bold">${SERVICES.find(s => s.id === selectedService)?.price}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Eco-Supplies</span>
                    <span className="text-slate-900 font-bold">$15.00</span>
                  </div>
                  <div className="h-px bg-slate-100 my-2" />
                  <div className="flex justify-between items-end">
                    <span className="text-slate-900 font-bold">Total</span>
                    <span className="text-3xl font-black text-primary">${(SERVICES.find(s => s.id === selectedService)?.price || 0) + 15}</span>
                  </div>
                </div>
                <div className="mt-8 p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 mt-0.5" />
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Your payment is protected by our <span className="font-bold text-slate-700">Satisfaction Guarantee</span>. We only release funds after the job is done.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
