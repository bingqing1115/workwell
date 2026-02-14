
import React, { useState } from 'react';
import { Suggestion } from '../types';

interface Props {
  suggestions: Suggestion[];
  isLoading: boolean;
  onLog: (activityTitle: string) => void;
}

const SuggestionList: React.FC<Props> = ({ suggestions, isLoading, onLog }) => {
  const [completedId, setCompletedId] = useState<string | null>(null);

  const handleComplete = (s: Suggestion) => {
    setCompletedId(s.title);
    onLog(s.title);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">放松方案推荐</h4>
        {isLoading && <span className="text-[10px] text-blue-500 animate-pulse font-bold">AI 思考中...</span>}
      </div>
      
      <div className="space-y-3">
        {suggestions.length === 0 && !isLoading && (
          <div className="p-4 text-center text-slate-400 text-sm">暂无推荐方案</div>
        )}
        
        {suggestions.map((s, idx) => (
          <div 
            key={idx}
            className={`p-4 rounded-2xl border transition-all ${completedId === s.title ? 'bg-emerald-50 border-emerald-100' : 'bg-slate-50 border-transparent hover:border-slate-200'}`}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase ${
                  s.category === 'physical' ? 'bg-orange-100 text-orange-600' :
                  s.category === 'mental' ? 'bg-purple-100 text-purple-600' :
                  s.category === 'learning' ? 'bg-blue-100 text-blue-600' :
                  'bg-green-100 text-green-600'
                }`}>
                  {s.category}
                </span>
                <h5 className="font-bold text-slate-800 mt-1">{s.title}</h5>
                <p className="text-sm text-slate-500 mt-1 leading-relaxed">{s.description}</p>
              </div>
              <button 
                disabled={completedId === s.title}
                onClick={() => handleComplete(s)}
                className={`ml-4 w-10 h-10 rounded-full flex items-center justify-center transition-all ${completedId === s.title ? 'bg-emerald-500 text-white' : 'bg-white text-slate-300 border border-slate-200 hover:text-blue-500 hover:border-blue-500'}`}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuggestionList;
