
import React from 'react';

const steps = [
  {
    title: "Upload Statement",
    desc: "You upload a PDF or image of your bank statement safely from your computer.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
  },
  {
    title: "Document Analysis",
    desc: "Our system reads the statement and understands each transaction automatically.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
  },
  {
    title: "Structured Ledger",
    desc: "Transactions are cleaned and arranged into a simple, easy-to-read financial table.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
  },
  {
    title: "Verify & Review",
    desc: "You can see the table, check totals, and use the calculator to verify balances.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
  },
  {
    title: "Export Results",
    desc: "Download the verified data as a clean CSV file for your audits or accounting software.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works-section" className="py-20 scroll-mt-24 relative overflow-hidden">
      {/* Decorative Parallax Layers */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none opacity-20">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-200 dark:bg-indigo-900/30 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-slate-200 dark:bg-slate-800/30 rounded-full blur-[80px]"></div>
      </div>

      <div className="text-center mb-16 space-y-6 flex flex-col items-center">
        <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl mb-2">
           <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
             <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
             <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
           </svg>
        </div>
        {/* Fixed Dark Mode Visibility */}
        <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">How Krimance Works</h2>
        <p className="text-slate-500 dark:text-slate-300 max-w-2xl mx-auto text-lg font-medium leading-relaxed">
          A premium, human-centric document analysis pipeline.
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 relative z-10">
        {steps.map((step, i) => (
          <div key={i} className="space-y-6 text-center group">
            <div className="w-20 h-20 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-indigo-600 dark:text-indigo-400 rounded-3xl flex items-center justify-center mx-auto transition-all shadow-sm group-hover:shadow-2xl group-hover:-translate-y-2 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/50">
              {step.icon}
            </div>
            <div className="space-y-2">
              <h3 className="font-black text-slate-900 dark:text-white text-base leading-tight uppercase tracking-tight">{step.title}</h3>
              <p className="text-[13px] text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
