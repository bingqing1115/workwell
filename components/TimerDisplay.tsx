
import React from 'react';
import { AppStatus } from '../types';

interface Props {
  seconds: number;
  totalSeconds: number;
  status: AppStatus;
}

const TimerDisplay: React.FC<Props> = ({ seconds, totalSeconds, status }) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const percentage = (seconds / totalSeconds) * 100;
  
  const isResting = status === AppStatus.RESTING_ACTIVE;
  const colorClass = isResting ? 'text-emerald-600' : 'text-blue-600';
  const strokeClass = isResting ? 'stroke-emerald-500' : 'stroke-blue-500';

  return (
    <div className="relative w-72 h-72 mx-auto flex items-center justify-center">
      {/* Background Ring */}
      <svg className="absolute w-full h-full -rotate-90">
        <circle
          cx="144"
          cy="144"
          r="120"
          stroke="currentColor"
          strokeWidth="4"
          fill="transparent"
          className="text-slate-50"
        />
        <circle
          cx="144"
          cy="144"
          r="120"
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={754}
          strokeDashoffset={754 - (754 * percentage) / 100}
          strokeLinecap="round"
          className={`${strokeClass} transition-all duration-1000 ease-linear drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]`}
        />
      </svg>

      <div className="text-center z-10">
        <div className={`text-7xl font-black tabular-nums tracking-tighter ${colorClass}`}>
          {String(mins).padStart(2, '0')}<span className="text-4xl opacity-30">:</span>{String(secs).padStart(2, '0')}
        </div>
        <div className="text-xs font-bold text-slate-400 mt-2 tracking-[0.2em] uppercase">
          {isResting ? 'Recovery Mode' : 'Focus Session'}
        </div>
      </div>
    </div>
  );
};

export default TimerDisplay;
