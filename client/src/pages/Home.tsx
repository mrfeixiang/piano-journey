/**
 * Piano Journey - 小小钢琴家
 * Design: Musical Box Wonderland - 童趣音乐盒风格
 * - Warm amber gold + rose pink color palette
 * - Watercolor textures and floating music notes
 * - Playful animations and achievement celebrations
 * - Multi-language support: Chinese, English, Korean
 */

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Music, 
  Calendar, 
  Trophy, 
  Headphones, 
  Piano, 
  Sparkles,
  ChevronRight,
  CheckCircle2,
  Circle,
  ExternalLink,
  BookOpen,
  Wrench,
  Star,
  Flame,
  Globe,
  Palette,
  Image as ImageIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { playlist, badges, type Song } from "@/data/playlist";
import { artworksByDay } from "@/data/artworks";
import { historicalEventsByDay } from "@/data/history";
import { useProgress } from "@/hooks/useProgress";
import { toast } from "sonner";

// Language types and translations
type Language = 'zh' | 'en' | 'ko';

const translations: Record<Language, Record<string, string>> = {
  zh: {
    'app.title': '小小钢琴家',
    'app.subtitle': 'Piano Journey',
    'app.days': '天',
    'tab.today': '今日',
    'tab.calendar': '日历',
    'tab.badges': '成就',
    'tab.tools': '工具',
    'today.tasks': '今日任务',
    'task.listen': '聆听',
    'task.replicate': '复刻',
    'task.create': '创作',
    'today.story': '音乐背后的故事',
    'progress.title': '学习进度',
    'progress.overall': '总体进度',
    'progress.days': '完成天数',
    'progress.streak': '连续打卡',
    'progress.replicated': '复刻曲目',
    'progress.created': '创作作品',
    'badges.title': '已获徽章',
    'badges.earned': '已获得',
    'tools.tips': '使用技巧',
    'tools.open': '打开',
    'tools.deviceGuide': '设备连接指南',
    'tools.faq': '常见问题',
    'tools.problem': '问题',
    'tools.solution': '解决',
    'music.youtube': '在 YouTube Music 播放',
    'music.apple': '在 Apple Music 播放',
    'footer.subtitle': '和女儿一起探索古典音乐的美妙世界',
    'footer.dates': '2026年1月13日 - 1月31日',
    'footer.journey': '19天音乐之旅',
    'toast.taskComplete': '完成任务！',
    'toast.badgeUnlocked': '恭喜获得徽章：',
    'tab.art': '艺术',
    'art.gallery': '艺术画廊',
    'art.relatedWork': '相关画作',
    'art.artist': '画家',
    'art.year': '年份',
    'art.movement': '艺术流派',
    'art.viewOnGoogle': '在Google Arts & Culture查看',
    'art.aiCreate': 'AI艺术创作',
    'art.aiDescription': '输入你听完音乐后的感受，AI会帮你生成一幅印象派风格的画作',
    'art.inputPlaceholder': '描述你听音乐时的感受和想象的画面...',
    'art.selectStyle': '选择艺术风格',
    'art.generateArt': '生成艺术作品',
    'art.generating': '正在创作中...',
    'art.composerConnection': '作曲家与画家的时代联系',
    'history.title': '历史时刻',
    'history.compositionYear': '创作年份',
    'history.europe': '欧洲',
    'history.china': '中国',
    'history.korea': '韩国',
    'history.learnMore': '了解更多',
    'history.wiki': '维基百科',
    'history.namu': 'namu.wiki',
    'tab.verify': '考核',
    'verify.title': '家长/老师考核',
    'verify.subtitle': '验证孩子是否真正完成了今日任务',
    'verify.quiz': '听力测验',
    'verify.quizDesc': '回答关于今日曲目的问题',
    'verify.listenCheck': '聆听确认',
    'verify.listenCheckDesc': '确认孩子已完整聆听曲目',
    'verify.replicateCheck': '复刻确认',
    'verify.replicateCheckDesc': '确认孩子已尝试弹奏/模仿',
    'verify.createCheck': '创作确认',
    'verify.createCheckDesc': '确认孩子已完成创作任务',
    'verify.confirm': '确认通过',
    'verify.notComplete': '未完成',
    'verify.passed': '已通过',
    'verify.submit': '提交答案',
    'verify.correct': '回答正确！',
    'verify.incorrect': '回答错误，请再试一次',
    'verify.parentNote': '家长备注',
    'verify.parentNotePlaceholder': '记录孩子今天的表现和进步...',
    'verify.save': '保存备注',
    'verify.saved': '备注已保存',
  },
  en: {
    'app.title': 'Little Pianist',
    'app.subtitle': 'Piano Journey',
    'app.days': 'days',
    'tab.today': 'Today',
    'tab.calendar': 'Calendar',
    'tab.badges': 'Badges',
    'tab.tools': 'Tools',
    'today.tasks': "Today's Tasks",
    'task.listen': 'Listen',
    'task.replicate': 'Replicate',
    'task.create': 'Create',
    'today.story': 'Story Behind the Music',
    'progress.title': 'Progress',
    'progress.overall': 'Overall Progress',
    'progress.days': 'Days Completed',
    'progress.streak': 'Day Streak',
    'progress.replicated': 'Songs Replicated',
    'progress.created': 'Songs Created',
    'badges.title': 'Badges Earned',
    'badges.earned': 'Earned',
    'tools.tips': 'Tips',
    'tools.open': 'Open',
    'tools.deviceGuide': 'Device Connection Guide',
    'tools.faq': 'FAQ',
    'tools.problem': 'Problem',
    'tools.solution': 'Solution',
    'music.youtube': 'Play on YouTube Music',
    'music.apple': 'Play on Apple Music',
    'footer.subtitle': 'Explore the wonderful world of classical music together',
    'footer.dates': 'January 13 - January 31, 2026',
    'footer.journey': '19-Day Music Journey',
    'toast.taskComplete': 'Task completed!',
    'toast.badgeUnlocked': 'Badge unlocked: ',
    'tab.art': 'Art',
    'art.gallery': 'Art Gallery',
    'art.relatedWork': 'Related Artwork',
    'art.artist': 'Artist',
    'art.year': 'Year',
    'art.movement': 'Art Movement',
    'art.viewOnGoogle': 'View on Google Arts & Culture',
    'art.aiCreate': 'AI Art Creation',
    'art.aiDescription': 'Describe your feelings after listening to the music, and AI will create an impressionist-style painting for you',
    'art.inputPlaceholder': 'Describe your feelings and imagined scenes while listening...',
    'art.selectStyle': 'Select Art Style',
    'art.generateArt': 'Generate Artwork',
    'art.generating': 'Creating...',
    'art.composerConnection': 'Connection Between Composer and Painter',
    'history.title': 'Historical Moments',
    'history.compositionYear': 'Composition Year',
    'history.europe': 'Europe',
    'history.china': 'China',
    'history.korea': 'Korea',
    'history.learnMore': 'Learn More',
    'history.wiki': 'Wikipedia',
    'history.namu': 'namu.wiki',
    'tab.verify': 'Verify',
    'verify.title': 'Parent/Teacher Verification',
    'verify.subtitle': 'Verify that the child has completed today\'s tasks',
    'verify.quiz': 'Listening Quiz',
    'verify.quizDesc': 'Answer questions about today\'s piece',
    'verify.listenCheck': 'Listening Check',
    'verify.listenCheckDesc': 'Confirm the child listened to the full piece',
    'verify.replicateCheck': 'Replication Check',
    'verify.replicateCheckDesc': 'Confirm the child attempted to play/imitate',
    'verify.createCheck': 'Creation Check',
    'verify.createCheckDesc': 'Confirm the child completed the creation task',
    'verify.confirm': 'Confirm Pass',
    'verify.notComplete': 'Not Complete',
    'verify.passed': 'Passed',
    'verify.submit': 'Submit Answer',
    'verify.correct': 'Correct!',
    'verify.incorrect': 'Incorrect, please try again',
    'verify.parentNote': 'Parent Notes',
    'verify.parentNotePlaceholder': 'Record the child\'s performance and progress today...',
    'verify.save': 'Save Notes',
    'verify.saved': 'Notes Saved',
  },
  ko: {
    'app.title': '꼬마 피아니스트',
    'app.subtitle': 'Piano Journey',
    'app.days': '일',
    'tab.today': '오늘',
    'tab.calendar': '달력',
    'tab.badges': '업적',
    'tab.tools': '도구',
    'today.tasks': '오늘의 과제',
    'task.listen': '듣기',
    'task.replicate': '따라하기',
    'task.create': '창작',
    'today.story': '음악 뒤의 이야기',
    'progress.title': '학습 진도',
    'progress.overall': '전체 진도',
    'progress.days': '완료 일수',
    'progress.streak': '연속 출석',
    'progress.replicated': '따라한 곡',
    'progress.created': '창작 작품',
    'badges.title': '획득 배지',
    'badges.earned': '획득',
    'tools.tips': '사용 팁',
    'tools.open': '열기',
    'tools.deviceGuide': '기기 연결 가이드',
    'tools.faq': '자주 묻는 질문',
    'tools.problem': '문제',
    'tools.solution': '해결',
    'music.youtube': 'YouTube Music에서 재생',
    'music.apple': 'Apple Music에서 재생',
    'footer.subtitle': '함께 클래식 음악의 아름다운 세계를 탐험해요',
    'footer.dates': '2026년 1월 13일 - 1월 31일',
    'footer.journey': '19일 음악 여행',
    'toast.taskComplete': '과제 완료!',
    'toast.badgeUnlocked': '배지 획득: ',
    'tab.art': '예술',
    'art.gallery': '예술 갤러리',
    'art.relatedWork': '관련 작품',
    'art.artist': '화가',
    'art.year': '연도',
    'art.movement': '예술 사조',
    'art.viewOnGoogle': 'Google Arts & Culture에서 보기',
    'art.aiCreate': 'AI 예술 창작',
    'art.aiDescription': '음악을 듣고 느낀 감정을 입력하면 AI가 인상파 스타일의 그림을 만들어줍니다',
    'art.inputPlaceholder': '음악을 들으며 느낀 감정과 상상한 장면을 설명하세요...',
    'art.selectStyle': '예술 스타일 선택',
    'art.generateArt': '작품 생성',
    'art.generating': '창작 중...',
    'art.composerConnection': '작곡가와 화가의 시대적 연결',
    'history.title': '역사적 순간',
    'history.compositionYear': '작곡 연도',
    'history.europe': '유럽',
    'history.china': '중국',
    'history.korea': '한국',
    'history.learnMore': '더 알아보기',
    'history.wiki': '위키백과',
    'history.namu': '나무위키',
    'tab.verify': '확인',
    'verify.title': '학부모/선생님 확인',
    'verify.subtitle': '아이가 오늘의 과제를 완료했는지 확인하세요',
    'verify.quiz': '청취 테스트',
    'verify.quizDesc': '오늘의 곡에 대한 질문에 답하세요',
    'verify.listenCheck': '청취 확인',
    'verify.listenCheckDesc': '아이가 곡을 완전히 들었는지 확인',
    'verify.replicateCheck': '따라하기 확인',
    'verify.replicateCheckDesc': '아이가 연주/모방을 시도했는지 확인',
    'verify.createCheck': '창작 확인',
    'verify.createCheckDesc': '아이가 창작 과제를 완료했는지 확인',
    'verify.confirm': '확인 통과',
    'verify.notComplete': '미완료',
    'verify.passed': '통과',
    'verify.submit': '답안 제출',
    'verify.correct': '정답입니다!',
    'verify.incorrect': '틀렸습니다. 다시 시도해 주세요',
    'verify.parentNote': '학부모 메모',
    'verify.parentNotePlaceholder': '오늘 아이의 성취와 진행 상황을 기록하세요...',
    'verify.save': '메모 저장',
    'verify.saved': '메모가 저장되었습니다',
  }
};

const languages: { code: Language; label: string; flag: string }[] = [
  { code: 'zh', label: '中文', flag: '🇨🇳' },
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'ko', label: '한국어', flag: '🇰🇷' },
];

// Tools data
const tools = [
  {
    id: 'suno',
    name: { zh: 'Suno AI', en: 'Suno AI', ko: 'Suno AI' },
    icon: '🎵',
    description: {
      zh: 'AI音乐创作工具，输入描述就能生成音乐',
      en: 'AI music creation tool - describe and generate music',
      ko: 'AI 음악 창작 도구 - 설명하면 음악 생성'
    },
    url: 'https://suno.ai',
    tips: {
      zh: ['用中文描述你想要的音乐风格', '可以指定乐器、节奏、情绪', '尝试创作古典风格的变奏曲'],
      en: ['Describe the music style you want', 'Specify instruments, rhythm, mood', 'Try creating classical variations'],
      ko: ['원하는 음악 스타일을 설명하세요', '악기, 리듬, 분위기를 지정하세요', '클래식 스타일 변주곡을 만들어보세요']
    }
  },
  {
    id: 'garageband',
    name: { zh: 'GarageBand', en: 'GarageBand', ko: 'GarageBand' },
    icon: '🎹',
    description: {
      zh: '苹果免费音乐制作软件，探索不同音色',
      en: 'Free Apple music software to explore sounds',
      ko: '무료 애플 음악 소프트웨어로 음색 탐험'
    },
    url: 'https://apps.apple.com/app/garageband/id408709785',
    tips: {
      zh: ['连接MIDI键盘获得更好体验', '尝试不同的钢琴音色', '录制你的演奏并回放'],
      en: ['Connect MIDI keyboard for better experience', 'Try different piano sounds', 'Record and playback your performance'],
      ko: ['MIDI 키보드를 연결하면 더 좋은 경험', '다양한 피아노 음색을 시도하세요', '연주를 녹음하고 재생해보세요']
    }
  },
  {
    id: 'simplypiano',
    name: { zh: 'Simply Piano', en: 'Simply Piano', ko: 'Simply Piano' },
    icon: '🎮',
    description: {
      zh: '游戏化钢琴学习App，像玩游戏一样学钢琴',
      en: 'Learn piano like playing a game',
      ko: '게임처럼 피아노 배우기'
    },
    url: 'https://www.joytunes.com/simply-piano',
    tips: {
      zh: ['每天练习15-20分钟', '跟着节奏灯光弹奏', '完成挑战获得星星'],
      en: ['Practice 15-20 minutes daily', 'Follow the rhythm lights', 'Complete challenges for stars'],
      ko: ['매일 15-20분 연습하세요', '리듬 라이트를 따라 연주하세요', '도전을 완료하고 별을 얻으세요']
    }
  },
  {
    id: 'tonedear',
    name: { zh: 'ToneDear', en: 'ToneDear', ko: 'ToneDear' },
    icon: '👂',
    description: {
      zh: '听音训练工具，培养金耳朵',
      en: 'Ear training tool for golden ears',
      ko: '황금 귀를 위한 청음 훈련 도구'
    },
    url: 'https://tonedear.com',
    tips: {
      zh: ['从简单的音程开始', '每天练习5-10分钟', '挑战更难的和弦识别'],
      en: ['Start with simple intervals', 'Practice 5-10 minutes daily', 'Challenge harder chord recognition'],
      ko: ['간단한 음정부터 시작하세요', '매일 5-10분 연습하세요', '더 어려운 화음 인식에 도전하세요']
    }
  }
];

// Device setup data
const deviceSetup = {
  title: { zh: '设备连接指南', en: 'Device Connection Guide', ko: '기기 연결 가이드' },
  devices: [
    {
      name: { zh: '雅马哈电钢琴', en: 'Yamaha Digital Piano', ko: '야마하 디지털 피아노' },
      icon: '🎹',
      steps: {
        zh: ['用USB线连接钢琴和iPad', '在iPad设置中允许USB设备', '打开GarageBand选择外部键盘'],
        en: ['Connect piano to iPad with USB cable', 'Allow USB device in iPad settings', 'Open GarageBand and select external keyboard'],
        ko: ['USB 케이블로 피아노와 iPad 연결', 'iPad 설정에서 USB 기기 허용', 'GarageBand를 열고 외부 키보드 선택']
      }
    },
    {
      name: { zh: 'AKAI MIDI控制器', en: 'AKAI MIDI Controller', ko: 'AKAI MIDI 컨트롤러' },
      icon: '🎛️',
      steps: {
        zh: ['用USB线连接AKAI和iPad', '确保AKAI已开机', '在音乐App中选择MIDI输入'],
        en: ['Connect AKAI to iPad with USB cable', 'Make sure AKAI is powered on', 'Select MIDI input in music app'],
        ko: ['USB 케이블로 AKAI와 iPad 연결', 'AKAI 전원이 켜져 있는지 확인', '음악 앱에서 MIDI 입력 선택']
      }
    },
    {
      name: { zh: 'iPad设置', en: 'iPad Setup', ko: 'iPad 설정' },
      icon: '📱',
      steps: {
        zh: ['更新到最新iOS版本', '下载GarageBand和Simply Piano', '开启蓝牙和USB配件支持'],
        en: ['Update to latest iOS version', 'Download GarageBand and Simply Piano', 'Enable Bluetooth and USB accessory support'],
        ko: ['최신 iOS 버전으로 업데이트', 'GarageBand와 Simply Piano 다운로드', '블루투스 및 USB 액세서리 지원 활성화']
      }
    }
  ],
  troubleshooting: [
    {
      problem: { zh: 'iPad无法识别钢琴', en: 'iPad cannot recognize piano', ko: 'iPad가 피아노를 인식하지 못함' },
      solution: { zh: '尝试重新插拔USB线，或使用Apple原装转接头', en: 'Try reconnecting USB cable or use Apple original adapter', ko: 'USB 케이블을 다시 연결하거나 Apple 정품 어댑터 사용' }
    },
    {
      problem: { zh: '声音延迟', en: 'Sound delay', ko: '소리 지연' },
      solution: { zh: '关闭其他应用，降低GarageBand的音频缓冲设置', en: 'Close other apps, lower GarageBand audio buffer settings', ko: '다른 앱을 닫고 GarageBand 오디오 버퍼 설정을 낮추세요' }
    },
    {
      problem: { zh: 'MIDI键盘无响应', en: 'MIDI keyboard not responding', ko: 'MIDI 키보드가 응답하지 않음' },
      solution: { zh: '检查MIDI通道设置，确保与App设置匹配', en: 'Check MIDI channel settings, ensure they match app settings', ko: 'MIDI 채널 설정을 확인하고 앱 설정과 일치하는지 확인' }
    }
  ]
};

// Get today's date in YYYY-MM-DD format
const getTodayDate = () => {
  const now = new Date();
  return now.toISOString().split('T')[0];
};

// Find today's song or the closest upcoming song
const findCurrentSong = (songs: Song[]) => {
  const today = getTodayDate();
  const todaySong = songs.find(s => s.date === today);
  if (todaySong) return todaySong;
  
  const upcoming = songs.find(s => s.date > today);
  if (upcoming) return upcoming;
  
  return songs[songs.length - 1];
};

export default function Home() {
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [activeTab, setActiveTab] = useState("today");
  const [showCelebration, setShowCelebration] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [parentNote, setParentNote] = useState('');
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('piano-journey-language');
      if (saved && ['zh', 'en', 'ko'].includes(saved)) {
        return saved as Language;
      }
    }
    return 'zh';
  });
  
  const { progress, isLoaded, toggleTask, getDayProgress, unlockBadge } = useProgress();

  // Translation helper
  const t = (key: string): string => translations[language][key] || key;

  // Save language preference
  useEffect(() => {
    localStorage.setItem('piano-journey-language', language);
  }, [language]);

  // Set initial song
  useEffect(() => {
    if (!selectedSong) {
      setSelectedSong(findCurrentSong(playlist));
    }
  }, [selectedSong]);

  // Check for new badges
  useEffect(() => {
    if (!isLoaded) return;
    
    badges.forEach(badge => {
      if (!progress.unlockedBadges.includes(badge.id) && badge.condition(progress.stats)) {
        unlockBadge(badge.id);
        setShowCelebration(true);
        const badgeName = language === 'zh' ? badge.name : language === 'en' ? badge.nameEn : badge.nameKr;
        toast.success(`${t('toast.badgeUnlocked')}${badgeName}！`, {
          duration: 5000,
        });
        setTimeout(() => setShowCelebration(false), 3000);
      }
    });
  }, [progress.stats, progress.unlockedBadges, isLoaded, unlockBadge, language]);

  const currentDayProgress = useMemo(() => {
    if (!selectedSong) return null;
    return getDayProgress(selectedSong.date);
  }, [selectedSong, getDayProgress]);

  const overallProgress = useMemo(() => {
    return (progress.stats.completedDays / playlist.length) * 100;
  }, [progress.stats.completedDays]);

  const handleTaskToggle = (task: 'listened' | 'replicated' | 'created') => {
    if (!selectedSong) return;
    toggleTask(selectedSong.date, task);
    
    const dayProgress = getDayProgress(selectedSong.date);
    const newValue = !dayProgress[task];
    
    if (newValue) {
      toast.success(t('toast.taskComplete'), {
        icon: <Star className="w-4 h-4 text-amber-500" />,
      });
    }
  };

  const handleQuizAnswer = (index: number) => {
    setQuizAnswer(index);
  };

  const handleSaveNote = () => {
    if (!selectedSong) return;
    const notes = JSON.parse(localStorage.getItem('piano-journey-notes') || '{}');
    notes[selectedSong.date] = parentNote;
    localStorage.setItem('piano-journey-notes', JSON.stringify(notes));
    toast.success(t('verify.saved'));
  };

  // Load parent note for current song
  useEffect(() => {
    if (selectedSong) {
      const notes = JSON.parse(localStorage.getItem('piano-journey-notes') || '{}');
      setParentNote(notes[selectedSong.date] || '');
      setQuizAnswer(null);
    }
  }, [selectedSong]);

  // Get localized content from song
  const getSongTitle = (song: Song) => {
    if (language === 'zh') return song.title;
    if (language === 'en') return song.titleEn;
    return song.titleKr;
  };

  const getSongComposer = (song: Song) => {
    if (language === 'zh') return song.composer;
    if (language === 'en') return song.composerEn;
    return song.composerKr;
  };

  const getSongDescription = (song: Song) => {
    if (language === 'zh') return song.descriptionCn;
    if (language === 'en') return song.descriptionEn;
    return song.descriptionKr;
  };

  const getSongStory = (song: Song) => {
    if (language === 'zh') return song.storyCn;
    if (language === 'en') return song.storyEn;
    return song.storyKr;
  };

  const getTaskDescription = (song: Song, task: 'listen' | 'replicate' | 'create') => {
    const taskMap = {
      listen: { zh: 'listenCn', en: 'listenEn', ko: 'listenKr' },
      replicate: { zh: 'replicateCn', en: 'replicateEn', ko: 'replicateKr' },
      create: { zh: 'createCn', en: 'createEn', ko: 'createKr' }
    };
    const key = taskMap[task][language] as keyof typeof song.tasks;
    return song.tasks[key];
  };

  const getBadgeName = (badge: typeof badges[0]) => {
    if (language === 'zh') return badge.name;
    if (language === 'en') return badge.nameEn;
    return badge.nameKr;
  };

  const getBadgeDescription = (badge: typeof badges[0]) => {
    if (language === 'zh') return badge.description;
    if (language === 'en') return badge.descriptionEn;
    return badge.descriptionKr;
  };

  const currentLang = languages.find(l => l.code === language);

  if (!selectedSong || !isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Music className="w-12 h-12 text-primary" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="fixed inset-0 music-pattern-bg pointer-events-none" />
      
      {/* Celebration Confetti */}
      <AnimatePresence>
        {showCelebration && (
          <div className="fixed inset-0 pointer-events-none z-50">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 rounded-full"
                style={{
                  left: `${Math.random() * 100}%`,
                  backgroundColor: ['#f59e0b', '#ec4899', '#8b5cf6', '#10b981'][i % 4],
                }}
                initial={{ top: -20, opacity: 1 }}
                animate={{ 
                  top: '100%', 
                  opacity: 0,
                  rotate: Math.random() * 720,
                }}
                exit={{ opacity: 0 }}
                transition={{ 
                  duration: 2 + Math.random(), 
                  delay: Math.random() * 0.5,
                  ease: "easeOut"
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <img 
                  src="/images/hero-piano.png" 
                  alt="Piano Journey" 
                  className="w-12 h-12 object-contain rounded-lg"
                />
              </motion.div>
              <div>
                <h1 className="font-display text-xl font-bold text-foreground">
                  {t('app.title')}
                </h1>
                <p className="text-xs text-muted-foreground">{t('app.subtitle')}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Language Switcher */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="gap-2 text-amber-700 hover:bg-amber-100/50"
                  >
                    <Globe className="h-4 w-4" />
                    <span className="hidden sm:inline">{currentLang?.flag} {currentLang?.label}</span>
                    <span className="sm:hidden">{currentLang?.flag}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-background border-amber-200">
                  {languages.map((lang) => (
                    <DropdownMenuItem
                      key={lang.code}
                      onClick={() => setLanguage(lang.code)}
                      className={`cursor-pointer ${language === lang.code ? 'bg-amber-100' : ''}`}
                    >
                      <span className="mr-2">{lang.flag}</span>
                      {lang.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Streak Display */}
              <div className="flex items-center gap-2 px-3 py-1.5 bg-accent rounded-full">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="font-display font-bold text-sm">
                  {progress.currentStreak}{t('app.days')}
                </span>
              </div>
              
              {/* Progress */}
              <div className="hidden sm:flex items-center gap-2">
                <Progress value={overallProgress} className="w-24 h-2" />
                <span className="text-xs text-muted-foreground">
                  {progress.stats.completedDays}/{playlist.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-flex">
            <TabsTrigger value="today" className="gap-2">
              <Music className="w-4 h-4" />
              <span className="hidden sm:inline">{t('tab.today')}</span>
            </TabsTrigger>
            <TabsTrigger value="calendar" className="gap-2">
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">{t('tab.calendar')}</span>
            </TabsTrigger>
            <TabsTrigger value="badges" className="gap-2">
              <Trophy className="w-4 h-4" />
              <span className="hidden sm:inline">{t('tab.badges')}</span>
            </TabsTrigger>
            <TabsTrigger value="tools" className="gap-2">
              <Wrench className="w-4 h-4" />
              <span className="hidden sm:inline">{t('tab.tools')}</span>
            </TabsTrigger>
            <TabsTrigger value="art" className="gap-2">
              <Palette className="w-4 h-4" />
              <span className="hidden sm:inline">{t('tab.art')}</span>
            </TabsTrigger>
            <TabsTrigger value="verify" className="gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span className="hidden sm:inline">{t('tab.verify')}</span>
            </TabsTrigger>
          </TabsList>

          {/* Today's Song */}
          <TabsContent value="today" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Song Card */}
              <div className="lg:col-span-2 space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="overflow-hidden card-hover">
                    <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20">
                      <img 
                        src="/images/hero-piano.png" 
                        alt={getSongTitle(selectedSong)}
                        className="absolute inset-0 w-full h-full object-cover opacity-50"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <Badge variant="secondary" className="mb-2">
                          {selectedSong.date}
                        </Badge>
                        <h2 className="font-display text-2xl font-bold text-foreground">
                          {getSongTitle(selectedSong)}
                        </h2>
                        <p className="text-muted-foreground">
                          {language !== 'zh' && selectedSong.title + ' · '}
                          {getSongComposer(selectedSong)}
                        </p>
                      </div>
                    </div>
                    
                    <CardContent className="p-6 space-y-6">
                      {/* Music Player Links */}
                      <div className="grid sm:grid-cols-2 gap-3">
                        {/* YouTube Music */}
                        <a 
                          href={selectedSong.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block p-4 rounded-lg bg-gradient-to-r from-red-500/10 to-red-600/10 border border-red-500/20 hover:border-red-500/40 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-red-500 flex items-center justify-center">
                              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm4.95 16.95l-6.6-3.81V7.05l6.6 3.81v6.09z"/>
                              </svg>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-foreground truncate">{t('music.youtube')}</p>
                            </div>
                            <ExternalLink className="w-4 h-4 text-muted-foreground shrink-0" />
                          </div>
                        </a>

                        {/* Apple Music */}
                        <a 
                          href={selectedSong.appleMusicUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block p-4 rounded-lg bg-gradient-to-r from-pink-500/10 to-pink-600/10 border border-pink-500/20 hover:border-pink-500/40 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-red-500 flex items-center justify-center">
                              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.802.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03c.525 0 1.048-.034 1.57-.1.823-.106 1.597-.35 2.296-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.042-1.8-.6-1.965-1.483-.18-.965.39-1.93 1.343-2.257.306-.104.617-.198.93-.27.378-.087.763-.155 1.14-.254.274-.072.41-.24.412-.525.004-.987.003-1.975.003-2.962v-.228c-1.967.476-3.9.943-5.856 1.418v6.48c0 .327-.04.65-.14.963-.185.58-.54 1.033-1.073 1.333-.39.22-.816.32-1.257.36-.973.09-1.886-.49-2.14-1.39-.24-.85.12-1.79.9-2.22.39-.22.82-.34 1.26-.41.4-.07.8-.14 1.19-.23.34-.08.51-.27.52-.62v-8.07c0-.3.06-.59.2-.86.17-.32.44-.54.78-.63.2-.05.4-.09.6-.12 2.52-.52 5.03-1.04 7.55-1.56.12-.02.24-.04.36-.04.43 0 .72.28.72.7v.01z"/>
                              </svg>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-foreground truncate">{t('music.apple')}</p>
                            </div>
                            <ExternalLink className="w-4 h-4 text-muted-foreground shrink-0" />
                          </div>
                        </a>
                      </div>

                      {/* Tasks */}
                      <div className="space-y-3">
                        <h3 className="font-display font-semibold flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-primary" />
                          {t('today.tasks')}
                        </h3>
                        
                        <TaskItem
                          icon={<Headphones className="w-4 h-4" />}
                          title={t('task.listen')}
                          description={getTaskDescription(selectedSong, 'listen')}
                          completed={currentDayProgress?.listened || false}
                          onToggle={() => handleTaskToggle('listened')}
                        />
                        
                        <TaskItem
                          icon={<Piano className="w-4 h-4" />}
                          title={t('task.replicate')}
                          description={getTaskDescription(selectedSong, 'replicate')}
                          completed={currentDayProgress?.replicated || false}
                          onToggle={() => handleTaskToggle('replicated')}
                        />
                        
                        <TaskItem
                          icon={<Music className="w-4 h-4" />}
                          title={t('task.create')}
                          description={getTaskDescription(selectedSong, 'create')}
                          completed={currentDayProgress?.created || false}
                          onToggle={() => handleTaskToggle('created')}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Story Card */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-display">
                      <BookOpen className="w-5 h-5 text-primary" />
                      {t('today.story')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-foreground leading-relaxed">
                      {getSongStory(selectedSong)}
                    </p>
                    
                    <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-border">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">中文</p>
                        <p className="text-sm">{selectedSong.descriptionCn}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">English</p>
                        <p className="text-sm">{selectedSong.descriptionEn}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">한국어</p>
                        <p className="text-sm">{selectedSong.descriptionKr}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Quick Stats */}
                <Card>
                  <CardHeader>
                    <CardTitle className="font-display text-lg">{t('progress.title')}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{t('progress.overall')}</span>
                        <span className="font-semibold">{Math.round(overallProgress)}%</span>
                      </div>
                      <Progress value={overallProgress} className="h-3 progress-gradient" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <StatCard 
                        icon={<CheckCircle2 className="w-4 h-4 text-green-500" />}
                        label={t('progress.days')}
                        value={progress.stats.completedDays}
                      />
                      <StatCard 
                        icon={<Flame className="w-4 h-4 text-orange-500" />}
                        label={t('progress.streak')}
                        value={progress.currentStreak}
                      />
                      <StatCard 
                        icon={<Piano className="w-4 h-4 text-primary" />}
                        label={t('progress.replicated')}
                        value={progress.stats.replications}
                      />
                      <StatCard 
                        icon={<Music className="w-4 h-4 text-accent-foreground" />}
                        label={t('progress.created')}
                        value={progress.stats.creations}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Badges */}
                <Card>
                  <CardHeader>
                    <CardTitle className="font-display text-lg flex items-center justify-between">
                      <span>{t('badges.title')}</span>
                      <Badge variant="outline">{progress.unlockedBadges.length}/{badges.length}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {badges.map(badge => {
                        const isUnlocked = progress.unlockedBadges.includes(badge.id);
                        return (
                          <motion.div
                            key={badge.id}
                            className={`relative w-12 h-12 rounded-full ${isUnlocked ? 'badge-glow' : 'opacity-30 grayscale'}`}
                            whileHover={{ scale: 1.1 }}
                            title={`${getBadgeName(badge)}: ${getBadgeDescription(badge)}`}
                          >
                            <img 
                              src={badge.icon} 
                              alt={getBadgeName(badge)}
                              className="w-full h-full object-contain"
                            />
                          </motion.div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Music Links */}
                <div className="space-y-2">
                  <Button 
                    variant="outline" 
                    className="w-full gap-2"
                    onClick={() => window.open(selectedSong.youtubeUrl, '_blank')}
                  >
                    <ExternalLink className="w-4 h-4" />
                    {t('music.youtube')}
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full gap-2"
                    onClick={() => window.open(selectedSong.appleMusicUrl, '_blank')}
                  >
                    <ExternalLink className="w-4 h-4" />
                    {t('music.apple')}
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Calendar View */}
          <TabsContent value="calendar">
            <Card>
              <CardHeader>
                <CardTitle className="font-display">{t('footer.journey')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {playlist.map((song, index) => {
                    const dayProgress = getDayProgress(song.date);
                    const isComplete = dayProgress.listened && dayProgress.replicated && dayProgress.created;
                    const isToday = song.date === getTodayDate();
                    
                    return (
                      <motion.div
                        key={song.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Card 
                          className={`cursor-pointer card-hover ${isToday ? 'ring-2 ring-primary' : ''} ${isComplete ? 'bg-green-50 dark:bg-green-950/20' : ''}`}
                          onClick={() => {
                            setSelectedSong(song);
                            setActiveTab('today');
                          }}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-2">
                              <Badge variant={isToday ? "default" : "outline"} className="text-xs">
                                Day {song.id}
                              </Badge>
                              {isComplete && (
                                <CheckCircle2 className="w-5 h-5 text-green-500" />
                              )}
                            </div>
                            <h3 className="font-display font-semibold mb-1">{getSongTitle(song)}</h3>
                            <p className="text-xs text-muted-foreground">{getSongComposer(song)}</p>
                            <p className="text-xs text-muted-foreground mt-1">{song.date}</p>
                            
                            <div className="flex gap-1 mt-3">
                              <div className={`w-2 h-2 rounded-full ${dayProgress.listened ? 'bg-green-500' : 'bg-muted'}`} />
                              <div className={`w-2 h-2 rounded-full ${dayProgress.replicated ? 'bg-green-500' : 'bg-muted'}`} />
                              <div className={`w-2 h-2 rounded-full ${dayProgress.created ? 'bg-green-500' : 'bg-muted'}`} />
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Badges */}
          <TabsContent value="badges">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {badges.map((badge, index) => {
                const isUnlocked = progress.unlockedBadges.includes(badge.id);
                
                return (
                  <motion.div
                    key={badge.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className={`${isUnlocked ? 'badge-glow' : 'opacity-60'}`}>
                      <CardContent className="p-6 text-center">
                        <motion.div
                          className="w-24 h-24 mx-auto mb-4"
                          animate={isUnlocked ? { rotate: [0, 5, -5, 0] } : {}}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <img 
                            src={badge.icon} 
                            alt={getBadgeName(badge)}
                            className={`w-full h-full object-contain ${!isUnlocked ? 'grayscale' : ''}`}
                          />
                        </motion.div>
                        <h3 className="font-display font-bold text-lg mb-1">{getBadgeName(badge)}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {language === 'zh' ? badge.nameEn : language === 'en' ? badge.nameKr : badge.name}
                        </p>
                        <p className="text-sm">{getBadgeDescription(badge)}</p>
                        {isUnlocked && (
                          <Badge className="mt-3" variant="default">{t('badges.earned')}</Badge>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </TabsContent>

          {/* Tools */}
          <TabsContent value="tools" className="space-y-6">
            {/* Tools Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full">
                    <CardHeader>
                      <CardTitle className="font-display flex items-center gap-3">
                        <span className="text-3xl">{tool.icon}</span>
                        <div>
                          <div>{tool.name[language]}</div>
                          <p className="text-sm font-normal text-muted-foreground">
                            {tool.description[language]}
                          </p>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">{t('tools.tips')}</h4>
                        <ul className="space-y-1">
                          {tool.tips[language].map((tip: string, i: number) => (
                            <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                              <ChevronRight className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <Button 
                        variant="outline" 
                        className="w-full gap-2"
                        onClick={() => window.open(tool.url, '_blank')}
                      >
                        <ExternalLink className="w-4 h-4" />
                        {t('tools.open')} {tool.name[language]}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Device Setup */}
            <Card>
              <CardHeader>
                <CardTitle className="font-display">{deviceSetup.title[language]}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-3 gap-6">
                  {deviceSetup.devices.map((device, index) => (
                    <div key={index} className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{device.icon}</span>
                        <h4 className="font-semibold">{device.name[language]}</h4>
                      </div>
                      <ol className="space-y-2">
                        {device.steps[language].map((step: string, i: number) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center shrink-0">
                              {i + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-6">
                  <h4 className="font-semibold mb-4">{t('tools.faq')}</h4>
                  <div className="space-y-3">
                    {deviceSetup.troubleshooting.map((item, index) => (
                      <div key={index} className="bg-muted/50 rounded-lg p-4">
                        <p className="font-medium text-sm mb-1">{t('tools.problem')}：{item.problem[language]}</p>
                        <p className="text-sm text-muted-foreground">{t('tools.solution')}：{item.solution[language]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Art Gallery */}
          <TabsContent value="art" className="space-y-6">
            {/* Today's Related Artwork */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Artwork Display */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="overflow-hidden">
                  <CardHeader>
                    <CardTitle className="font-display flex items-center gap-2">
                      <Palette className="w-5 h-5 text-primary" />
                      {t('art.relatedWork')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {artworksByDay[selectedSong.id] && (
                      <>
                        <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                          <img 
                            src={artworksByDay[selectedSong.id].imageUrl}
                            alt={language === 'zh' ? artworksByDay[selectedSong.id].title : language === 'en' ? artworksByDay[selectedSong.id].titleEn : artworksByDay[selectedSong.id].titleKr}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="space-y-2">
                          <h3 className="font-display text-xl font-bold">
                            {language === 'zh' ? artworksByDay[selectedSong.id].title : language === 'en' ? artworksByDay[selectedSong.id].titleEn : artworksByDay[selectedSong.id].titleKr}
                          </h3>
                          <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                            <Badge variant="secondary">
                              {t('art.artist')}: {language === 'zh' ? artworksByDay[selectedSong.id].artist : language === 'en' ? artworksByDay[selectedSong.id].artistEn : artworksByDay[selectedSong.id].artistKr}
                            </Badge>
                            <Badge variant="secondary">
                              {t('art.year')}: {artworksByDay[selectedSong.id].year}
                            </Badge>
                            <Badge variant="outline">
                              {t('art.movement')}: {language === 'zh' ? artworksByDay[selectedSong.id].movement : language === 'en' ? artworksByDay[selectedSong.id].movementEn : artworksByDay[selectedSong.id].movementKr}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {language === 'zh' ? artworksByDay[selectedSong.id].descriptionCn : language === 'en' ? artworksByDay[selectedSong.id].descriptionEn : artworksByDay[selectedSong.id].descriptionKr}
                          </p>
                          <Button 
                            variant="outline" 
                            className="w-full gap-2 mt-4"
                            onClick={() => window.open(artworksByDay[selectedSong.id].googleArtsUrl, '_blank')}
                          >
                            <ExternalLink className="w-4 h-4" />
                            {t('art.viewOnGoogle')}
                          </Button>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Historical Moments */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="font-display flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-accent-foreground" />
                      {t('history.title')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {historicalEventsByDay[selectedSong.id] && (
                      <>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                          <Calendar className="w-4 h-4" />
                          {t('history.compositionYear')}: <span className="font-semibold text-foreground">{historicalEventsByDay[selectedSong.id].compositionYear}</span>
                        </div>
                        
                        <div className="space-y-4">
                          {historicalEventsByDay[selectedSong.id].events.map((event, index) => (
                            <div key={index} className="p-4 rounded-lg bg-gradient-to-br from-amber-50/50 to-rose-50/50 dark:from-amber-950/20 dark:to-rose-950/20 border border-amber-200/30">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge variant="outline" className="text-xs">
                                  {event.region === 'europe' && t('history.europe')}
                                  {event.region === 'china' && t('history.china')}
                                  {event.region === 'korea' && t('history.korea')}
                                </Badge>
                                <span className="text-xs text-muted-foreground">{event.year}</span>
                              </div>
                              <p className="text-sm mb-3">
                                {language === 'zh' ? event.eventCn : language === 'en' ? event.eventEn : event.eventKr}
                              </p>
                              <div className="flex flex-wrap gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="h-7 text-xs gap-1"
                                  onClick={() => window.open(language === 'ko' ? event.wikiUrlKr : event.wikiUrlEn, '_blank')}
                                >
                                  <ExternalLink className="w-3 h-3" />
                                  {t('history.wiki')}
                                </Button>
                                {language === 'ko' && event.namuUrl && (
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-7 text-xs gap-1"
                                    onClick={() => window.open(event.namuUrl, '_blank')}
                                  >
                                    <ExternalLink className="w-3 h-3" />
                                    {t('history.namu')}
                                  </Button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Composer-Painter Connection */}
                        <div className="mt-6 p-4 rounded-lg bg-gradient-to-br from-amber-50 to-rose-50 dark:from-amber-950/20 dark:to-rose-950/20 border border-amber-200/50">
                          <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                            <Star className="w-4 h-4 text-amber-500" />
                            {t('art.composerConnection')}
                          </h4>
                          <p className="text-xs text-muted-foreground">
                            {language === 'zh' && `${getSongComposer(selectedSong)}和${artworksByDay[selectedSong.id]?.artist || '这位画家'}生活在同一个时代，他们的作品都反映了那个时代的艺术精神。`}
                            {language === 'en' && `${getSongComposer(selectedSong)} and ${artworksByDay[selectedSong.id]?.artistEn || 'this painter'} lived in the same era, and their works both reflect the artistic spirit of that time.`}
                            {language === 'ko' && `${getSongComposer(selectedSong)}와 ${artworksByDay[selectedSong.id]?.artistKr || '이 화가'}는 같은 시대에 살았으며, 그들의 작품은 모두 그 시대의 예술적 정신을 반영합니다.`}
                          </p>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Art Gallery Grid */}
            <Card>
              <CardHeader>
                <CardTitle className="font-display">{t('art.gallery')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {Object.values(artworksByDay).slice(0, 8).map((artwork, index) => (
                    <motion.div
                      key={artwork.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="group cursor-pointer"
                      onClick={() => window.open(artwork.googleArtsUrl, '_blank')}
                    >
                      <div className="aspect-square rounded-lg overflow-hidden relative">
                        <img 
                          src={artwork.imageUrl}
                          alt={language === 'zh' ? artwork.title : language === 'en' ? artwork.titleEn : artwork.titleKr}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                          <div className="text-white">
                            <p className="font-medium text-sm">
                              {language === 'zh' ? artwork.title : language === 'en' ? artwork.titleEn : artwork.titleKr}
                            </p>
                            <p className="text-xs opacity-80">
                              {language === 'zh' ? artwork.artist : language === 'en' ? artwork.artistEn : artwork.artistKr}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Parent/Teacher Verification */}
          <TabsContent value="verify" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Quiz Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-display">
                    <Headphones className="w-5 h-5 text-primary" />
                    {t('verify.quiz')}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{t('verify.quizDesc')}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <p className="font-medium mb-4">
                      {language === 'zh' ? selectedSong.quiz.questionCn : 
                       language === 'en' ? selectedSong.quiz.questionEn : 
                       selectedSong.quiz.questionKr}
                    </p>
                    <div className="space-y-2">
                      {(language === 'zh' ? selectedSong.quiz.options : 
                        language === 'en' ? selectedSong.quiz.optionsEn : 
                        selectedSong.quiz.optionsKr).map((option, index) => (
                        <Button
                          key={index}
                          variant={quizAnswer === index ? (quizAnswer === selectedSong.quiz.correctIndex ? 'default' : 'destructive') : 'outline'}
                          className="w-full justify-start text-left h-auto py-3 px-4"
                          onClick={() => handleQuizAnswer(index)}
                        >
                          <span className="mr-2 font-bold">{String.fromCharCode(65 + index)}.</span>
                          {option}
                        </Button>
                      ))}
                    </div>
                    {quizAnswer !== null && (
                      <p className={`mt-4 text-center font-medium ${quizAnswer === selectedSong.quiz.correctIndex ? 'text-green-600' : 'text-red-600'}`}>
                        {quizAnswer === selectedSong.quiz.correctIndex ? t('verify.correct') : t('verify.incorrect')}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Task Verification */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-display">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    {t('verify.title')}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{t('verify.subtitle')}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Listen Check */}
                  <div className={`p-4 rounded-lg border ${currentDayProgress?.listened ? 'bg-green-50 border-green-200' : 'bg-muted/50 border-border'}`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{t('verify.listenCheck')}</p>
                        <p className="text-sm text-muted-foreground">{t('verify.listenCheckDesc')}</p>
                      </div>
                      <Badge variant={currentDayProgress?.listened ? 'default' : 'secondary'}>
                        {currentDayProgress?.listened ? t('verify.passed') : t('verify.notComplete')}
                      </Badge>
                    </div>
                  </div>

                  {/* Replicate Check */}
                  <div className={`p-4 rounded-lg border ${currentDayProgress?.replicated ? 'bg-green-50 border-green-200' : 'bg-muted/50 border-border'}`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{t('verify.replicateCheck')}</p>
                        <p className="text-sm text-muted-foreground">{t('verify.replicateCheckDesc')}</p>
                      </div>
                      <Badge variant={currentDayProgress?.replicated ? 'default' : 'secondary'}>
                        {currentDayProgress?.replicated ? t('verify.passed') : t('verify.notComplete')}
                      </Badge>
                    </div>
                  </div>

                  {/* Create Check */}
                  <div className={`p-4 rounded-lg border ${currentDayProgress?.created ? 'bg-green-50 border-green-200' : 'bg-muted/50 border-border'}`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{t('verify.createCheck')}</p>
                        <p className="text-sm text-muted-foreground">{t('verify.createCheckDesc')}</p>
                      </div>
                      <Badge variant={currentDayProgress?.created ? 'default' : 'secondary'}>
                        {currentDayProgress?.created ? t('verify.passed') : t('verify.notComplete')}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Parent Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-display">
                  <BookOpen className="w-5 h-5 text-primary" />
                  {t('verify.parentNote')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <textarea
                  className="w-full h-32 p-3 rounded-lg border border-border bg-background resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder={t('verify.parentNotePlaceholder')}
                  value={parentNote}
                  onChange={(e) => setParentNote(e.target.value)}
                />
                <Button onClick={handleSaveNote} className="w-full sm:w-auto">
                  {t('verify.save')}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6 mt-12">
        <div className="container text-center text-sm text-muted-foreground">
          <p>{t('app.title')} {t('app.subtitle')} · {t('footer.subtitle')}</p>
          <p className="mt-1">{t('footer.dates')} · {t('footer.journey')}</p>
        </div>
      </footer>
    </div>
  );
}

// Task Item Component
function TaskItem({ 
  icon, 
  title, 
  description, 
  completed, 
  onToggle 
}: { 
  icon: React.ReactNode;
  title: string;
  description: string;
  completed: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
        completed 
          ? 'bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-800' 
          : 'bg-card border-border hover:bg-accent'
      }`}
      onClick={onToggle}
      whileTap={{ scale: 0.98 }}
    >
      <div className={`mt-0.5 ${completed ? 'text-green-500' : 'text-muted-foreground'}`}>
        {completed ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className={completed ? 'text-green-600 dark:text-green-400' : 'text-primary'}>
            {icon}
          </span>
          <span className={`font-medium ${completed ? 'line-through text-muted-foreground' : ''}`}>
            {title}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </motion.div>
  );
}

// Stat Card Component
function StatCard({ 
  icon, 
  label, 
  value 
}: { 
  icon: React.ReactNode;
  label: string;
  value: number;
}) {
  return (
    <div className="bg-muted/50 rounded-lg p-3 text-center">
      <div className="flex items-center justify-center gap-1 mb-1">
        {icon}
        <span className="font-display font-bold text-xl">{value}</span>
      </div>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
