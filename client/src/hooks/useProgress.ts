import { useState, useEffect, useCallback } from 'react';

export interface BadgeStats {
  completedDays: number;
  streak: number;
  replications: number;
  creations: number;
  explorations: number;
  daysCompleted: number;
  replicated: number;
  created: number;
  soundsExplored: number;
}

export interface DayProgress {
  date: string;
  listened: boolean;
  replicated: boolean;
  created: boolean;
  quizPassed: boolean;
  completedAt?: string;
}

export interface Progress {
  days: Record<string, DayProgress>;
  stats: BadgeStats;
  unlockedBadges: string[];
  currentStreak: number;
  lastCompletedDate?: string;
}

const STORAGE_KEY = 'piano-journey-progress';

const initialProgress: Progress = {
  days: {},
  stats: {
    completedDays: 0,
    streak: 0,
    replications: 0,
    creations: 0,
    explorations: 0,
    daysCompleted: 0,
    replicated: 0,
    created: 0,
    soundsExplored: 0,
  },
  unlockedBadges: [],
  currentStreak: 0,
};

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(initialProgress);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setProgress(parsed);
      } catch (e) {
        console.error('Failed to parse saved progress:', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }
  }, [progress, isLoaded]);

  // Calculate streak
  const calculateStreak = useCallback((days: Record<string, DayProgress>) => {
    const sortedDates = Object.keys(days)
      .filter(date => {
        const day = days[date];
        return day.listened && day.replicated && day.created;
      })
      .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

    if (sortedDates.length === 0) return 0;

    let streak = 1;
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    // Check if the most recent completion is today or yesterday
    if (sortedDates[0] !== today && sortedDates[0] !== yesterday) {
      return 0; // Streak broken
    }

    for (let i = 1; i < sortedDates.length; i++) {
      const current = new Date(sortedDates[i - 1]);
      const prev = new Date(sortedDates[i]);
      const diff = (current.getTime() - prev.getTime()) / 86400000;
      
      if (diff === 1) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  }, []);

  // Toggle task completion
  const toggleTask = useCallback((date: string, task: 'listened' | 'replicated' | 'created') => {
    setProgress(prev => {
      const dayProgress = prev.days[date] || {
        date,
        listened: false,
        replicated: false,
        created: false,
      };

      const newDayProgress = {
        ...dayProgress,
        [task]: !dayProgress[task],
      };

      // Check if day is fully completed
      const isComplete = newDayProgress.listened && newDayProgress.replicated && newDayProgress.created;
      if (isComplete && !newDayProgress.completedAt) {
        newDayProgress.completedAt = new Date().toISOString();
      }

      const newDays = {
        ...prev.days,
        [date]: newDayProgress,
      };

      // Recalculate stats
      const completedDays = Object.values(newDays).filter(
        d => d.listened && d.replicated && d.created
      ).length;

      const replications = Object.values(newDays).filter(d => d.replicated).length;
      const creations = Object.values(newDays).filter(d => d.created).length;
      const streak = calculateStreak(newDays);

      return {
        ...prev,
        days: newDays,
        stats: {
          ...prev.stats,
          completedDays,
          replications,
          creations,
          streak,
          daysCompleted: completedDays,
          replicated: replications,
          created: creations,
          soundsExplored: prev.stats.soundsExplored,
        },
        currentStreak: streak,
        lastCompletedDate: isComplete ? date : prev.lastCompletedDate,
      };
    });
  }, [calculateStreak]);

  // Increment exploration count
  const incrementExplorations = useCallback(() => {
    setProgress(prev => ({
      ...prev,
      stats: {
        ...prev.stats,
        explorations: prev.stats.explorations + 1,
        soundsExplored: prev.stats.soundsExplored + 1,
      },
    }));
  }, []);

  // Unlock badge
  const unlockBadge = useCallback((badgeId: string) => {
    setProgress(prev => {
      if (prev.unlockedBadges.includes(badgeId)) return prev;
      return {
        ...prev,
        unlockedBadges: [...prev.unlockedBadges, badgeId],
      };
    });
  }, []);

  // Get day progress
  const getDayProgress = useCallback((date: string): DayProgress => {
    return progress.days[date] || {
      date,
      listened: false,
      replicated: false,
      created: false,
    };
  }, [progress.days]);

  // Reset progress
  const resetProgress = useCallback(() => {
    setProgress(initialProgress);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    progress,
    isLoaded,
    toggleTask,
    incrementExplorations,
    unlockBadge,
    getDayProgress,
    resetProgress,
  };
}
