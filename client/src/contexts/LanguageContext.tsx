import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'zh' | 'en' | 'ko';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  zh: {
    // Header
    'app.title': '小小钢琴家',
    'app.subtitle': 'Piano Journey',
    'app.days': '天',
    
    // Tabs
    'tab.today': '今日',
    'tab.calendar': '日历',
    'tab.badges': '成就',
    'tab.tools': '工具',
    
    // Today tab
    'today.tasks': '今日任务',
    'task.listen': '聆听',
    'task.replicate': '复刻',
    'task.create': '创作',
    'today.story': '音乐背后的故事',
    'today.description.cn': '中文简介',
    'today.description.en': 'English',
    'today.description.kr': '한국어',
    
    // Progress
    'progress.title': '学习进度',
    'progress.overall': '总体进度',
    'progress.days': '完成天数',
    'progress.streak': '连续打卡',
    'progress.replicated': '复刻曲目',
    'progress.created': '创作作品',
    
    // Badges
    'badges.title': '已获徽章',
    'badge.firstListen': '初次聆听',
    'badge.firstListen.desc': '完成第一天的打卡',
    'badge.musicStar': '音乐小达人',
    'badge.musicStar.desc': '连续7天打卡',
    'badge.goldenEar': '金耳朵',
    'badge.goldenEar.desc': '成功复刻5首主旋律',
    'badge.composer': '小作曲家',
    'badge.composer.desc': '用Suno创作3首曲子',
    'badge.explorer': '音色探索家',
    'badge.explorer.desc': '在GarageBand探索10种音色',
    'badge.master': '音乐大师',
    'badge.master.desc': '完成全部19天',
    
    // Tools
    'tools.suno': 'Suno AI',
    'tools.suno.desc': 'AI音乐创作工具，输入描述就能生成音乐',
    'tools.garageband': 'GarageBand',
    'tools.garageband.desc': '苹果免费音乐制作软件，探索不同音色',
    'tools.simplypiano': 'Simply Piano',
    'tools.simplypiano.desc': '游戏化钢琴学习App，像玩游戏一样学钢琴',
    'tools.tonedear': 'ToneDear',
    'tools.tonedear.desc': '听音训练工具，培养金耳朵',
    'tools.tips': '使用技巧',
    'tools.open': '打开',
    'tools.deviceGuide': '设备连接指南',
    'tools.yamaha': '雅马哈电钢琴',
    'tools.akai': 'AKAI MIDI控制器',
    'tools.ipad': 'iPad设置',
    'tools.faq': '常见问题',
    
    // Music links
    'music.youtube': '在 YouTube Music 播放',
    'music.apple': '在 Apple Music 播放',
    'music.openYoutube': '打开 YouTube Music',
    'music.openApple': '打开 Apple Music',
    
    // Calendar
    'calendar.completed': '已完成',
    'calendar.today': '今天',
    'calendar.upcoming': '即将到来',
    
    // Footer
    'footer.subtitle': '和女儿一起探索古典音乐的美妙世界',
    'footer.dates': '2026年1月13日 - 1月31日',
    'footer.journey': '19天音乐之旅',
    
    // Toast messages
    'toast.listenComplete': '完成聆听任务！',
    'toast.replicateComplete': '完成复刻任务！',
    'toast.createComplete': '完成创作任务！',
    'toast.badgeUnlocked': '恭喜获得徽章：',
  },
  en: {
    // Header
    'app.title': 'Little Pianist',
    'app.subtitle': 'Piano Journey',
    'app.days': 'days',
    
    // Tabs
    'tab.today': 'Today',
    'tab.calendar': 'Calendar',
    'tab.badges': 'Badges',
    'tab.tools': 'Tools',
    
    // Today tab
    'today.tasks': "Today's Tasks",
    'task.listen': 'Listen',
    'task.replicate': 'Replicate',
    'task.create': 'Create',
    'today.story': 'Story Behind the Music',
    'today.description.cn': '中文',
    'today.description.en': 'English',
    'today.description.kr': '한국어',
    
    // Progress
    'progress.title': 'Progress',
    'progress.overall': 'Overall Progress',
    'progress.days': 'Days Completed',
    'progress.streak': 'Day Streak',
    'progress.replicated': 'Songs Replicated',
    'progress.created': 'Songs Created',
    
    // Badges
    'badges.title': 'Badges Earned',
    'badge.firstListen': 'First Listen',
    'badge.firstListen.desc': 'Complete your first day',
    'badge.musicStar': 'Music Star',
    'badge.musicStar.desc': '7-day streak',
    'badge.goldenEar': 'Golden Ear',
    'badge.goldenEar.desc': 'Replicate 5 melodies',
    'badge.composer': 'Little Composer',
    'badge.composer.desc': 'Create 3 songs with Suno',
    'badge.explorer': 'Sound Explorer',
    'badge.explorer.desc': 'Explore 10 sounds in GarageBand',
    'badge.master': 'Piano Master',
    'badge.master.desc': 'Complete all 19 days',
    
    // Tools
    'tools.suno': 'Suno AI',
    'tools.suno.desc': 'AI music creation tool - describe and generate music',
    'tools.garageband': 'GarageBand',
    'tools.garageband.desc': 'Free Apple music software to explore sounds',
    'tools.simplypiano': 'Simply Piano',
    'tools.simplypiano.desc': 'Learn piano like playing a game',
    'tools.tonedear': 'ToneDear',
    'tools.tonedear.desc': 'Ear training tool for golden ears',
    'tools.tips': 'Tips',
    'tools.open': 'Open',
    'tools.deviceGuide': 'Device Connection Guide',
    'tools.yamaha': 'Yamaha Digital Piano',
    'tools.akai': 'AKAI MIDI Controller',
    'tools.ipad': 'iPad Setup',
    'tools.faq': 'FAQ',
    
    // Music links
    'music.youtube': 'Play on YouTube Music',
    'music.apple': 'Play on Apple Music',
    'music.openYoutube': 'Open YouTube Music',
    'music.openApple': 'Open Apple Music',
    
    // Calendar
    'calendar.completed': 'Completed',
    'calendar.today': 'Today',
    'calendar.upcoming': 'Upcoming',
    
    // Footer
    'footer.subtitle': 'Explore the wonderful world of classical music together',
    'footer.dates': 'January 13 - January 31, 2026',
    'footer.journey': '19-Day Music Journey',
    
    // Toast messages
    'toast.listenComplete': 'Listen task completed!',
    'toast.replicateComplete': 'Replicate task completed!',
    'toast.createComplete': 'Create task completed!',
    'toast.badgeUnlocked': 'Badge unlocked: ',
  },
  ko: {
    // Header
    'app.title': '꼬마 피아니스트',
    'app.subtitle': 'Piano Journey',
    'app.days': '일',
    
    // Tabs
    'tab.today': '오늘',
    'tab.calendar': '달력',
    'tab.badges': '업적',
    'tab.tools': '도구',
    
    // Today tab
    'today.tasks': '오늘의 과제',
    'task.listen': '듣기',
    'task.replicate': '따라하기',
    'task.create': '창작',
    'today.story': '음악 뒤의 이야기',
    'today.description.cn': '中文',
    'today.description.en': 'English',
    'today.description.kr': '한국어',
    
    // Progress
    'progress.title': '학습 진도',
    'progress.overall': '전체 진도',
    'progress.days': '완료 일수',
    'progress.streak': '연속 출석',
    'progress.replicated': '따라한 곡',
    'progress.created': '창작 작품',
    
    // Badges
    'badges.title': '획득 배지',
    'badge.firstListen': '첫 감상',
    'badge.firstListen.desc': '첫날 완료',
    'badge.musicStar': '음악 스타',
    'badge.musicStar.desc': '7일 연속 출석',
    'badge.goldenEar': '황금 귀',
    'badge.goldenEar.desc': '5곡 멜로디 따라하기',
    'badge.composer': '꼬마 작곡가',
    'badge.composer.desc': 'Suno로 3곡 창작',
    'badge.explorer': '음색 탐험가',
    'badge.explorer.desc': 'GarageBand에서 10가지 음색 탐험',
    'badge.master': '피아노 마스터',
    'badge.master.desc': '19일 전체 완료',
    
    // Tools
    'tools.suno': 'Suno AI',
    'tools.suno.desc': 'AI 음악 창작 도구 - 설명하면 음악 생성',
    'tools.garageband': 'GarageBand',
    'tools.garageband.desc': '무료 애플 음악 소프트웨어로 음색 탐험',
    'tools.simplypiano': 'Simply Piano',
    'tools.simplypiano.desc': '게임처럼 피아노 배우기',
    'tools.tonedear': 'ToneDear',
    'tools.tonedear.desc': '황금 귀를 위한 청음 훈련 도구',
    'tools.tips': '사용 팁',
    'tools.open': '열기',
    'tools.deviceGuide': '기기 연결 가이드',
    'tools.yamaha': '야마하 디지털 피아노',
    'tools.akai': 'AKAI MIDI 컨트롤러',
    'tools.ipad': 'iPad 설정',
    'tools.faq': '자주 묻는 질문',
    
    // Music links
    'music.youtube': 'YouTube Music에서 재생',
    'music.apple': 'Apple Music에서 재생',
    'music.openYoutube': 'YouTube Music 열기',
    'music.openApple': 'Apple Music 열기',
    
    // Calendar
    'calendar.completed': '완료',
    'calendar.today': '오늘',
    'calendar.upcoming': '예정',
    
    // Footer
    'footer.subtitle': '함께 클래식 음악의 아름다운 세계를 탐험해요',
    'footer.dates': '2026년 1월 13일 - 1월 31일',
    'footer.journey': '19일 음악 여행',
    
    // Toast messages
    'toast.listenComplete': '듣기 과제 완료!',
    'toast.replicateComplete': '따라하기 과제 완료!',
    'toast.createComplete': '창작 과제 완료!',
    'toast.badgeUnlocked': '배지 획득: ',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('piano-journey-language');
      if (saved && ['zh', 'en', 'ko'].includes(saved)) {
        return saved as Language;
      }
    }
    return 'zh';
  });

  useEffect(() => {
    localStorage.setItem('piano-journey-language', language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
