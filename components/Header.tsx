
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="p-6 pb-2 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <div>
          <h1 className="text-lg font-black text-slate-900 tracking-tight leading-none">WorkWell</h1>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Healthy Working</p>
        </div>
      </div>
      <div className="flex -space-x-2">
        <img className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" src="https://picsum.photos/100/100?random=1" alt="avatar" />
      </div>
    </header>
  );
};

export default Header;
