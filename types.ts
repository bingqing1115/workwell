
export enum AppStatus {
  IDLE = 'IDLE',               // Not started work yet
  WORKING = 'WORKING',         // Working session active
  RESTING_SUGGESTION = 'RESTING_SUGGESTION', // Time to rest, choosing
  RESTING_ACTIVE = 'RESTING_ACTIVE',         // In break
  LUNCH_BREAK = 'LUNCH_BREAK', // Mid-day lunch break
  OFF_DUTY = 'OFF_DUTY'        // End of day
}

export interface BreakDuration {
  label: string;
  minutes: number;
}

export interface BreakLog {
  id: string;
  date: string;
  duration: number;
  activity: string;
  timestamp: number;
}

export interface Suggestion {
  title: string;
  description: string;
  category: 'physical' | 'mental' | 'nutrition' | 'learning';
}

export interface AppConfig {
  workStartTime: string;
  workEndTime: string;
  lunchStartTime: string;
  lunchEndTime: string;
  workInterval: number;
  extraWorkDays: string[];
}
