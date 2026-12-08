import { UNIT_A_CHAPTERS } from './unitA';
import { UNIT_B_CHAPTERS } from './unitB';
import { UNIT_C_CHAPTERS } from './unitC';
import { UNIT_D1_CHAPTERS } from './unitD1';
import { UNIT_D2_CHAPTERS } from './unitD2';
import { ChapterData, PracticeQuestion } from '../../types/course';

export const ALL_CHAPTERS: ChapterData[] = [
  ...UNIT_A_CHAPTERS,
  ...UNIT_B_CHAPTERS,
  ...UNIT_C_CHAPTERS,
  ...UNIT_D1_CHAPTERS,
  ...UNIT_D2_CHAPTERS,
];

export const CHAPTER_MAP: Record<string, ChapterData> = Object.fromEntries(
  ALL_CHAPTERS.map((ch) => [ch.id, ch]),
);

export const ALL_QUESTIONS: PracticeQuestion[] = ALL_CHAPTERS.flatMap((ch) => ch.practiceQuestions);
