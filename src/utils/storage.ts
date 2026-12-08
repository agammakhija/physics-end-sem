import { UserProgressState, FlashcardGrade, FlashcardProgress } from '../types/course';

const STORAGE_KEY = 'applied_physics_robotics_v1';

export const DEFAULT_PROGRESS: UserProgressState = {
  darkMode: false,
  chapters: {},
  flashcards: {},
  examHistory: [],
};

export function loadProgress(): UserProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    return {
      darkMode: Boolean(parsed.darkMode),
      chapters: parsed.chapters ?? {},
      flashcards: parsed.flashcards ?? {},
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(state: UserProgressState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearProgress(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage failure
  }
}

const DAY_MS = 24 * 60 * 60 * 1000;

export function scheduleFlashcard(
  prev: FlashcardProgress | undefined,
  grade: FlashcardGrade,
  now = Date.now(),
): FlashcardProgress {
  const current: FlashcardProgress = prev ?? {
    dueAt: now,
    intervalDays: 0,
    ease: 2.5,
    reps: 0,
    lapses: 0,
  };

  if (grade === 'again') {
    return {
      dueAt: now + 60 * 1000, // 1 minute: comes back very soon in session
      intervalDays: 0,
      ease: Math.max(1.3, current.ease - 0.2),
      reps: 0,
      lapses: current.lapses + 1,
    };
  }

  if (grade === 'good') {
    const nextInterval =
      current.reps === 0 ? 1 : current.reps === 1 ? 3 : Math.round(current.intervalDays * current.ease);
    return {
      dueAt: now + nextInterval * DAY_MS,
      intervalDays: nextInterval,
      ease: current.ease,
      reps: current.reps + 1,
      lapses: current.lapses,
    };
  }

  // easy
  const nextInterval =
    current.reps === 0 ? 4 : Math.max(4, Math.round(current.intervalDays * (current.ease + 0.3)));
  return {
    dueAt: now + nextInterval * DAY_MS,
    intervalDays: nextInterval,
    ease: Math.min(3.2, current.ease + 0.15),
    reps: current.reps + 1,
    lapses: current.lapses,
  };
}

export function computeChapterCompletion(
  progress: UserProgressState,
  chapterId: string,
  totalPracticeCount: number,
): number {
  const ch = progress.chapters[chapterId];
  if (!ch) return 0;
  // Weight: 40% reading/sections visited (out of 6 core sections), 60% practice attempted
  const sectionScore = Math.min(1, (ch.visitedSections?.length ?? 0) / 5) * 40;
  const practiceRatio =
    totalPracticeCount > 0 ? Math.min(1, (ch.correctPracticeIds?.length ?? 0) / totalPracticeCount) : 0;
  return Math.round(sectionScore + practiceRatio * 60);
}
