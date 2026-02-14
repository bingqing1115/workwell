
import React from 'react';
import { AppConfig } from '../types';

interface Props {
  config: AppConfig;
  onUpdate: (newConfig: AppConfig) => void;
}

const Settings: React.FC<Props> = ({ config, onUpdate }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <h3 className="text-2xl font-black text-slate-900">设置</h3>

      <div className="space-y-6">
        <div className="bg-white p-6 border border-slate-100 rounded-3xl space-y-4">
          <label className="block">
            <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">工作时间 (开始)</span>
            <input 
              type="time" 
              value={config.workStartTime}
              onChange={(e) => onUpdate({...config, workStartTime: e.target.value})}
              className="mt-2 block w-full px-4 py-3 bg-slate-50 border-none rounded-xl font-bold text-slate-800"
            />
          </label>
          <label className="block">
            <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">工作时间 (结束)</span>
            <input 
              type="time" 
              value={config.workEndTime}
              onChange={(e) => onUpdate({...config, workEndTime: e.target.value})}
              className="mt-2 block w-full px-4 py-3 bg-slate-50 border-none rounded-xl font-bold text-slate-800"
            />
          </label>
        </div>

        <div className="bg-white p-6 border border-slate-100 rounded-3xl space-y-4">
          <label className="block">
            <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">工作间隙 (分钟)</span>
            <div className="flex items-center gap-4 mt-2">
              <input 
                type="range" min="15" max="120" step="5"
                value={config.workInterval}
                onChange={(e) => onUpdate({...config, workInterval: Number(e.target.value)})}
                className="flex-1 accent-blue-600"
              />
              <span className="font-bold text-blue-600">{config.workInterval} min</span>
            </div>
          </label>
        </div>

        <div className="bg-white p-6 border border-slate-100 rounded-3xl space-y-4">
          <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">额外工作日 (本月)</span>
          <div className="grid grid-cols-2 gap-2 mt-2">
             <button className="px-3 py-2 bg-blue-50 text-blue-600 text-xs font-bold rounded-lg border border-blue-100">周六补班 +</button>
             <button className="px-3 py-2 bg-slate-50 text-slate-400 text-xs font-bold rounded-lg border border-slate-100">管理日历</button>
          </div>
          <p className="text-[10px] text-slate-400">默认周一至周五工作，您可以手动添加特殊的调休日。</p>
        </div>

        <div className="p-4 bg-blue-600 text-white rounded-3xl">
          <h4 className="font-bold flex items-center gap-2">
            <span>✨</span> AI 建议已启用
          </h4>
          <p className="text-xs text-blue-100 mt-1">我们将根据您的休息时长实时生成个性化的健康减压方案。</p>
        </div>
      </div>
      
      <div className="text-center py-4">
        <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">WorkWell v1.0.0 · Design with ❤️</p>
      </div>
    </div>
  );
};

export default Settings;
