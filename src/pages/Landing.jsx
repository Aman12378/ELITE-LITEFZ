import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Landing({ onStart }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500); // 2.5 seconds preloader
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden relative selection:bg-amber-500 selection:text-black">
      <AnimatePresence mode="wait">
        
        {/* ================= 1. PRELOADER SCREEN ================= */}
        {isLoading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 bg-zinc-950 flex flex-col justify-center items-center z-50"
          >
            <motion.div 
              initial={{ letterSpacing: "0.2em", opacity: 0 }}
              animate={{ letterSpacing: "0.5em", opacity: 1 }}
              transition={{ duration: 1.2 }}
              className="text-4xl md:text-6xl font-black text-amber-500 tracking-widest uppercase font-mono"
            >
              ELITE<span className="text-white">LIFTZ</span>
            </motion.div>
            <div className="w-24 h-[2px] bg-zinc-800 mt-4 overflow-hidden relative">
              <motion.div 
                initial={{ left: "-100%" }}
                animate={{ left: "100%" }}
                transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                className="absolute h-full w-1/2 bg-amber-500"
              />
            </div>
          </motion.div>
        ) : (

          /* ================= 2. MAIN PREMIUM HOME LANDING ================= */
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="min-h-screen flex flex-col justify-between"
          >
            {/* ─── GLASSMORPHIC NAVBAR ─── */}
            <nav className="fixed top-0 left-0 w-full z-40 bg-zinc-950/40 backdrop-blur-md border-b border-white/5 px-6 md:px-12 py-4 flex justify-between items-center transition-all">
              {/* Logo */}
              <div className="text-xl font-black tracking-wider uppercase">
                G<span className="text-amber-500">M</span> <span className="text-sm font-light text-zinc-400">ELITE</span>
              </div>

              {/* Navigation Links */}
              <div className="hidden md:flex items-center space-x-8 text-xs font-bold tracking-[0.2em] uppercase">
                <a href="#home" className="text-amber-500 transition-colors">Home</a>
                
                {/* Pages Dropdown Trigger */}
                <div 
                  className="relative cursor-pointer group py-2"
                  onMouseEnter={() => setIsDropdownOpen(true)}
                  onMouseLeave={() => setIsDropdownOpen(false)}
                >
                  <span className="hover:text-amber-500 flex items-center transition-colors">
                    Pages 
                    <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </span>

                  {/* Dropdown Options Layout */}
                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div 
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 mt-2 w-64 bg-zinc-950/95 backdrop-blur-xl border border-white/10 p-4 rounded-sm shadow-2xl space-y-3 flex flex-col"
                      >
                        <a href="#about" className="text-zinc-400 hover:text-white transition-colors normal-case tracking-wider text-sm">About Us</a>
                        <a href="#contact" className="text-zinc-400 hover:text-white transition-colors normal-case tracking-wider text-sm">Contact Us</a>
                        <a href="#bmi" className="text-zinc-400 hover:text-white transition-colors normal-case tracking-wider text-sm">✨ BMI Calculator</a>
                        <a href="#timetable" className="text-zinc-400 hover:text-white transition-colors normal-case tracking-wider text-sm">Class Timetable</a>
                        <a href="#classes" className="text-zinc-400 hover:text-white transition-colors normal-case tracking-wider text-sm">About The Class</a>
                        <a href="#pricing" className="text-zinc-400 hover:text-white transition-colors normal-case tracking-wider text-sm">Pricing Plans</a>
                        <div className="border-t border-white/5 my-1"></div>
                        <a href="#soon" className="text-amber-500 hover:text-amber-400 transition-colors normal-case tracking-wider text-xs font-semibold">Coming Soon Page</a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <a href="#portfolio" className="hover:text-amber-500 transition-colors">Portfolio</a>
                <a href="#blog" className="hover:text-amber-500 transition-colors">Blog</a>
                <a href="#shop" className="hover:text-amber-500 transition-colors">Shop</a>
                <a href="#events" className="hover:text-amber-500 transition-colors">Events</a>
                <a href="#info" className="hover:text-amber-500 transition-colors">Info</a>
              </div>

              {/* Action Menu Trigger (Hamburger icon style) */}
              <div className="flex items-center space-x-4">
                <button className="hidden md:block border border-white/20 text-[10px] tracking-[0.2em] font-bold uppercase px-4 py-2 hover:bg-white hover:text-black transition-all">
                  Join Now
                </button>
                <div className="cursor-pointer space-y-1.5 p-1 group">
                  <span className="block w-6 h-[2px] bg-white group-hover:bg-amber-500 transition-colors"></span>
                  <span className="block w-4 h-[2px] bg-white ml-2 group-hover:bg-amber-500 transition-colors"></span>
                </div>
              </div>
            </nav>

            {/* ─── PREMIUM SPLIT GRID HERO HERO AREA ─── */}
            <div className="w-full flex-grow flex flex-col md:flex-row relative pt-16 h-screen">
              
              {/* Left Side Column - Lifter Grid */}
              <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden group">
                <div 
                  className="absolute inset-0 bg-cover bg-center grayscale contrast-120 group-hover:scale-105 transition-transform duration-700" 
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50 md:bg-gradient-to-r md:from-black md:via-transparent"></div>
              </div>

              {/* Right Side Column - Athlete Grid */}
              <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden group border-t md:border-t-0 md:border-l border-white/5">
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-70 contrast-125 saturate-150 group-hover:scale-105 transition-transform duration-700" 
                  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black md:bg-gradient-to-l md:from-black/70 md:via-transparent"></div>
              </div>

              {/* ─── TYPOGRAPHY OVERLAY (Centers over the page splits) ─── */}
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center pointer-events-none z-20 px-4">
                <motion.div 
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="space-y-2 select-none"
                >
                  <h2 className="text-3xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase font-sans text-white/90 leading-none">
                    NOT YOUR
                  </h2>
                  <h2 className="text-5xl md:text-8xl lg:text-9xl font-black tracking-normal uppercase text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-600 font-mono italic leading-none">
                    TYPICAL
                  </h2>
                  <h2 className="text-3xl md:text-7xl lg:text-8xl font-black tracking-widest uppercase text-amber-500 leading-none">
                    FITNESS
                  </h2>
                </motion.div>

                {/* Small Description and CTA */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                  className="mt-8 max-w-sm pointer-events-auto"
                >
                  <p className="text-zinc-400 text-xs tracking-wider uppercase mb-6 leading-relaxed bg-black/40 backdrop-blur-sm p-3 rounded-sm border border-white/5">
                    Premium conditioning architecture designed for those who refuse mediocrity. Break genetic boundaries.
                  </p>
                  
                  <button
                    onClick={onStart}
                    className="bg-white text-black text-xs font-black tracking-[0.3em] uppercase px-8 py-4 rounded-none hover:bg-amber-500 hover:text-black transition-all shadow-xl active:scale-95"
                  >
                    ENTER ARENA
                  </button>
                </motion.div>
              </div>

            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}