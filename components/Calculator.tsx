
import React, { useState } from 'react';

interface CalculatorProps {
  selectedTotal: number;
  extractedTotal: number;
  onClear: () => void;
  onClose: () => void;
  inline?: boolean;
}

const Calculator: React.FC<CalculatorProps> = ({ selectedTotal, extractedTotal, onClear, onClose, inline = false }) => {
  const [expression, setExpression] = useState('0');
  const [isCalculated, setIsCalculated] = useState(false);

  const difference = extractedTotal - selectedTotal;
  const isMatched = Math.abs(difference) < 0.01 && extractedTotal !== 0;

  const handleDigit = (d: string) => {
    if (expression === '0' || isCalculated) {
      setExpression(d);
      setIsCalculated(false);
    } else {
      setExpression(prev => prev + d);
    }
  };

  const handleOp = (op: string) => {
    setIsCalculated(false);
    setExpression(prev => prev + ` ${op} `);
  };

  const calculate = () => {
    try {
      const result = eval(expression.replace(/[^0-9+\-*/. ]/g, ''));
      setExpression(Number.isFinite(result) ? result.toString() : 'Error');
      setIsCalculated(true);
    } catch {
      setExpression('Error');
    }
  };

  return (
    <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col ${inline ? 'w-full h-full' : 'w-full max-w-md'}`}>
      <div className="p-6 lg:p-8 space-y-6">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Assistant</span>
          {!inline && (
            <button onClick={onClose} className="w-8 h-8 rounded-full bg-slate-900 dark:bg-slate-800 text-white flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          )}
        </div>

        <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800">
          <div className="text-right text-indigo-400/30 text-[9px] uppercase tracking-widest font-black">Result Display</div>
          <div className="text-right font-mono text-3xl font-black text-white truncate">{expression}</div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {['7','8','9','/','4','5','6','*','1','2','3','-','C','0','=','+'].map(btn => (
            <button
              key={btn}
              onClick={() => {
                if (btn === 'C') { setExpression('0'); onClear(); }
                else if (btn === '=') calculate();
                else if (['+','-','*','/'].includes(btn)) handleOp(btn);
                else handleDigit(btn);
              }}
              className={`h-12 rounded-xl text-sm font-black transition-all ${
                btn === '=' ? 'bg-indigo-600 text-white' : 
                btn === 'C' ? 'bg-rose-500/10 text-rose-500' : 
                'bg-slate-50 dark:bg-slate-800 dark:text-white'
              }`}
            >
              {btn}
            </button>
          ))}
        </div>

        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <div className="flex justify-between text-[11px] font-bold text-slate-400">
            <span>Table Selection</span>
            <span className="text-slate-900 dark:text-white font-mono">{selectedTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-[11px] font-bold text-slate-400">
            <span>Statement Total</span>
            <span className="text-slate-900 dark:text-white font-mono">{extractedTotal.toFixed(2)}</span>
          </div>
          <div className={`p-4 rounded-xl text-center text-xs font-black uppercase tracking-widest ${isMatched ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600' : 'bg-amber-50 dark:bg-amber-950/20 text-amber-600'}`}>
            {isMatched ? 'Balanced ✅' : `Diff: ${difference.toFixed(2)}`}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
