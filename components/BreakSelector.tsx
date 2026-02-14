
import React from 'react';
import { BREAK_DURATIONS } from '../constants';

interface Props {
  onSelect: (mins: number) => void;
}

const BreakSelector: React.FC<Props> = ({ onSelect }) => {
  return (
    <div className="space-y-4">
      <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">选择本次休息时长</h4>
      <div className="grid grid-cols-3 gap-3">
        {BREAK_DURATIONS.map((b) => (
          <button
            key={b.minutes}
            onClick={() => onSelect(b.minutes)}
            className="group relative overflow-hidden bg-white border-2 border-slate-100 p-4 rounded-2xl hover:border-blue-500 hover:shadow-xl hover:shadow-blue-50 transition-all text-center"
          >
            <div className="text-xl font-bold text-slate-800 group-hover:text-blue-600">{b.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default BreakSelector;
