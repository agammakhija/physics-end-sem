import React from 'react';
import { BarChart3, Layers, AlertTriangle, CheckCircle2, ArrowRight, Trash2, Sparkles } from 'lucide-react';
import { ChapterData, UserProgressState } from '../types/course';
import { computeChapterCompletion } from '../utils/storage';

interface ProgressPageProps {
  chapters: ChapterData[];
  progress: UserProgressState;
  onOpenChapter: (chapterId: string) => void;
  onOpenFlashcards: () => void;
  onPracticeTopicsWithAI: (topicPrompt: string) => void;
  onResetAll: () => void;
}

export const ProgressPage: React.FC<ProgressPageProps> = ({
  chapters,
  progress,
  onOpenChapter,
  onOpenFlashcards,
  onPracticeTopicsWithAI,
  onResetAll,
}) => {
  const now = Date.now();
  const totalCards = chapters.reduce((s, ch) => s + ch.definitions.length + ch.formulas.length, 0);
  const dueCards = chapters.reduce((s, ch) => {
    const defDue = ch.definitions.filter((d) => {
      const p = progress.flashcards[`def:${d.id}`];
      return !p || p.dueAt <= now;
    }).length;
    const formDue = ch.formulas.filter((f) => {
      const p = progress.flashcards[`form:${f.id}`];
      return !p || p.dueAt <= now;
    }).length;
    return s + defDue + formDue;
  }, 0);

  const chapterStats = chapters.map((ch) => {
    const cp = progress.chapters[ch.id];
    const attempted = cp?.attemptedPracticeIds.length ?? 0;
    const correct = cp?.correctPracticeIds.length ?? 0;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : null;
    const completion = computeChapterCompletion(progress, ch.id, ch.practiceQuestions.length);
    return { ch, attempted, correct, accuracy, completion };
  });

  const chaptersDone = chapterStats.filter((s) => s.completion >= 90).length;

  // Weakest 3 topics: prioritize attempted with lowest accuracy, then unstarted/lowest completion
  const weakest3 = [...chapterStats]
    .sort((a, b) => {
      const scoreA = a.accuracy !== null ? a.accuracy : a.completion - 1;
      const scoreB = b.accuracy !== null ? b.accuracy : b.completion - 1;
      return scoreA - scoreB;
    })
    .slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-rose-600 dark:text-rose-400" /> Progress Dashboard
          </h1>
          <p className="text-sm text-slate-500">Track chapter completion, quiz accuracy, due flashcards, and weak topics.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (window.confirm('Reset all saved progress, flashcards, and exam history?')) {
              onResetAll();
            }
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-semibold hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" /> Reset Progress
        </button>
      </div>

      {/* Top KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs text-slate-500">Chapters Done (≥90%)</div>
          <div className="text-2xl font-bold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            {chaptersDone} / {chapters.length}
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenFlashcards}
          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1 text-left hover:border-indigo-400 cursor-pointer"
        >
          <div className="text-xs text-slate-500">Flashcards Due Today</div>
          <div className="text-2xl font-bold flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
            <Layers className="w-5 h-5" />
            {dueCards} <span className="text-xs font-normal text-slate-400">/ {totalCards} total</span>
          </div>
        </button>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-1">
          <div className="text-xs text-slate-500">Mock Exams Taken</div>
          <div className="text-2xl font-bold">{progress.examHistory.length}</div>
        </div>
      </div>

      {/* Weakest 3 Topics */}
      <div className="rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50/70 dark:bg-amber-950/30 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-bold text-sm sm:text-base flex items-center gap-2 text-amber-900 dark:text-amber-200">
            <AlertTriangle className="w-4 h-4" /> Weakest 3 Topics to Focus On Next
          </div>
          <button
            type="button"
            onClick={() => onPracticeTopicsWithAI(weakest3.map((w) => `${w.ch.code} ${w.ch.shortTitle}`).join(', '))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" /> Drill These with AI
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {weakest3.map((w) => (
            <button
              key={w.ch.id}
              type="button"
              onClick={() => onOpenChapter(w.ch.id)}
              className="rounded-xl bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-800 p-3.5 text-left hover:border-indigo-500 transition-colors cursor-pointer space-y-1"
            >
              <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{w.ch.code}</div>
              <div className="font-semibold text-sm">{w.ch.shortTitle}</div>
              <div className="text-xs text-slate-500 flex items-center justify-between pt-1">
                <span>
                  {w.accuracy !== null ? `Quiz accuracy: ${w.accuracy}%` : `Completion: ${w.completion}%`}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-indigo-500" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Per-Chapter Quiz Accuracy */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 font-bold text-sm sm:text-base">
          Quiz Accuracy &amp; Completion by Chapter
        </div>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {chapterStats.map((s) => (
            <button
              key={s.ch.id}
              type="button"
              onClick={() => onOpenChapter(s.ch.id)}
              className="w-full px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer"
            >
              <div className="min-w-[180px]">
                <span className="text-xs font-bold mr-2 px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                  {s.ch.code}
                </span>
                <span className="text-sm font-medium">{s.ch.title}</span>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="text-slate-500">
                  Practice: {s.correct}/{s.ch.practiceQuestions.length}
                </span>
                <span className="font-semibold w-24 text-right">
                  {s.accuracy !== null ? `Acc: ${s.accuracy}%` : 'Not quizzed'}
                </span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400 w-12 text-right">
                  {s.completion}%
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Exam history */}
      {progress.examHistory.length > 0 && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2">
          <h2 className="font-bold text-sm sm:text-base">Recent Exam Mode Attempts</h2>
          <div className="space-y-2 text-xs sm:text-sm">
            {progress.examHistory.slice(0, 5).map((ex) => (
              <div key={ex.id} className="flex flex-wrap justify-between bg-slate-50 dark:bg-slate-800/50 px-3 py-2 rounded-lg">
                <span>
                  {ex.durationMinutes}-min paper ({new Date(ex.dateIso).toLocaleDateString()})
                </span>
                <span className="font-bold">
                  {ex.score}/{ex.total} ({Math.round((ex.score / ex.total) * 100)}%) •{' '}
                  {Math.round(ex.avgSecondsPerQuestion)}s/Q
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
