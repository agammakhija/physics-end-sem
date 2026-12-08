import { useEffect, useState } from 'react';
import { ALL_CHAPTERS, ALL_QUESTIONS, CHAPTER_MAP } from './data/chapters';
import { AppView, Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ChapterPage } from './pages/ChapterPage';
import { FormulaSheetPage } from './pages/FormulaSheetPage';
import { FlashcardsPage } from './pages/FlashcardsPage';
import { ExamModePage } from './pages/ExamModePage';
import { ProgressPage } from './pages/ProgressPage';
import { AiGeneratorPage } from './pages/AiGeneratorPage';
import { ExamAttemptRecord, FlashcardGrade, UserProgressState } from './types/course';
import {
  DEFAULT_PROGRESS,
  clearProgress,
  loadProgress,
  saveProgress,
  scheduleFlashcard,
} from './utils/storage';

export default function App() {
  const [view, setView] = useState<AppView>({ kind: 'home' });
  const [progress, setProgress] = useState<UserProgressState>(() => loadProgress());
  const [storageOk, setStorageOk] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [progress.darkMode]);

  const updateProgress = (updater: (prev: UserProgressState) => UserProgressState) => {
    setProgress((prev) => {
      const next = updater(prev);
      const ok = saveProgress(next);
      setStorageOk(ok);
      return next;
    });
  };

  const handleMarkSection = (chapterId: string, sectionKey: string) => {
    updateProgress((prev) => {
      const ch = prev.chapters[chapterId] ?? {
        visitedSections: [],
        completedPracticeIds: [],
        correctPracticeIds: [],
        attemptedPracticeIds: [],
      };
      if (ch.visitedSections.includes(sectionKey)) return prev;
      return {
        ...prev,
        chapters: {
          ...prev.chapters,
          [chapterId]: {
            ...ch,
            visitedSections: [...ch.visitedSections, sectionKey],
          },
        },
      };
    });
  };

  const handleRecordPractice = (chapterId: string, questionId: string, isCorrect: boolean) => {
    updateProgress((prev) => {
      const ch = prev.chapters[chapterId] ?? {
        visitedSections: [],
        completedPracticeIds: [],
        correctPracticeIds: [],
        attemptedPracticeIds: [],
      };
      const attempted = ch.attemptedPracticeIds.includes(questionId)
        ? ch.attemptedPracticeIds
        : [...ch.attemptedPracticeIds, questionId];
      const correct =
        isCorrect && !ch.correctPracticeIds.includes(questionId)
          ? [...ch.correctPracticeIds, questionId]
          : ch.correctPracticeIds;
      return {
        ...prev,
        chapters: {
          ...prev.chapters,
          [chapterId]: {
            ...ch,
            attemptedPracticeIds: attempted,
            correctPracticeIds: correct,
          },
        },
      };
    });
  };

  const handleGradeCard = (cardId: string, grade: FlashcardGrade) => {
    updateProgress((prev) => ({
      ...prev,
      flashcards: {
        ...prev.flashcards,
        [cardId]: scheduleFlashcard(prev.flashcards[cardId], grade),
      },
    }));
  };

  const handleSaveExam = (record: ExamAttemptRecord) => {
    updateProgress((prev) => ({
      ...prev,
      examHistory: [record, ...prev.examHistory].slice(0, 20),
    }));
  };

  const handleResetAll = () => {
    clearProgress();
    setProgress({ ...DEFAULT_PROGRESS, darkMode: progress.darkMode });
  };

  const openChapter = (chapterId: string) => {
    setView({ kind: 'chapter', chapterId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentChapter = view.kind === 'chapter' ? CHAPTER_MAP[view.chapterId] : undefined;

  return (
    <Layout
      view={view}
      onNavigate={setView}
      darkMode={progress.darkMode}
      onToggleDark={() => updateProgress((p) => ({ ...p, darkMode: !p.darkMode }))}
      storageOk={storageOk}
      chapters={ALL_CHAPTERS}
    >
      {view.kind === 'home' && (
        <HomePage chapters={ALL_CHAPTERS} progress={progress} onNavigate={setView} />
      )}

      {view.kind === 'chapter' && currentChapter && (
        <ChapterPage
          chapter={currentChapter}
          allChapters={ALL_CHAPTERS}
          progress={progress}
          onBackHome={() => setView({ kind: 'home' })}
          onSelectChapter={openChapter}
          onMarkSection={handleMarkSection}
          onRecordPractice={handleRecordPractice}
        />
      )}

      {view.kind === 'formulas' && (
        <FormulaSheetPage chapters={ALL_CHAPTERS} onOpenChapter={openChapter} />
      )}

      {view.kind === 'flashcards' && (
        <FlashcardsPage
          chapters={ALL_CHAPTERS}
          flashcardProgress={progress.flashcards}
          onGradeCard={handleGradeCard}
        />
      )}

      {view.kind === 'exam' && (
        <ExamModePage
          chapters={ALL_CHAPTERS}
          allQuestions={ALL_QUESTIONS}
          onSaveAttempt={handleSaveExam}
          onOpenChapter={openChapter}
        />
      )}

      {view.kind === 'ai' && (
        <AiGeneratorPage
          chapters={ALL_CHAPTERS}
          progress={progress}
          initialPrompt={view.initialPrompt}
          onOpenChapter={openChapter}
          onRecordPractice={handleRecordPractice}
        />
      )}

      {view.kind === 'progress' && (
        <ProgressPage
          chapters={ALL_CHAPTERS}
          progress={progress}
          onOpenChapter={openChapter}
          onOpenFlashcards={() => setView({ kind: 'flashcards' })}
          onPracticeTopicsWithAI={(topicPrompt) => setView({ kind: 'ai', initialPrompt: topicPrompt })}
          onResetAll={handleResetAll}
        />
      )}
    </Layout>
  );
}
