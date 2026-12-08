export type UnitId = 'A' | 'B' | 'C' | 'D';

export interface UnitMeta {
  id: UnitId;
  title: string;
  subtitle: string;
  chapterIds: string[];
  accent: string;
}

export interface DefinitionItem {
  id: string;
  term: string;
  definition: string;
  examNote?: string;
}

export interface FormulaSymbol {
  symbol: string;
  meaning: string;
  unit: string;
}

export interface FormulaItem {
  id: string;
  name: string;
  latex: string;
  symbols: FormulaSymbol[];
  whenApplies: string;
  whenNotApplies: string;
  derivation: string;
  dimensionalCheck: string;
  teacherCheckNote?: string;
}

export interface TableBlock {
  title: string;
  headers: string[];
  rows: string[][];
  note?: string;
}

export interface ExtraNoteBlock {
  title: string;
  items: string[];
  teacherCheck?: string;
  verifyBadge?: string;
}

export interface WorkedStep {
  prompt: string;
  explanation: string;
  latex?: string;
  result?: string;
}

export interface WorkedExample {
  id: string;
  title: string;
  problem: string;
  steps: WorkedStep[];
  finalAnswer: string;
  numericValue?: number;
  numericUnit?: string;
}

export interface TrapItem {
  id: string;
  wrong: string;
  correct: string;
  why: string;
}

export type QuestionDifficulty = 'Easy' | 'Moderate' | 'Difficult';

export interface McqOption {
  text: string;
  isCorrect: boolean;
  explanation: string;
}

export interface BaseQuestion {
  id: string;
  chapterId: string;
  difficulty: QuestionDifficulty;
  question: string;
}

export interface McqQuestion extends BaseQuestion {
  type: 'mcq';
  options: McqOption[];
}

export interface NumericalQuestion extends BaseQuestion {
  type: 'numerical';
  correctValue: number;
  unit: string;
  tolerancePct?: number;
  solutionExplanation: string;
  hint?: string;
}

export interface ShortQuestion extends BaseQuestion {
  type: 'short';
  modelAnswer: string;
  checklist: string[];
  explanation: string;
}

export type PracticeQuestion = McqQuestion | NumericalQuestion | ShortQuestion;

export interface VerifyBadgeInfo {
  label: string;
  detail: string;
}

export interface ChapterData {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  unit: UnitId;
  verifyBadge?: VerifyBadgeInfo;
  whyThisMatters: string;
  intuition: string[];
  definitions: DefinitionItem[];
  formulas: FormulaItem[];
  extraTables?: TableBlock[];
  extraNotes?: ExtraNoteBlock[];
  workedExamples: WorkedExample[];
  traps: TrapItem[];
  practiceQuestions: PracticeQuestion[];
  summary: {
    definitions: string[];
    formulas: { label: string; latex: string }[];
    takeaway: string;
  };
}

export type FlashcardGrade = 'again' | 'good' | 'easy';

export interface FlashcardProgress {
  dueAt: number; // timestamp ms
  intervalDays: number;
  ease: number;
  reps: number;
  lapses: number;
}

export interface ChapterProgress {
  visitedSections: string[];
  completedPracticeIds: string[];
  correctPracticeIds: string[];
  attemptedPracticeIds: string[];
}

export interface ExamAttemptRecord {
  id: string;
  dateIso: string;
  durationMinutes: number;
  score: number;
  total: number;
  avgSecondsPerQuestion: number;
  byChapter: Record<string, { correct: number; total: number }>;
}

export interface UserProgressState {
  darkMode: boolean;
  chapters: Record<string, ChapterProgress>;
  flashcards: Record<string, FlashcardProgress>;
  examHistory: ExamAttemptRecord[];
}
