
import React from 'react';

const Basics: React.FC = () => {
  return (
    <section id="basics-section" className="py-20 scroll-mt-24 relative overflow-hidden">
      <div className="w-full">
        {/* HEADER */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-6 animate-fadeIn px-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900 text-indigo-700 dark:text-indigo-400 text-[9px] font-black uppercase tracking-[0.2em]">
            Financial Education
          </div>
          <h2 className="text-4xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">
            Intelligence <br />
            <span className="text-indigo-600">Basics.</span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 font-medium">
            Essential concepts for auditing and verifying automated financial outputs.
          </p>
        </div>

        {/* CARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <BasicCard num="01" title="OCR Precision" desc="Converts document images into structured digital rows for precise categorization." />
          <BasicCard num="02" title="Debit & Credit" desc="Identifies outflows and inflows automatically to ensure clean ledger balance views." />
          <BasicCard num="03" title="Data Fidelity" desc="Maintains original statement narrations to ensure 100% accuracy from file to CSV." />
          <BasicCard num="04" title="Running Balance" desc="Calculates real-time sums to detect missing or corrupted statement rows instantly." />
          <BasicCard num="05" title="Normalization" desc="Unifies diverse bank formats into a single audit-ready format compatible with all tools." />
          <BasicCard num="06" title="Privacy Guard" desc="Documents are never stored permanently; processed in volatile memory and purged." />
        </div>

        {/* SECURITY RIBBON - Slim & Wide on Laptops */}
        <div className="mt-16 w-full bg-[#0F172A] dark:bg-indigo-950/40 rounded-[2.5rem] border border-slate-800 shadow-2xl flex flex-col lg:flex-row overflow-hidden relative min-h-[180px]">
          <div className="p-8 lg:p-14 flex flex-col justify-center gap-6 lg:w-[70%] z-10">
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
              </div>
              <div>
                <h4 className="text-white font-black text-xl uppercase tracking-tight">Security Protocol</h4>
                <div className="mt-1 flex flex-wrap gap-2">
                  <span className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[8px] font-black rounded">SOC2</span>
                  <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[8px] font-black rounded">GDPR</span>
                  <span className="px-2 py-0.5 bg-slate-500/10 border border-slate-500/20 text-slate-500 text-[8px] font-black rounded">AES-256</span>
                </div>
              </div>
            </div>
            <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-3xl">
              Strict <span className="text-white">Zero-Retention Environment</span>. Documents are held in volatile memory and purged permanently upon session end. No data storage, no logs.
            </p>
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Encrypted Transit · Secure Compute</p>
            </div>
          </div>

          <div className="hidden lg:block lg:w-[30%] relative">
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0F172A] to-transparent z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800" 
              className="w-full h-full object-cover grayscale opacity-20" 
              alt="Secure Infrastructure" 
            />
          </div>
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-indigo-600 via-indigo-400 to-transparent opacity-50"></div>
        </div>
      </div>
    </section>
  );
};

const BasicCard = ({ num, title, desc }: { num: string, title: string, desc: string }) => (
  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-[2rem] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group">
    <div className="flex items-center gap-4 mb-5">
      <span className="text-[11px] font-black text-indigo-500 bg-indigo-50 dark:bg-indigo-950/50 w-8 h-8 rounded-lg flex items-center justify-center">{num}</span>
      <h3 className="text-[13px] font-black text-slate-900 dark:text-white uppercase tracking-widest">{title}</h3>
    </div>
    <p className="text-[13px] text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{desc}</p>
  </div>
);

export default Basics;
