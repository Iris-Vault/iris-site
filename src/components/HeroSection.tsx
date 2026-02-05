import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Hexagon } from 'lucide-react';

// --- Mock Data for Avatars ---
// In a real app, replace these src URLs with your actual asset paths
const AVATARS = [
  "https://i.pravatar.cc/100?img=1",
  "https://i.pravatar.cc/100?img=5",
  "https://i.pravatar.cc/100?img=9",
  "https://i.pravatar.cc/100?img=12", 
  "https://i.pravatar.cc/100?img=8",
];

export default function HeroSection() {
  return (
    <div className="relative lg:px-32 w-full min-h-screen flex flex-col font-encode text-slate-50">
      {/* Navbar stays outside hero background */}
      <header className="relative z-10 w-full  mx-auto px-6 py-6 flex items-center justify-between border-[#334155] border-1">
        <div className="flex items-center gap-2">
          {/* Logo Icon */}
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-slate-950">
            <Hexagon size={20} strokeWidth={2.5} />
          </div>
          <span className="font-medium text-xl tracking-tight">IRISVAULT</span>
        </div>
        <button className="bg-white text-slate-950 px-5 py-2 rounded-md font-medium text-sm hover:bg-slate-200 transition-colors">
          JOIN WAITLIST
        </button>
      </header>

      {/* Hero Section Container with background */}
      <div className="relative flex-1 flex flex-col items-center justify-center min-h-[700px] w-full">
        {/* Background Image Layer only for hero */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/bg-roots.png" 
            alt="Ancient Tree Vault" 
            className="w-full h-full object-cover" 
          />
          {/* Gradient Overlay for readability */}
          <div className="absolute inset-0 bg-linear-to-b from-slate-950/80 via-slate-950/40 to-slate-950/90" />
        </div>

        {/* Hero Content */}
        <main className="relative z-10 w-full flex flex-col items-center justify-center text-center px-4 pb-20 mt-10">
          {/* Social Proof / Avatars */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center mb-8"
          >
            <div className="flex -space-x-3">
              {AVATARS.map((src, i) => (
                <img 
                  key={i} 
                  src={src} 
                  alt="User" 
                  className="w-10 h-10 rounded-full border-2 border-slate-900 object-cover"
                />
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-xs font-medium z-10">
                20+
              </div>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-medium tracking-tight mb-6 max-w-4xl"
          >
            Your Voice, Your Privacy, <br className="hidden md:block" />
            Your Device. Period.
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed font-normal"
          >
            The voice dictation app that never sends your data anywhere. 
            Pay once, own forever. No subscriptions.
          </motion.p>

          {/* Input & CTA Area */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full max-w-md"
          >
            <form className="relative flex items-center">
              <input 
                type="email" 
                placeholder="your@email.com" 
                className="w-full h-14 pl-6 pr-32 rounded-xl bg-slate-900/80 border border-slate-700/50 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-500/50 backdrop-blur-sm transition-all"
              />
              <button 
                type="submit"
                className="absolute right-2 top-2 bottom-2 bg-white text-slate-950 px-4 rounded-lg font-semibold text-sm hover:bg-slate-200 transition-colors flex items-center gap-2"
              >
                Join Waitlist
              </button>
            </form>
            <p className="mt-4 text-xs text-slate-500">
              Join 2,000+ others waiting for early access.
            </p>
          </motion.div>

        </main>
      </div>
    </div>
  );
}