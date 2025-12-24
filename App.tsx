
import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import FileUploader from './components/FileUploader';
import HowItWorks from './components/HowItWorks';
import Basics from './components/Basics';
import Calculator from './components/Calculator';
import DividerSection from './components/DividerSection';
import TransactionTable from './components/TransactionTable';
import { Transaction, FileData, TransactionCategory } from './types';
import { extractTransactions, parseCsvToTransactions } from './services/geminiService';

const App: React.FC = () => {
  const [view, setView] = useState<'hero' | 'upload' | 'dashboard'>('hero');
  const [isProcessing, setIsProcessing] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[] | null>(null);
  const [rawCsv, setRawCsv] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [selectedSum, setSelectedSum] = useState(0);
  const [isCalculatorModalOpen, setIsCalculatorModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Synchronize Dark Mode state
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Lock scroll when mobile menu is active
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const handleClear = () => setSelectedSum(0);

  const navigateTo = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    if (view !== 'hero') setView('hero');
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleExtraction = async (files: FileData[]) => {
    if (files.length === 0) return;
    setIsProcessing(true);
    try {
      const csvData = await extractTransactions(files);
      setRawCsv(csvData);
      const parsed = parseCsvToTransactions(csvData);
      setTransactions(parsed);
      setView('dashboard');
    } catch {
      setError('Technical error during parsing. Please check your document.');
    } finally {
      setIsProcessing(false);
    }
  };

  const reset = () => {
    setTransactions(null);
    setRawCsv('');
    setView('hero');
    setError(null);
    setIsMobileMenuOpen(false);
  };

  const extractedTotal = transactions?.reduce((acc, t) => acc + t.amount, 0) || 0;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-navy-950 transition-colors duration-300">
      {/* 
        PREMIUM NAVBAR
        Logic: 
        - Laptop (lg+): Show Links + Toggle. Hide Hamburger.
        - Mobile/Tablet: Hide Links. Show Toggle + Hamburger.
      */}
      <nav className="sticky top-0 z-[100] h-20 glass px-6 lg:px-12 flex items-center justify-between">
        
        {/* LOGO */}
        <div className="flex items-center gap-3 cursor-pointer group shrink-0" onClick={reset}>
          <div className="w-10 h-10 bg-slate-900 dark:bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl transition-all group-hover:rotate-6 shadow-xl">
            K
          </div>
          <span className="text-xl font-black tracking-tighter text-slate-900 dark:text-white">Krimance</span>
        </div>

        {/* ================= LAPTOP NAVIGATION (lg breakpoint and above) ================= */}
        <div className="hidden lg:flex items-center gap-10">
          <NavItem onClick={reset} label="Home" />
          <NavItem onClick={() => navigateTo('how-it-works-section')} label="How It Works" />
          <NavItem onClick={() => setIsCalculatorModalOpen(true)} label="Calculator" />
          <NavItem onClick={() => setView('upload')} label="Upload Statement" />
          
          <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 mx-2" />
          
          {/* Toggle is ALWAYS visible on Laptop */}
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-indigo-600 transition-all"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? '🌞' : '🌙'}
          </button>

          <button
            onClick={() => navigateTo('basics-section')}
            className="px-6 py-2.5 bg-slate-900 dark:bg-white dark:text-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-indigo-500/10"
          >
            See Basics
          </button>
        </div>

        {/* ================= MOBILE/TABLET CONTROLS (strictly hidden on lg) ================= */}
        <div className="flex lg:hidden items-center gap-3">
          {/* Toggle is ALWAYS visible on Mobile */}
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
          >
            {isDarkMode ? '🌞' : '🌙'}
          </button>
          
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-3 bg-slate-900 dark:bg-indigo-600 text-white rounded-xl shadow-lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              {isMobileMenuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <>
                  <path d="M3 12h18" />
                  <path d="M3 6h18" />
                  <path d="M3 18h18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* MOBILE FULL-SCREEN OVERLAY */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[150] bg-white dark:bg-navy-950 flex flex-col p-8 animate-fadeIn lg:hidden">
          <div className="flex justify-between items-center mb-12">
            <div className="w-10 h-10 bg-slate-900 dark:bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl">K</div>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl">
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="flex flex-col gap-8">
            <MobileNavItem onClick={reset} label="Home" />
            <MobileNavItem onClick={() => navigateTo('how-it-works-section')} label="Process Flow" />
            <MobileNavItem onClick={() => navigateTo('basics-section')} label="Basics Guide" />
            <MobileNavItem onClick={() => { setIsCalculatorModalOpen(true); setIsMobileMenuOpen(false); }} label="Calculator" />
            <MobileNavItem onClick={() => { setView('upload'); setIsMobileMenuOpen(false); }} label="Upload Statement" />
          </div>
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-grow w-full max-w-[1440px] mx-auto px-6 lg:px-12 py-8">
        {error && (
          <div className="mb-10 p-5 bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900 rounded-2xl text-rose-800 dark:text-rose-200 flex items-center gap-4 animate-fadeIn">
            <div className="w-8 h-8 bg-rose-500 text-white rounded-full flex items-center justify-center shrink-0 font-bold">!</div>
            <span className="text-sm font-bold">{error}</span>
          </div>
        )}

        {view === 'hero' && (
          <div className="space-y-16 lg:space-y-24">
            <Hero onStartUpload={() => setView('upload')} />
            <DividerSection />
            <HowItWorks />
            <Basics />
          </div>
        )}

        {view === 'upload' && (
          <div className="py-12 flex justify-center">
            <FileUploader onFilesSelected={handleExtraction} isProcessing={isProcessing} />
          </div>
        )}

        {view === 'dashboard' && transactions && (
          <div className="space-y-12 animate-fadeIn pt-4">
            <Dashboard 
              transactions={transactions} 
              onDownloadCsv={() => {}} 
              onReset={reset} 
            />
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-3 order-2 lg:order-1">
                <TransactionTable 
                  transactions={transactions} 
                  onSelectionChange={setSelectedSum} 
                  onUpdateCategory={(idx, cat) => {
                    const next = [...transactions];
                    next[idx].category = cat;
                    setTransactions(next);
                  }}
                />
              </div>
              <div className="lg:col-span-1 order-1 lg:order-2">
                <Calculator
                  selectedTotal={selectedSum}
                  extractedTotal={extractedTotal}
                  onClear={handleClear}
                  onClose={() => setView('dashboard')}
                  inline={true}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER SECTION: Guaranteed visibility */}
      <footer className="w-full bg-slate-900 dark:bg-navy-950 py-16 px-6 lg:px-12 mt-20 border-t border-slate-800">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
          <div className="space-y-4">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-10 h-10 bg-white text-slate-900 rounded-xl flex items-center justify-center font-black text-xl shadow-xl">K</div>
              <span className="text-white font-black uppercase tracking-widest text-sm">Krimance Intelligence</span>
            </div>
            <p className="text-slate-500 text-xs max-w-xs leading-relaxed">Precision OCR and AI intelligence for the global financial professional.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <button onClick={reset} className="hover:text-white transition-colors">Home</button>
            <button onClick={() => navigateTo('how-it-works-section')} className="hover:text-white transition-colors">Process</button>
            <button onClick={() => navigateTo('basics-section')} className="hover:text-white transition-colors">Basics Guide</button>
            <button onClick={() => setIsCalculatorModalOpen(true)} className="hover:text-white transition-colors">Assistant</button>
          </div>
          <p className="text-[10px] font-black text-slate-700 uppercase tracking-widest">© 2025 Krimance Intelligence</p>
        </div>
      </footer>

      {/* CALCULATOR MODAL */}
      {isCalculatorModalOpen && (
        <div className="fixed inset-0 z-[200] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setIsCalculatorModalOpen(false)}>
          <div className="w-full max-w-md animate-fadeIn" onClick={e => e.stopPropagation()}>
            <Calculator 
              selectedTotal={selectedSum} 
              extractedTotal={extractedTotal} 
              onClear={handleClear} 
              onClose={() => setIsCalculatorModalOpen(false)} 
            />
          </div>
        </div>
      )}
    </div>
  );
};

const NavItem = ({ onClick, label }: { onClick: () => void; label: string }) => (
  <button onClick={onClick} className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
    {label}
  </button>
);

const MobileNavItem = ({ onClick, label }: { onClick: () => void; label: string }) => (
  <button 
    onClick={onClick} 
    className="text-2xl font-black text-slate-900 dark:text-white text-left hover:text-indigo-600 transition-all border-b border-slate-100 dark:border-slate-800 pb-4"
  >
    {label}
  </button>
);

export default App;
