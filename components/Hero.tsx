
import React from 'react';

interface HeroProps {
  onStartUpload: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStartUpload }) => {
  return (
    <section className="relative w-full pt-4 lg:pt-12">
      {/* 
        SPLIT-GRID ARCHITECTURE 
        - Laptop (lg+): 2 Columns (Text Left, Image Right)
        - Mobile/Tablet: Single Column (Stacked Centered)
      */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* ================= LEFT CONTENT BLOCK ================= */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8 animate-fadeIn order-1">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900 text-indigo-700 dark:text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em]">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
              AI-Powered Financial OCR
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl xl:text-[6.5rem] font-black text-slate-900 dark:text-white leading-[1.05] lg:leading-[0.9] tracking-tight">
              Smarter data from <br className="hidden sm:block" />
              <span className="text-indigo-600 dark:text-indigo-500">Statements.</span>
            </h1>

            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-xl font-medium leading-relaxed">
              Transform any bank statement PDF into audit-ready, structured ledgers. 
              Precision extraction and analysis for professional financial teams.
            </p>
          </div>

          <div className="w-full sm:w-auto">
            <button
              onClick={onStartUpload}
              className="w-full sm:w-80 px-10 py-5 bg-[#0F172A] dark:bg-indigo-600 text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl hover:bg-slate-800 dark:hover:bg-indigo-500 transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-4"
            >
              Start Upload &rarr;
            </button>
          </div>

          {/* Alignment Sync: Horizontal rule and trust markers */}
          <div className="flex items-center gap-4 pt-8 border-t border-slate-100 dark:border-slate-800 w-full max-w-md justify-center lg:justify-start">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-navy-900 bg-slate-200 overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=audit${i + 50}`} alt="User" />
                </div>
              ))}
            </div>
            <p className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Trusted by 2k+ Financial Auditors</p>
          </div>
        </div>

        {/* ================= RIGHT IMAGE BLOCK ================= */}
        <div className="relative w-full flex justify-center lg:justify-end animate-fadeIn order-2">
          <div className="relative w-full max-w-xl lg:max-w-none">
            {/* Visual background glow effect */}
            <div className="absolute -inset-10 bg-indigo-500/10 blur-[100px] rounded-full opacity-60 dark:opacity-20 pointer-events-none"></div>
            
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-[8px] border-white dark:border-slate-800 group transition-all hover:scale-[1.01]">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1400"
                alt="AI Financial Analysis Interface"
                className="w-full aspect-[4/3] object-cover"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 hidden md:block">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-white text-[10px] font-black uppercase tracking-widest">Live Document Parsing Active</p>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                </div>
                <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                   <div className="h-full bg-emerald-400 w-4/5 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
