
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { BreakLog } from '../types';

interface Props {
  logs: BreakLog[];
  isFinal?: boolean;
}

const WeeklyReport: React.FC<Props> = ({ logs, isFinal }) => {
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toISOString().split('T')[0];
  }).reverse();

  const chartData = last7Days.map(date => {
    const dayLogs = logs.filter(l => l.date === date);
    const totalMinutes = dayLogs.reduce((acc, curr) => acc + curr.duration, 0);
    return {
      date: date.slice(5),
      minutes: totalMinutes,
    };
  });

  const totalRestMins = logs.reduce((acc, curr) => acc + curr.duration, 0);
  const totalCount = logs.length;
  const healthScore = Math.min(100, Math.round((totalCount / 35) * 100)); // Arbitrary target of 7 breaks/day

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-700 pb-20 pt-4">
      {isFinal ? (
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[3rem] blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-white border border-slate-100 p-8 rounded-[3rem] shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between mb-6">
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-blue-200 text-white">🏆</div>
              <div className="text-right">
                <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Weekly Mission</div>
                <div className="text-sm font-black text-blue-600 uppercase">Accomplished</div>
              </div>
            </div>
            <h2 className="text-3xl font-black text-slate-900 leading-tight">本周圆满结束！</h2>
            <p className="mt-3 text-slate-500 text-sm leading-relaxed font-medium italic">
              “休息并不是浪费时间，而是为了蓄势待发。你本周出色地维护了工作与生活的平衡。”
            </p>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
               <div className="bg-slate-50 p-5 rounded-3xl border border-slate-100/50">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">健康评分</div>
                  <div className="text-3xl font-black text-blue-600 mt-1">{healthScore}<span className="text-sm opacity-50">/100</span></div>
               </div>
               <div className="bg-slate-50 p-5 rounded-3xl border border-slate-100/50">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">累计休息</div>
                  <div className="text-3xl font-black text-slate-800 mt-1">{totalRestMins}<span className="text-sm opacity-50">m</span></div>
               </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-slate-900 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 text-8xl">📊</div>
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-2">Real-time Statistics</h3>
          <h2 className="text-2xl font-black">周度回顾分析</h2>
          <div className="flex items-end gap-1 mt-6">
             <span className="text-5xl font-black text-blue-400">{totalRestMins}</span>
             <span className="text-sm font-bold text-slate-500 pb-1">分钟累计能量补充</span>
          </div>
        </div>
      )}

      <div className="bg-white p-8 border border-slate-100 rounded-[3rem] shadow-sm">
        <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-8">七日休息趋势</h4>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#cbd5e1', fontWeight: 700}} />
              <Tooltip 
                cursor={{fill: 'rgba(59, 130, 246, 0.05)', radius: 12}}
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #f1f5f9', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="minutes" radius={[8, 8, 8, 8]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.minutes > 30 ? '#3b82f6' : '#f1f5f9'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">近期健康足迹</h4>
          <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">See All</span>
        </div>
        <div className="space-y-3">
          {logs.slice(0, 4).map((log, i) => (
            <div key={log.id} className="group bg-white border border-slate-100 p-5 rounded-3xl flex items-center gap-4 transition-all hover:border-blue-100 hover:shadow-lg hover:shadow-blue-500/5">
              <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-xl group-hover:bg-blue-50 transition-colors">
                {log.duration <= 5 ? '💧' : log.duration <= 15 ? '☕' : '🚶'}
              </div>
              <div className="flex-1">
                <div className="font-black text-slate-800 text-sm">{log.activity}</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase mt-0.5 tracking-tight">{log.date} · {log.duration} MINS RESTORED</div>
              </div>
              <div className="text-emerald-500 font-black text-xs">+HP</div>
            </div>
          ))}
          {logs.length === 0 && (
            <div className="text-center py-8 text-slate-300 font-medium">还没有产生休息记录</div>
          )}
        </div>
      </div>

      <div className="px-2">
        <button className="w-full py-5 bg-slate-900 text-white rounded-[2.5rem] font-black flex items-center justify-center gap-3 shadow-xl shadow-slate-200 transition-all hover:scale-[1.02] active:scale-95">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
          生成并保存周度报告图
        </button>
      </div>
    </div>
  );
};

export default WeeklyReport;
