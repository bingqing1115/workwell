
import React from 'react';
import { AppStatus } from '../types';

interface Props {
  status: AppStatus;
}

const Companion: React.FC<Props> = ({ status }) => {
  const getGradients = () => {
    switch (status) {
      case AppStatus.WORKING: return 'from-blue-500 via-indigo-500 to-purple-500 shadow-blue-200';
      case AppStatus.RESTING_ACTIVE: return 'from-emerald-400 via-teal-500 to-cyan-500 shadow-emerald-200';
      case AppStatus.RESTING_SUGGESTION: return 'from-orange-400 via-rose-500 to-pink-500 shadow-orange-200';
      case AppStatus.LUNCH_BREAK: return 'from-amber-400 to-orange-500 shadow-amber-200';
      case AppStatus.IDLE: return 'from-slate-200 to-slate-400 shadow-slate-100';
      default: return 'from-slate-400 to-slate-600 shadow-slate-200';
    }
  };

  const getEmoji = () => {
    switch (status) {
      case AppStatus.WORKING: return '🤖';
      case AppStatus.RESTING_ACTIVE: return '🌱';
      case AppStatus.RESTING_SUGGESTION: return '💡';
      case AppStatus.LUNCH_BREAK: return '🍲';
      case AppStatus.IDLE: return '✨';
      default: return '💤';
    }
  };

  const isFocusing = status === AppStatus.WORKING;

  return (
    <div className="relative flex flex-col items-center justify-center pt-4 pb-2">
      <div className={`relative w-36 h-36 rounded-full bg-gradient-to-br ${getGradients()} p-[2px] transition-all duration-1000 shadow-2xl overflow-visible`}>
        {/* Particle effect */}
        <div className="absolute -inset-2 bg-gradient-to-br opacity-20 blur-xl animate-pulse -z-10"></div>
        
        <div className="w-full h-full bg-white rounded-full flex items-center justify-center overflow-hidden relative group">
          {/* High-tech orbital rings - more nimble */}
          <div className="absolute inset-0 border-[0.5px] border-slate-100 rounded-full scale-[0.85] animate-[spin_8s_linear_infinite]"></div>
          <div className="absolute inset-0 border-[0.5px] border-slate-100 rounded-full scale-[0.7] animate-[spin_12s_linear_infinite_reverse]"></div>
          
          {/* Core content */}
          <div className={`text-5xl transition-transform duration-500 ${isFocusing ? 'scale-110' : 'group-hover:scale-125'}`}>
            {getEmoji()}
          </div>

          {/* Scanning line for high-tech feel during work */}
          {isFocusing && (
             <div className="absolute top-0 left-0 w-full h-1 bg-blue-500/20 animate-[scan_2s_ease-in-out_infinite]"></div>
          )}
        </div>
      </div>
      
      <div className="mt-6 text-center">
        <div className="px-4 py-1.5 bg-white border border-slate-100 rounded-2xl shadow-sm inline-flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full animate-pulse ${status === AppStatus.IDLE ? 'bg-slate-300' : 'bg-emerald-500'}`}></div>
          <span className="text-[10px] font-black tracking-[0.15em] text-slate-400 uppercase">
            {status === AppStatus.IDLE ? 'System Standby' : 'Companion Online'}
          </span>
        </div>
        <p className="mt-3 text-sm font-bold text-slate-700">
           {status === AppStatus.WORKING ? '正在为您守护工作节奏' :
            status === AppStatus.RESTING_ACTIVE ? '尽情享受这段属于自己的时间' :
            status === AppStatus.RESTING_SUGGESTION ? '是时候选一个补给方案了' :
            status === AppStatus.LUNCH_BREAK ? '美食时间，拒绝加班' :
            status === AppStatus.IDLE ? '准备好开始打卡了吗？' : '晚安，记得早点休息'}
        </p>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          0%, 100% { transform: translateY(0); opacity: 0; }
          50% { transform: translateY(140px); opacity: 1; }
        }
      `}} />
    </div>
  );
};

export default Companion;
