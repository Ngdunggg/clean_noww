import React, { useState } from 'react';
import Layout from '../components/Layout';
import { motion, AnimatePresence } from 'motion/react';
import { User, ShieldCheck, FileText, Camera, CheckCircle, ArrowRight, ArrowLeft, Upload, Info } from 'lucide-react';

const STEPS = [
  { id: 'profile', title: 'Profile', icon: User },
  { id: 'background', title: 'Background', icon: ShieldCheck },
  { id: 'experience', title: 'Experience', icon: FileText },
  { id: 'verification', title: 'Verification', icon: Camera },
];

export default function StaffRegistration() {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, STEPS.length - 1));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4 text-center">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Join our elite cleaning squad</h1>
            <p className="text-slate-500 text-lg">Earn up to $35/hr + tips. Set your own schedule.</p>
          </div>

          <div className="flex items-center justify-between px-4">
            {STEPS.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center gap-2">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                    index <= currentStep ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 text-slate-400'
                  }`}>
                    <step.icon className="w-6 h-6" />
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${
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

          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
            <div className="p-8 md:p-12">
              <AnimatePresence mode="wait">
                {currentStep === 0 && (
                  <motion.div
                    key="step-profile"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="flex flex-col gap-8"
                  >
                    <div className="flex flex-col gap-2">
                      <h2 className="text-2xl font-bold text-slate-900">Personal Information</h2>
                      <p className="text-slate-500">Let's start with the basics to create your account.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                        <input type="text" placeholder="John Doe" className="h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                        <input type="email" placeholder="john@example.com" className="h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Phone Number</label>
                        <input type="tel" placeholder="+1 (555) 000-0000" className="h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">City</label>
                        <select className="h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent">
                          <option>New York, NY</option>
                          <option>Los Angeles, CA</option>
                          <option>Chicago, IL</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 1 && (
                  <motion.div
                    key="step-background"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="flex flex-col gap-8"
                  >
                    <div className="flex flex-col gap-2">
                      <h2 className="text-2xl font-bold text-slate-900">Background Check</h2>
                      <p className="text-slate-500">Safety is our priority. We require a standard background check.</p>
                    </div>
                    <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100 flex gap-4">
                      <Info className="w-6 h-6 text-blue-600 shrink-0" />
                      <div className="flex flex-col gap-1">
                        <p className="text-sm font-bold text-blue-900">Why do we need this?</p>
                        <p className="text-sm text-blue-700 leading-relaxed">
                          To protect our customers and maintain our reputation, all cleaners must pass a criminal record check. This process is secure and handled by a third-party partner.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col gap-4">
                      <label className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 hover:border-primary transition-colors cursor-pointer">
                        <input type="checkbox" className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary" />
                        <span className="text-sm text-slate-600">I consent to a background check and agree to the <span className="text-primary font-bold">Terms of Service</span>.</span>
                      </label>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Social Security Number (Encrypted)</label>
                        <input type="password" placeholder="XXX-XX-XXXX" className="h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent" />
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep >= 2 && (
                  <motion.div
                    key="step-final"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="flex flex-col gap-8 items-center justify-center py-8 text-center"
                  >
                    <div className="w-24 h-24 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
                      <CheckCircle className="w-14 h-14" />
                    </div>
                    <div className="flex flex-col gap-2">
                      <h2 className="text-3xl font-black text-slate-900">Almost there!</h2>
                      <p className="text-slate-500 max-w-[450px]">Upload your ID and a clear selfie to complete the verification process.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                      <button className="flex flex-col items-center justify-center gap-3 p-8 rounded-2xl border-2 border-dashed border-slate-200 hover:border-primary hover:bg-primary/5 transition-all group">
                        <Upload className="w-8 h-8 text-slate-400 group-hover:text-primary" />
                        <span className="text-sm font-bold text-slate-600">Upload Government ID</span>
                      </button>
                      <button className="flex flex-col items-center justify-center gap-3 p-8 rounded-2xl border-2 border-dashed border-slate-200 hover:border-primary hover:bg-primary/5 transition-all group">
                        <Camera className="w-8 h-8 text-slate-400 group-hover:text-primary" />
                        <span className="text-sm font-bold text-slate-600">Take a Selfie</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="px-8 py-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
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
                {currentStep === STEPS.length - 1 ? 'Submit Application' : 'Continue'}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center gap-8 text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-widest">Secure Data</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-widest">Verified Partner</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
