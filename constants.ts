
import { BreakDuration, Suggestion } from './types';

export const BREAK_DURATIONS: BreakDuration[] = [
  { label: '5分钟', minutes: 5 },
  { label: '10分钟', minutes: 10 },
  { label: '15分钟', minutes: 15 },
  { label: '30分钟', minutes: 30 },
  { label: '1小时+', minutes: 60 },
];

export const DEFAULT_SUGGESTIONS: Record<number, Suggestion[]> = {
  5: [
    { title: '眼保健操', description: '缓解用眼过度，按压睛明穴、太阳穴。', category: 'physical' },
    { title: '颈部拉伸', description: '左右缓慢转动头部各10次，缓解肩颈酸痛。', category: 'physical' },
  ],
  10: [
    { title: '正念呼吸', description: '深呼吸3分钟，感受空气进入肺部。', category: 'mental' },
    { title: '职场补给', description: '去茶水间泡一盘花草茶或磨一杯咖啡。', category: 'nutrition' },
  ],
  15: [
    { title: '户外散步', description: '走出办公室，在园区内散步呼吸新鲜空气。', category: 'physical' },
    { title: '新闻资讯', description: '听一段播客或阅读当日精选早报。', category: 'learning' },
  ],
  30: [
    { title: '深度阅读', description: '翻开一本技能书，进行30分钟不被打扰的沉浸学习。', category: 'learning' },
    { title: '小憩片刻', description: '趴在桌上或者在休息室浅眠20分钟。', category: 'mental' },
  ],
  60: [
    { title: '健身锻炼', description: '进行一次完整的工作间健身或长距离快走。', category: 'physical' },
    { title: '社交充电', description: '和同事进行一次非工作的咖啡聊天或共进午餐。', category: 'mental' },
  ],
};
