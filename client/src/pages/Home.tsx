/**
 * Piano Journey - 小小钢琴家
 * Design: Musical Box Wonderland - 童趣音乐盒风格
 * - Warm amber gold + rose pink color palette
 * - Watercolor textures and floating music notes
 * - Playful animations and achievement celebrations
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
  Flame
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { playlist, badges, tools, deviceSetup, type Song } from "@/data/playlist";
import { useProgress, type DayProgress } from "@/hooks/useProgress";
import { toast } from "sonner";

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
  
  // Find the next upcoming song
  const upcoming = songs.find(s => s.date > today);
  if (upcoming) return upcoming;
  
  // If all songs are past, return the last one
  return songs[songs.length - 1];
};

export default function Home() {
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [activeTab, setActiveTab] = useState("today");
  const [showCelebration, setShowCelebration] = useState(false);
  const { progress, isLoaded, toggleTask, getDayProgress, unlockBadge } = useProgress();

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
        toast.success(`恭喜获得徽章：${badge.name}！`, {
          description: badge.description,
          duration: 5000,
        });
        setTimeout(() => setShowCelebration(false), 3000);
      }
    });
  }, [progress.stats, progress.unlockedBadges, isLoaded, unlockBadge]);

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
    
    const taskNames = {
      listened: '聆听',
      replicated: '复刻',
      created: '创作'
    };
    
    const dayProgress = getDayProgress(selectedSong.date);
    const newValue = !dayProgress[task];
    
    if (newValue) {
      toast.success(`完成${taskNames[task]}任务！`, {
        icon: <Star className="w-4 h-4 text-amber-500" />,
      });
    }
  };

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
                  小小钢琴家
                </h1>
                <p className="text-xs text-muted-foreground">Piano Journey</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Streak Display */}
              <div className="flex items-center gap-2 px-3 py-1.5 bg-accent rounded-full">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="font-display font-bold text-sm">
                  {progress.currentStreak}天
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
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-flex">
            <TabsTrigger value="today" className="gap-2">
              <Music className="w-4 h-4" />
              <span className="hidden sm:inline">今日</span>
            </TabsTrigger>
            <TabsTrigger value="calendar" className="gap-2">
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">日历</span>
            </TabsTrigger>
            <TabsTrigger value="badges" className="gap-2">
              <Trophy className="w-4 h-4" />
              <span className="hidden sm:inline">成就</span>
            </TabsTrigger>
            <TabsTrigger value="tools" className="gap-2">
              <Wrench className="w-4 h-4" />
              <span className="hidden sm:inline">工具</span>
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
                        alt={selectedSong.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-50"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <Badge variant="secondary" className="mb-2">
                          {selectedSong.date}
                        </Badge>
                        <h2 className="font-display text-2xl font-bold text-foreground">
                          {selectedSong.title}
                        </h2>
                        <p className="text-muted-foreground">
                          {selectedSong.titleEn} · {selectedSong.composer}
                        </p>
                      </div>
                    </div>
                    
                    <CardContent className="p-6 space-y-6">
                      {/* Spotify Player Link */}
                      <a 
                        href={selectedSong.spotifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block p-4 rounded-lg bg-gradient-to-r from-green-500/10 to-green-600/10 border border-green-500/20 hover:border-green-500/40 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-lg bg-green-500 flex items-center justify-center">
                            <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                            </svg>
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-foreground">{selectedSong.title}</p>
                            <p className="text-sm text-muted-foreground">{selectedSong.composer} · {selectedSong.duration}</p>
                            <p className="text-xs text-green-600 mt-1">点击在 Spotify 中播放</p>
                          </div>
                          <ExternalLink className="w-5 h-5 text-muted-foreground" />
                        </div>
                      </a>

                      {/* Tasks */}
                      <div className="space-y-3">
                        <h3 className="font-display font-semibold flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-primary" />
                          今日任务
                        </h3>
                        
                        <TaskItem
                          icon={<Headphones className="w-4 h-4" />}
                          title="聆听"
                          description={selectedSong.tasks.listen}
                          completed={currentDayProgress?.listened || false}
                          onToggle={() => handleTaskToggle('listened')}
                        />
                        
                        <TaskItem
                          icon={<Piano className="w-4 h-4" />}
                          title="复刻"
                          description={selectedSong.tasks.replicate}
                          completed={currentDayProgress?.replicated || false}
                          onToggle={() => handleTaskToggle('replicated')}
                        />
                        
                        <TaskItem
                          icon={<Music className="w-4 h-4" />}
                          title="创作"
                          description={selectedSong.tasks.create}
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
                      音乐背后的故事
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-foreground leading-relaxed">
                      {selectedSong.story}
                    </p>
                    
                    <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-border">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">中文简介</p>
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
                    <CardTitle className="font-display text-lg">学习进度</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>总体进度</span>
                        <span className="font-semibold">{Math.round(overallProgress)}%</span>
                      </div>
                      <Progress value={overallProgress} className="h-3 progress-gradient" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <StatCard 
                        icon={<CheckCircle2 className="w-4 h-4 text-green-500" />}
                        label="完成天数"
                        value={progress.stats.completedDays}
                      />
                      <StatCard 
                        icon={<Flame className="w-4 h-4 text-orange-500" />}
                        label="连续打卡"
                        value={progress.currentStreak}
                      />
                      <StatCard 
                        icon={<Piano className="w-4 h-4 text-primary" />}
                        label="复刻曲目"
                        value={progress.stats.replications}
                      />
                      <StatCard 
                        icon={<Music className="w-4 h-4 text-accent-foreground" />}
                        label="创作作品"
                        value={progress.stats.creations}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Badges */}
                <Card>
                  <CardHeader>
                    <CardTitle className="font-display text-lg flex items-center justify-between">
                      <span>已获徽章</span>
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
                            title={`${badge.name}: ${badge.description}`}
                          >
                            <img 
                              src={badge.image} 
                              alt={badge.name}
                              className="w-full h-full object-contain"
                            />
                          </motion.div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Spotify Link */}
                <Button 
                  variant="outline" 
                  className="w-full gap-2"
                  onClick={() => window.open(selectedSong.spotifyUrl, '_blank')}
                >
                  <ExternalLink className="w-4 h-4" />
                  在 Spotify 中打开
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Calendar View */}
          <TabsContent value="calendar">
            <Card>
              <CardHeader>
                <CardTitle className="font-display">19天音乐之旅</CardTitle>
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
                            <h3 className="font-display font-semibold mb-1">{song.title}</h3>
                            <p className="text-xs text-muted-foreground">{song.composer}</p>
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
                            src={badge.image} 
                            alt={badge.name}
                            className={`w-full h-full object-contain ${!isUnlocked ? 'grayscale' : ''}`}
                          />
                        </motion.div>
                        <h3 className="font-display font-bold text-lg mb-1">{badge.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{badge.nameEn}</p>
                        <p className="text-sm">{badge.description}</p>
                        {isUnlocked && (
                          <Badge className="mt-3" variant="default">已获得</Badge>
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
                          <div>{tool.name}</div>
                          <p className="text-sm font-normal text-muted-foreground">
                            {tool.description}
                          </p>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">使用技巧</h4>
                        <ul className="space-y-1">
                          {tool.tips.map((tip, i) => (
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
                        打开 {tool.name}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Device Setup */}
            <Card>
              <CardHeader>
                <CardTitle className="font-display">{deviceSetup.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-3 gap-6">
                  {deviceSetup.devices.map((device, index) => (
                    <div key={index} className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{device.icon}</span>
                        <h4 className="font-semibold">{device.name}</h4>
                      </div>
                      <ol className="space-y-2">
                        {device.steps.map((step, i) => (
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
                  <h4 className="font-semibold mb-4">常见问题</h4>
                  <div className="space-y-3">
                    {deviceSetup.troubleshooting.map((item, index) => (
                      <div key={index} className="bg-muted/50 rounded-lg p-4">
                        <p className="font-medium text-sm mb-1">问题：{item.problem}</p>
                        <p className="text-sm text-muted-foreground">解决：{item.solution}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6 mt-12">
        <div className="container text-center text-sm text-muted-foreground">
          <p>小小钢琴家 Piano Journey · 和女儿一起探索古典音乐的美妙世界</p>
          <p className="mt-1">2026年1月13日 - 1月31日 · 19天音乐之旅</p>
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
