
import React, { useState, useMemo } from 'react';
import { Transaction, TransactionCategory } from '../types';

interface TransactionTableProps {
  transactions: Transaction[];
  onSelectionChange: (selectedSum: number) => void;
  onUpdateCategory: (index: number, newCategory: TransactionCategory) => void;
}

const TransactionTable: React.FC<TransactionTableProps> = ({ transactions, onSelectionChange, onUpdateCategory }) => {
  const [search, setSearch] = useState('');
  const [selectedIndices, setSelectedIndices] = useState<Set<number>>(new Set());

  const filtered = useMemo(() => {
    return transactions.filter(t => 
      t.description.toLowerCase().includes(search.toLowerCase()) || 
      t.category.toLowerCase().includes(search.toLowerCase())
    );
  }, [transactions, search]);

  const toggleRow = (index: number) => {
    const next = new Set(selectedIndices);
    if (next.has(index)) next.delete(index);
    else next.add(index);
    setSelectedIndices(next);
    
    // Added explicit types for acc and idx to fix 'Type unknown cannot be used as an index type' error
    const sum = Array.from(next).reduce((acc: number, idx: number) => acc + transactions[idx].amount, 0);
    onSelectionChange(sum);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col h-[700px]">
      <div className="px-6 py-6 border-b border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-navy-950/20 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full max-w-lg">
          <input
            type="text"
            placeholder="Search records..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none dark:text-white"
          />
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </div>
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-xl">
          {filtered.length} Entries
        </span>
      </div>

      <div className="overflow-x-auto overflow-y-auto scrollbar-thin">
        <table className="w-full text-left min-w-[800px]">
          <thead className="sticky top-0 bg-white dark:bg-slate-900 z-20 shadow-sm">
            <tr className="border-b border-slate-100 dark:border-slate-800">
              <th className="w-16 px-6 py-5"></th>
              <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date</th>
              <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Description</th>
              <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
            {filtered.map((t, i) => {
              const idx = transactions.indexOf(t);
              const isSelected = selectedIndices.has(idx);
              return (
                <tr key={idx} className={`group transition-all ${isSelected ? 'bg-indigo-50/50 dark:bg-indigo-950/20' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}>
                  <td className="px-6 py-4">
                    <input type="checkbox" checked={isSelected} onChange={() => toggleRow(idx)} className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                  </td>
                  <td className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 font-mono">{t.date}</td>
                  <td className="px-6 py-4 text-sm text-slate-900 dark:text-slate-200 font-bold truncate max-w-[300px]">{t.description}</td>
                  <td className={`px-6 py-4 text-sm font-black text-right font-mono ${t.amount >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {t.amount >= 0 ? '+' : ''}{t.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;
