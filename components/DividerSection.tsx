import React from 'react';

const DividerSection: React.FC = () => {
  return (
    <div className="w-full py-12">
      <div className="relative h-64 lg:h-80 w-full overflow-hidden rounded-[3rem] shadow-sm border border-slate-100 bg-white">
        <img 
          src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=2000" 
          alt="Financial data analysis backdrop"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-transparent to-white/80"></div>
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="w-24 h-1 bg-indigo-600/20 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default DividerSection;