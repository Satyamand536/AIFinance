
import React, { useMemo } from 'react';
import { Transaction } from '../types';

interface DashboardProps {
  transactions: Transaction[];
  onDownloadCsv: () => void;
  onReset: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ transactions, onDownloadCsv, onReset }) => {
  const stats = useMemo(() => {
    return transactions.reduce(
      (acc, t) => {
        if (t.amount > 0) acc.income += t.amount;
        else acc.spending += Math.abs(t.amount);
        return acc;
      },
      { income: 0, spending: 0, count: transactions.length }
    );
  }, [transactions]);

  const netFlow = stats.income - stats.spending;

  // Simple Mini Chart logic
  const maxVal = Math.max(stats.income, stats.spending, 1);
  const incomeHeight = (stats.income / maxVal) * 100;
  const spendingHeight = (stats.spending / maxVal) * 100;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Context */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Financial Overview</h2>
          <p className="text-slate-500 font-medium mt-1">Processed document analysis for your review.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={onDownloadCsv}
            className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-800 transition-all shadow-lg active:scale-95"
            aria-label="Download transaction ledger as CSV"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Export Ledger
          </button>
          <button 
            onClick={onReset}
            className="px-6 py-2.5 bg-white border border-slate-200 text-slate-600 text-sm font-bold rounded-xl hover:bg-slate-50 transition-all"
            aria-label="Process a new bank statement"
          >
            New Document
          </button>
        </div>
      </div>

      {/* Stats and Mini Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Core Stats */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <StatCard label="Total Inflow" value={stats.income} color="text-emerald-600" prefix="+" />
          <StatCard label="Total Outflow" value={stats.spending} color="text-rose-600" prefix="-" />
          <StatCard label="Net Balance" value={netFlow} color={netFlow >= 0 ? "text-slate-900" : "text-rose-600"} prefix={netFlow >= 0 ? "+" : ""} />
        </div>

        {/* Comparison Chart */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Cashflow Ratio</p>
           <div className="flex items-end justify-center gap-6 h-24">
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 bg-emerald-500 rounded-t-lg transition-all duration-1000" style={{ height: `${incomeHeight}%` }}></div>
                <span className="text-[9px] font-black uppercase text-slate-400">IN</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 bg-rose-500 rounded-t-lg transition-all duration-1000" style={{ height: `${spendingHeight}%` }}></div>
                <span className="text-[9px] font-black uppercase text-slate-400">OUT</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, color, prefix }: { label: string, value: number, color: string, prefix: string }) => (
  <div className="bg-white border border-slate-200 p-6 rounded-2xl">
    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">{label}</p>
    <div className={`text-2xl font-black font-mono tracking-tighter ${color}`}>
      {prefix}{value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
    </div>
  </div>
);

export default Dashboard;
