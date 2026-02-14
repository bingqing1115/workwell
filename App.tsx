
import React, { useState, useEffect, useCallback } from 'react';
import { AppStatus, AppConfig, BreakLog, Suggestion } from './types';
import { BREAK_DURATIONS, DEFAULT_SUGGESTIONS } from './constants';
import { getAISuggestion } from './services/geminiService';
import Header from './components/Header';
import TimerDisplay from './components/TimerDisplay';
import BreakSelector from './components/BreakSelector';
import SuggestionList from './components/SuggestionList';
import WeeklyReport from './components/WeeklyReport';
import Settings from './components/Settings';
import Companion from './components/Companion';

const STORAGE_KEY_LOGS = 'workwell_logs';
const STORAGE_KEY_CONFIG = 'workwell_config';
const STORAGE_KEY_SESSION = 'workwell_session';

const DEFAULT_CONFIG: AppConfig = {
  workStartTime: '09:00',
  workEndTime: '18:00',
  lunchStartTime: '12:00',
  lunchEndTime: '13:30',
  workInterval: 45,
  extraWorkDays: []
};

const App: React.FC = () => {
  const [config, setConfig] = useState<AppConfig>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_CONFIG);
    return saved ? JSON.parse(saved) : DEFAULT_CONFIG;
  });

  const [isClockedIn, setIsClockedIn] = useState<boolean>(() => {
    return localStorage.getItem(STORAGE_KEY_SESSION) === 'true';
  });

  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [timeLeft, setTimeLeft] = useState<number>(config.workInterval * 60);
  const [totalTimerTime, setTotalTimerTime] = useState<number>(config.workInterval * 60);
  const [logs, setLogs] = useState<BreakLog[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_LOGS);
    return saved ? JSON.parse(saved) : [];
  });
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [currentBreakDuration, setCurrentBreakDuration] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'home' | 'report' | 'settings'>('home');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const isFridayEvening = useCallback(() => {
    const now = new Date();
    // Friday is day 5. Report triggers at 18:00 or after.
    return now.getDay() === 5 && now.getHours() >= 18;
  }, []);

  // Force summary view on Friday evening
  useEffect(() => {
    if (isFridayEvening() && activeTab !== 'report') {
      setActiveTab('report');
    }
  }, [isFridayEvening, activeTab]);

  const checkAutoStatus = useCallback(() => {
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    
    if (!isClockedIn) {
      setStatus(AppStatus.IDLE);
      return;
    }

    // Lunch Break Detection
    if (timeStr >= config.lunchStartTime && timeStr < config.lunchEndTime) {
      if (status !== AppStatus.LUNCH_BREAK) {
        setStatus(AppStatus.LUNCH_BREAK);
      }
      return;
    }

    // Auto-Clock Out at end of day
    if (timeStr >= config.workEndTime) {
      handleClockOut();
      return;
    }

    // If clocked in and not in special states, we are working
    if (status === AppStatus.IDLE || status === AppStatus.LUNCH_BREAK || status === AppStatus.OFF_DUTY) {
       setStatus(AppStatus.WORKING);
    }
  }, [isClockedIn, config, status]);

  useEffect(() => {
    const interval = setInterval(checkAutoStatus, 1000);
    return () => clearInterval(interval);
  }, [checkAutoStatus]);

  // Main work/rest timer logic
  useEffect(() => {
    if (status !== AppStatus.WORKING && status !== AppStatus.RESTING_ACTIVE) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          if (status === AppStatus.WORKING) {
            setStatus(AppStatus.RESTING_SUGGESTION);
            return 0;
          } else {
            handleBreakFinish();
            return config.workInterval * 60;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [status, config.workInterval]);

  const handleClockIn = () => {
    setIsClockedIn(true);
    localStorage.setItem(STORAGE_KEY_SESSION, 'true');
    setStatus(AppStatus.WORKING);
    setTimeLeft(config.workInterval * 60);
    setTotalTimerTime(config.workInterval * 60);
  };

  const handleClockOut = () => {
    setIsClockedIn(false);
    localStorage.setItem(STORAGE_KEY_SESSION, 'false');
    setStatus(AppStatus.OFF_DUTY);
  };

  const handleBreakFinish = () => {
    setStatus(AppStatus.WORKING);
    const duration = config.workInterval * 60;
    setTimeLeft(duration);
    setTotalTimerTime(duration);
  };

  const handleSnooze = (mins: number) => {
    setTimeLeft(mins * 60);
    setTotalTimerTime(mins * 60);
    setStatus(AppStatus.WORKING);
  };

  const startBreak = async (durationMins: number) => {
    setCurrentBreakDuration(durationMins);
    setIsAiLoading(true);
    setStatus(AppStatus.RESTING_ACTIVE);
    setTimeLeft(durationMins * 60);
    setTotalTimerTime(durationMins * 60);

    const aiSug = await getAISuggestion(durationMins);
    const combinedSug = [...aiSug, ...(DEFAULT_SUGGESTIONS[durationMins] || DEFAULT_SUGGESTIONS[5])].slice(0, 5);
    setSuggestions(combinedSug);
    setIsAiLoading(false);
  };

  const logActivity = (activityTitle: string) => {
    const newLog: BreakLog = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0],
      duration: currentBreakDuration,
      activity: activityTitle,
      timestamp: Date.now()
    };
    const updatedLogs = [newLog, ...logs];
    setLogs(updatedLogs);
    localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(updatedLogs));
  };

  return (
    <div className="min-h-screen pb-24 max-w-lg mx-auto bg-[#F8FAFC] shadow-2xl relative overflow-hidden flex flex-col">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-blue-50/50 to-transparent -z-10"></div>
      
      <Header />
      
      <main className="px-6 flex-1 overflow-y-auto">
        {activeTab === 'home' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Companion status={status} />

            {!isClockedIn ? (
              <div className="text-center py-8 space-y-10">
                <div className="space-y-3">
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-tight">准备好开启<br/>高效的一天了吗？</h2>
                  <p className="text-slate-400 font-medium px-4">现在是 {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}。我是您的数字健康伙伴，已为您准备好今日的休息策略。</p>
                </div>
                
                <div className="px-4">
                  <button 
                    onClick={handleClockIn}
                    className="group relative w-full py-6 bg-blue-600 text-white rounded-[2.5rem] font-black text-xl shadow-2xl shadow-blue-200 overflow-hidden transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3"
                  >
                    <span className="relative z-10">开始工作打卡</span>
                    <svg className="w-6 h-6 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </button>
                  <p className="mt-4 text-[10px] text-slate-300 font-black uppercase tracking-[0.2em]">Ready to focus? Tap to begin</p>
                </div>

                <div className="grid grid-cols-2 gap-4 px-4 opacity-50">
                   <div className="bg-white p-4 rounded-3xl border border-slate-100">
                      <div className="text-xs font-bold text-slate-400">今日目标</div>
                      <div className="text-sm font-black text-slate-800 mt-1">8次高质量休息</div>
                   </div>
                   <div className="bg-white p-4 rounded-3xl border border-slate-100">
                      <div className="text-xs font-bold text-slate-400">当前周报</div>
                      <div className="text-sm font-black text-slate-800 mt-1">周五 18:00 生成</div>
                   </div>
                </div>
              </div>
            ) : status === AppStatus.LUNCH_BREAK ? (
              <div className="text-center py-12 space-y-6">
                <div className="w-24 h-24 bg-yellow-100 rounded-[2rem] mx-auto flex items-center justify-center text-5xl shadow-inner">🍱</div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-black text-slate-800">午间能量补充</h2>
                  <p className="text-slate-500 font-medium">12:00 - 13:30 是您的法定充电时间。<br/>请放下手机，享受美食。</p>
                </div>
                <button 
                  onClick={handleClockOut}
                  className="px-8 py-3 bg-white text-slate-400 text-xs font-black uppercase tracking-widest rounded-full border border-slate-100 hover:text-red-500 transition-colors"
                >
                  提前结束全天工作
                </button>
              </div>
            ) : status === AppStatus.RESTING_SUGGESTION ? (
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                  <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                  <h3 className="text-2xl font-black mb-1">该充电了！⚡️</h3>
                  <p className="opacity-80 font-medium text-sm">你已经连续专注了 {config.workInterval} 分钟。选择一个最适合当下的休息时长：</p>
                </div>
                <BreakSelector onSelect={startBreak} />
                <div className="grid grid-cols-2 gap-4">
                  <button onClick={() => handleSnooze(5)} className="py-4 bg-white text-slate-400 rounded-2xl font-bold border border-slate-100 hover:border-blue-500 hover:text-blue-600 transition-all text-[10px] uppercase tracking-widest">5分钟后再说</button>
                  <button onClick={() => handleSnooze(10)} className="py-4 bg-white text-slate-400 rounded-2xl font-bold border border-slate-100 hover:border-blue-500 hover:text-blue-600 transition-all text-[10px] uppercase tracking-widest">10分钟后再说</button>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <TimerDisplay seconds={timeLeft} totalSeconds={totalTimerTime} status={status} />
                
                {status === AppStatus.RESTING_ACTIVE ? (
                  <SuggestionList suggestions={suggestions} isLoading={isAiLoading} onLog={logActivity} />
                ) : (
                  <div className="space-y-4">
                    <div className="p-6 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-4 animate-pulse">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <div className="text-xs font-black text-slate-400 uppercase tracking-widest">Focusing on Work</div>
                        <div className="text-sm font-bold text-slate-700 mt-1">深呼吸，屏蔽干扰。我会在需要时提醒您。</div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-4">
                  <button 
                    onClick={handleClockOut}
                    className="w-full py-5 bg-white text-slate-400 font-black rounded-[2rem] border border-slate-100 hover:text-red-500 hover:border-red-100 hover:bg-red-50/30 transition-all flex items-center justify-center gap-3 text-sm"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                    结束今日工作 / 下班打卡
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'report' && <WeeklyReport logs={logs} isFinal={isFridayEvening()} />}
        {activeTab === 'settings' && <Settings config={config} onUpdate={setConfig} />}
      </main>

      {/* Futuristic Bottom Nav */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-white/80 backdrop-blur-2xl border border-white/40 px-4 py-3 flex justify-around items-center z-50 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] ring-1 ring-black/5">
        <TabButton active={activeTab === 'home'} onClick={() => setActiveTab('home')} icon="⚡" label="Focus" />
        <TabButton active={activeTab === 'report'} onClick={() => setActiveTab('report')} icon="📊" label="Recap" />
        <TabButton active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} icon="⚙️" label="Setup" />
      </nav>
    </div>
  );
};

const TabButton = ({ active, onClick, icon, label }: any) => (
  <button 
    onClick={onClick} 
    className={`flex-1 py-2 flex flex-col items-center gap-1 transition-all rounded-2xl ${active ? 'bg-blue-600/5 text-blue-600' : 'text-slate-300 hover:text-slate-400'}`}
  >
    <span className={`text-xl leading-none transition-transform ${active ? 'scale-110 drop-shadow-sm' : ''}`}>{icon}</span>
    <span className="text-[9px] font-black uppercase tracking-widest">{label}</span>
  </button>
);

export default App;
