import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, Leaf, MousePointer2, ArrowRight, Send } from 'lucide-react';
import Layout from '../components/Layout';
import { motion } from 'motion/react';

export default function LandingPage() {
  const services = [
    { title: 'Hourly Cleaning', desc: 'Flexible on-demand help', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDf9WT6gC51Xd4QyQkHJtBzL1vEF6W1cYKMnCDDIz8CDUEVIEJyljvYu6kpCj6YIZBYtt_Ok5XE-iOyqVHNNi03fnf68mUhSRb2pVj_iPUBOS2PKjUGC6RGyaWphZFC6bSn7wTMpK1UYUV5RcGzjSrrCedskg6y5suzw5XfZsl4AFumQBm0iEfzOpZSfkIvbQROSipL2k9r6kz9bvcixWJLX4-a8iJqvCb9Rpv8ScPIs99KQiSjCRY-pnkAffpCdIsRIMstLvSYN3I' },
    { title: 'Deep Clean', desc: 'Intense detailing', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVjtqs3FUQLqc7fQASQwhAujwT-2OszRKw8Kwzb30U97rPEQ-n8z8QgkmFaqokuFeZrJtg3cyeOBruHKOSr-E1uNC7cU3w5IsZrxebTaSFmupyw9sbrlgSGZOfs2HpdkImjG_Yoae6WbiDvWRDCN9S7JABabMO8vVMTbBOCTy53Fvu9A59NPcU0xER8Erzzg08xZ7FzOlyUowa8cvbV1OXTsTI53IJ4e1lOoFmb1fWA2VQY-YjQZuVCgRCrfxC90J-l-H76u_ov4U' },
    { title: 'Subscription', desc: 'Recurring weekly visits', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsUpEotsFiCYozsmdjQ-FnUuzeP_w5IagWfIXLvyWKgDq0LmErjWZmcaljW_-tFYl0vZFOdXSr1P0_NWy6xCfjIDd65wFY3hKnznGFpEMw9Ie4Vlag4-erVoVByq1kn4DRzGqBJXqrZW8bRzL47sYA220RcZxyHa6cu_flvmBBEpe7AOLxIMhdurcRulzQ4HsJlVAqXMC0fXAaazyNC5cOnZYEXq2qmug3mem2e5HpQ1_M1s8K9kDw_ass4MhUuZHqbq13jFo4IGo' },
    { title: 'Laundry Service', desc: 'Wash, dry & fold', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtQQXXrgD5e0cbF2FdaDvVGC9zVnejf339_ikhVCLzXvlk26oAOi03NoCOAm5V3c0lVYc8BLMIbQx_-cuXnryI2Rb1Wa7LKZ7N4z-mJQFBi-Y2LlwXaQt5XDCjTfqmbborqy_5fpcnPHwoxnbK-bMXIXpL_m7doa7i31mn9p5zOTAL7J1ADayPy3ohVIFm3LTP304sSXGY_gr-kWP619AnHsLEbBuWr9yK8VNdPy4mw85J3z9bEZRPPk715xQXWgoaQhaaBwi1BUU' },
    { title: 'Fridge Cleaning', desc: 'Sanitized & organized', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCG0afuh-F6pHLzRD1fhJOkoiNeYJwdXIAXaowopF-7yZRNOD_ZVKz2xSCOYEIaNJX9kkGhWtr9OYH908CicPLuzJql8Bpcnnitkf59tMmJlxJyB1iUEo7ZG4GSTvN38pBFEfMpoGl_lfJfd5b3cwRflgfQqppW3PtWvqa-sV6-ShPFiFDRE7zlJLG27V9OOQeR2USsKDfw48cGlkRFwRGEdlDOVaXuf8holD0foyDTgYFy1qeBQ1TAIfUk2ZgqQZgODrHFExMA8kI' },
  ];

  return (
    <Layout>
      <section className="px-4 md:px-10 py-16 md:py-24 max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-8 flex-1"
          >
            <div className="flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider w-fit">
                <ShieldCheck className="w-4 h-4" />
                Eco-Friendly Services
              </div>
              <h1 className="text-slate-900 text-5xl md:text-6xl font-black leading-[1.1] tracking-tight">
                Professional House Cleaning <span className="text-primary">Made Easy</span>
              </h1>
              <p className="text-slate-600 text-lg md:text-xl font-normal leading-relaxed max-w-[600px]">
                Book a trusted, vetted cleaner in under 60 seconds. Enjoy a spotless home with our guaranteed satisfaction and flexible scheduling.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/booking" className="flex min-w-[180px] items-center justify-center rounded-xl h-14 px-6 bg-primary text-white text-lg font-bold shadow-xl shadow-primary/30 hover:scale-[1.02] transition-transform">
                Book Now
              </Link>
              <button className="flex min-w-[180px] items-center justify-center rounded-xl h-14 px-6 bg-white text-slate-900 border border-slate-200 text-lg font-bold hover:bg-slate-50 transition-colors">
                View Pricing
              </button>
            </div>
            <div className="flex items-center gap-4 text-slate-500 text-sm">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <p>Joined by 10,000+ happy homeowners</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 w-full max-w-[600px]"
          >
            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnRhqGcujO16-zGZXisBe3qzlpoeLcJ9hmAq0lFika3aaP5Hhf_nKVjqRlKgu_xUFjofqLMZEk5Sy_YNPmWzbJE2VLYzHm4KmU2HbtqXhXyKSwqNwHFAwoEIC0G0ihfSRzDPlY5DbwxURU8dbk27YFZ1UMdbYYR_apnPsAF6Z-hUGCfXWQ_zRS1mUzojjGWPJCJbvx2QaqlkckYjTuYL_EcZK99LYTcht1Kk7NztQrpbye2UEDqdoraW0sWk3Iu9z4sxRSR9WQj_U" 
                alt="Modern Living Room" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl flex items-center gap-4 shadow-lg border border-white/20">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-900 font-bold text-sm">Next Slot Available</p>
                  <p className="text-slate-500 text-xs">Today at 2:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="flex flex-col gap-3">
              <h2 className="text-slate-900 text-3xl font-bold tracking-tight">Our Cleaning Services</h2>
              <p className="text-slate-600">Tailored solutions for every corner of your home.</p>
            </div>
            <button className="text-primary font-bold flex items-center gap-2 hover:underline">
              Explore all services <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {services.map((service) => (
              <div key={service.title} className="group flex flex-col gap-4 p-4 rounded-2xl border border-slate-100 hover:border-primary/30 hover:shadow-xl transition-all bg-slate-50/50">
                <div className="w-full aspect-square rounded-xl overflow-hidden bg-slate-200">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-slate-900 text-lg font-bold">{service.title}</h3>
                  <p className="text-slate-500 text-sm">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 md:px-10">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4 text-center max-w-[800px] mx-auto">
            <h2 className="text-slate-900 text-4xl font-black leading-tight">Why Choose Clean Now?</h2>
            <p className="text-slate-600 text-lg">We combine modern technology with professional hospitality to give you the ultimate cleaning experience.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-8 hover:shadow-2xl hover:shadow-primary/5 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-slate-900 text-xl font-bold">Vetted Professionals</h3>
                <p className="text-slate-600 leading-relaxed">Every cleaner undergoes a rigorous background check, skill testing, and hospitality training before their first visit.</p>
              </div>
            </div>
            <div className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-8 hover:shadow-2xl hover:shadow-primary/5 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                <Leaf className="w-8 h-8" />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-slate-900 text-xl font-bold">Eco-Friendly Always</h3>
                <p className="text-slate-600 leading-relaxed">We only use biodegradable, non-toxic products that are safe for your family, pets, and the local environment.</p>
              </div>
            </div>
            <div className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-8 hover:shadow-2xl hover:shadow-primary/5 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <MousePointer2 className="w-8 h-8" />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-slate-900 text-xl font-bold">Instant Booking</h3>
                <p className="text-slate-600 leading-relaxed">No more phone tag. Schedule, reschedule, or cancel your booking in seconds via our website or mobile app.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="text-white max-w-[600px]">
            <h2 className="text-4xl font-black mb-4">Ready for a cleaner home?</h2>
            <p className="text-white/80 text-lg">Join thousands of happy customers who trust Clean Now for their weekly chores.</p>
          </div>
          <div className="flex gap-4">
            <Link to="/booking" className="bg-white text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-colors shadow-xl">
              Book Your Clean
            </Link>
            <button className="bg-primary/20 border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary/30 transition-colors">
              Gift a Cleaning
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 md:px-10 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3 text-white">
              <Sparkles className="w-8 h-8 text-primary" />
              <h2 className="text-xl font-bold">Clean Now</h2>
            </div>
            <p className="text-sm leading-relaxed">
              Premium on-demand cleaning services for modern urban living. We make your life easier one room at a time.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li><Link to="#" className="hover:text-primary">Regular Cleaning</Link></li>
              <li><Link to="#" className="hover:text-primary">Deep Cleaning</Link></li>
              <li><Link to="#" className="hover:text-primary">Move In/Out</Link></li>
              <li><Link to="#" className="hover:text-primary">Office Cleaning</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li><Link to="#" className="hover:text-primary">About Us</Link></li>
              <li><Link to="#" className="hover:text-primary">Careers</Link></li>
              <li><Link to="#" className="hover:text-primary">Trust & Safety</Link></li>
              <li><Link to="#" className="hover:text-primary">Support</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Stay Updated</h4>
            <p className="text-sm mb-4">Get cleaning tips and exclusive offers.</p>
            <div className="flex gap-2">
              <input className="bg-slate-800 border-none rounded-lg px-4 py-2 text-sm w-full focus:ring-2 focus:ring-primary text-white" placeholder="Email address" type="email" />
              <button className="bg-primary text-white p-2 rounded-lg"><Send className="w-4 h-4" /></button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-10 mt-16 pt-8 border-t border-slate-800 text-xs flex justify-between">
          <p>© 2024 Clean Now Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="#" className="hover:text-white">Privacy Policy</Link>
            <Link to="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </Layout>
  );
}
