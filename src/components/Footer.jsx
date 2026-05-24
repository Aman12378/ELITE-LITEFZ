import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-zinc-900 pt-16 pb-8 px-6 md:px-12 w-full font-sans tracking-wide">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6 mb-12">
        
        {/* COLUMN 1: BRAND LOGO & SOCIALS */}
        <div className="space-y-6">
          <div className="text-2xl font-black tracking-wider uppercase">
            G<span className="text-amber-500">M</span> <span className="text-sm font-light text-zinc-400">ELITE</span>
          </div>
          <p className="text-zinc-500 text-xs md:text-sm leading-relaxed max-w-xs">
            Elite Liftz is a champ in providing its users with absolutely everything a fitness or gym site needs.
          </p>
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase tracking-[0.2em]">Our Socials</h4>
            <div className="flex space-x-4 text-zinc-400 text-sm">
              <a href="#twitter" className="hover:text-amber-500 transition-colors">Twitter</a>
              <a href="#instagram" className="hover:text-amber-500 transition-colors">Instagram</a>
              <a href="#facebook" className="hover:text-amber-500 transition-colors">Facebook</a>
            </div>
          </div>
        </div>

        {/* COLUMN 2: BLOG POSTS / LATEST NEWS */}
        <div className="space-y-4">
          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white">Blog Posts</h3>
          <div className="space-y-4 text-xs">
            <div className="space-y-1">
              <a href="#blog1" className="font-bold hover:text-amber-500 transition-colors uppercase block leading-snug">
                Your future is created by what you do today, not tomorrow.
              </a>
              <span className="text-zinc-600 text-[10px] uppercase font-semibold">June 18, 2026</span>
            </div>
            <div className="space-y-1">
              <a href="#blog2" className="font-bold hover:text-amber-500 transition-colors uppercase block leading-snug">
                10 tips how to prepare meals fast and easy.
              </a>
              <span className="text-zinc-600 text-[10px] uppercase font-semibold">June 21, 2026</span>
            </div>
          </div>
        </div>

        {/* COLUMN 3: LOCATION DETAILS (Manually Editable) */}
       {/* COLUMN 3: DETAILED HIGH-END WORLD MAP WITH DUMBBELL PIN */}
<div className="space-y-4">
  <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white">
    Locations
  </h3>
  
  {/* Map Container Wrap */}
  <div className="w-full max-w-[280px] bg-zinc-950 p-3 rounded-sm border border-zinc-900 relative group overflow-hidden shadow-2xl">
    
    {/* High-Fidelity Detailed World Map SVG Outlines */}
    <svg 
      viewBox="0 0 1008 651" 
      className="w-full h-auto fill-none stroke-zinc-800 stroke-[2] opacity-40 group-hover:stroke-zinc-700 group-hover:opacity-60 transition-all duration-500"
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      {/* North America */}
      <path d="M51,61 l32,-14 l40,15 l20,54 l-35,33 l-44,22 l-42,-25 l12,-52 l-12,-41 l29,6 Z M116,155 l32,-28 l54,34 l-12,56 l-42,35 l-46,-32 Z" />
      {/* South America */}
      <path d="M152,310 l44,22 l43,36 l-11,82 l-36,74 l-26,-2 l-28,-112 l14,-100 Z" />
      {/* Greenland */}
      <path d="M260,15 l74,12 l-11,62 l-75,-22 Z" />
      {/* Africa */}
      <path d="M374,272 l81,-38 l46,24 l34,56 l-25,74 l-43,66 l-37,-8 l-40,-92 l-16,-82 Z" />
      {/* Europe & North Asia Mainland */}
      <path d="M360,172 l72,-68 l110,-42 l202,-4 l52,54 l-36,122 l-62,50 l-92,-16 l-98,-78 l-78,8 l-64,-18 Z" />
      {/* Middle East & Southern Asia (India) */}
      <path d="M494,204 l96,-26 l54,42 l-34,46 l-42,-12 l-32,32 l-22,-44 l-20,-38 Z" />
      {/* Australia */}
      <path d="M690,410 l84,-18 l22,58 l-72,38 l-48,-36 Z" />
      {/* Premium Tech Grid Accents */}
      <line x1="0" y1="325" x2="1008" y2="325" strokeDasharray="5,10" className="stroke-zinc-900 stroke-[1]" />
      <line x1="504" y1="0" x2="504" y2="651" strokeDasharray="5,10" className="stroke-zinc-900 stroke-[1]" />
    </svg>

    {/* ─── DUMBBELL LOCATION PIN (Geographically Locked Near India/Asia) ─── */}
    {/* Tip: Adjust top-[38%] and left-[56%] to shift your pin point anywhere on the map grid */}
    <div className="absolute top-[38%] left-[56%] transform -translate-x-1/2 -translate-y-1/2 z-10">
      
      {/* Continuous Glow Radar Pulse Effect */}
      <span className="absolute -inset-3 rounded-full bg-amber-500/30 animate-ping duration-1000"></span>
      <span className="absolute -inset-1.5 rounded-full bg-amber-500/20 animate-pulse"></span>
      
      {/* The Sharp Dumbbell Vector Badge */}
      <div className="relative text-amber-500 bg-black/80 p-1.5 rounded-full border border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.6)] hover:scale-125 hover:text-white hover:border-white transition-all duration-300 cursor-pointer group/pin">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="currentColor" 
          className="w-4 h-4 transform rotate-45 transition-transform group-hover/pin:rotate-90"
        >
          {/* Solid 4K Dumbbell Matrix Path */}
          <path d="M4 9h2v6H4V9zm12 0h2v6h-2V9zM2 10h2v4H2v-4zm18 0h2v4h-2v-4zM7 11h10v2H7v-2zm-1-2h1v6H6V9zm11 0h1v6h-1V9z" />
        </svg>
      </div>
    </div>

  </div>

  {/* Editable Location Address Text Block */}
  <div className="text-xs text-zinc-400 space-y-1 leading-relaxed pt-1">
    <p className="font-bold text-white text-sm tracking-wide">Main Training Hub</p>
    <p>Plot No. 45, Knowledge Park III,</p>
    <p>Greater Noida, Gautam Budh Nagar,</p>
    <p>Uttar Pradesh, Pin - 201310</p>
  </div>
</div>

        {/* COLUMN 4: WORKING HOURS */}
        <div className="space-y-4">
          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white">Working Hours</h3>
          <div className="text-xs text-zinc-400 space-y-3">
            <div className="flex justify-between border-b border-zinc-900 pb-1">
              <span>Monday – Friday:</span>
              <span className="text-white font-mono">07:00 – 21:00</span>
            </div>
            <div className="flex justify-between border-b border-zinc-900 pb-1">
              <span>Saturday:</span>
              <span className="text-white font-mono">07:00 – 16:00</span>
            </div>
            <div className="flex justify-between pb-1">
              <span>Sunday:</span>
              <span className="text-amber-500 font-bold uppercase tracking-wider text-[10px]">Closed</span>
            </div>
            <div className="pt-2">
              <a href="#more" className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 hover:text-amber-500 flex items-center transition-all group">
                More Here 
                <span className="transform translate-x-1 group-hover:translate-x-2 transition-transform duration-200 ml-1">→</span>
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* FOOTER BOTTOM BAR */}
      <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-center items-center text-[10px] text-zinc-600 font-bold tracking-widest uppercase">
        <p>© 2026 Qode Interactive, All Rights Reserved</p>
      </div>
    </footer>
  );
}