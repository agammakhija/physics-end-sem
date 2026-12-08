import React, { useEffect, useState } from 'react';
import { Clock, GraduationCap, CheckCircle2, XCircle, ArrowRight, RotateCcw } from 'lucide-react';
import { ChapterData, ExamAttemptRecord, PracticeQuestion } from '../types/course';
import { RichText } from '../components/MathText';

interface ExamModePageProps {
  chapters: ChapterData[];
  allQuestions: PracticeQuestion[];
  onSaveAttempt: (record: ExamAttemptRecord) => void;
  onOpenChapter: (chapterId: string) => void;
}

function buildExamPaper(allQuestions: PracticeQuestion[], count: number): PracticeQuestion[] {
  const numericals = allQuestions.filter((q) => q.type === 'numerical');
  const mcqs = allQuestions.filter((q) => q.type === 'mcq');

  const shuffle = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  // Weight ~65% numericals, ~35% MCQs
  const targetNum = Math.min(numericals.length, Math.round(count * 0.65));
  const targetMcq = Math.min(mcqs.length, count - targetNum);

  const pickedNum = shuffle(numericals).slice(0, targetNum);
  const pickedMcq = shuffle(mcqs).slice(0, targetMcq);
  return shuffle([...pickedNum, ...pickedMcq]);
}

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const ExamModePage: React.FC<ExamModePageProps> = ({
  chapters,
  allQuestions,
  onSaveAttempt,
  onOpenChapter,
}) => {
  const [phase, setPhase] = useState<'setup' | 'running' | 'results'>('setup');
  const [durationMin, setDurationMin] = useState<30 | 60 | 90>(30);
  const [paper, setPaper] = useState<PracticeQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [mcqChoice, setMcqChoice] = useState<Record<string, number>>({});
  const [numVal, setNumVal] = useState<Record<string, string>>({});
  const [timePerQ, setTimePerQ] = useState<Record<string, number>>({});
  const [lastTickAt, setLastTickAt] = useState<number>(Date.now());
  const [finalRecord, setFinalRecord] = useState<ExamAttemptRecord | null>(null);

  const chapterMap = new Map(chapters.map((c) => [c.id, c]));

  const commitQuestionTime = (qId: string) => {
    const now = Date.now();
    const deltaSec = (now - lastTickAt) / 1000;
    setTimePerQ((prev) => ({ ...prev, [qId]: (prev[qId] ?? 0) + deltaSec }));
    setLastTickAt(now);
  };

  const startExam = (mins: 30 | 60 | 90) => {
    const qCount = mins === 30 ? 15 : mins === 60 ? 30 : 45;
    const generated = buildExamPaper(allQuestions, qCount);
    setDurationMin(mins);
    setPaper(generated);
    setCurrentIdx(0);
    setSecondsLeft(mins * 60);
    setMcqChoice({});
    setNumVal({});
    setTimePerQ({});
    setLastTickAt(Date.now());
    setFinalRecord(null);
    setPhase('running');
  };

  const evaluateQuestion = (q: PracticeQuestion): boolean => {
    if (q.type === 'mcq') {
      const idx = mcqChoice[q.id];
      return idx !== undefined && Boolean(q.options[idx]?.isCorrect);
    }
    if (q.type === 'numerical') {
      const parsed = Number.parseFloat(numVal[q.id] ?? '');
      if (!Number.isFinite(parsed)) return false;
      const tol = q.tolerancePct ?? 2;
      if (Math.abs(q.correctValue) < 1e-9) return Math.abs(parsed) <= 0.02;
      return Math.abs((parsed - q.correctValue) / q.correctValue) * 100 <= tol;
    }
    return false;
  };

  const finishExam = () => {
    if (paper[currentIdx]) {
      const now = Date.now();
      const extra = (now - lastTickAt) / 1000;
      const updatedTimes = {
        ...timePerQ,
        [paper[currentIdx].id]: (timePerQ[paper[currentIdx].id] ?? 0) + extra,
      };
      setTimePerQ(updatedTimes);

      const byChapter: Record<string, { correct: number; total: number }> = {};
      let score = 0;
      let totalTime = 0;
      for (const q of paper) {
        const ok = evaluateQuestion(q);
        if (ok) score++;
        totalTime += updatedTimes[q.id] ?? 0;
        if (!byChapter[q.chapterId]) byChapter[q.chapterId] = { correct: 0, total: 0 };
        byChapter[q.chapterId].total++;
        if (ok) byChapter[q.chapterId].correct++;
      }

      const record: ExamAttemptRecord = {
        id: String(Date.now()),
        dateIso: new Date().toISOString(),
        durationMinutes: durationMin,
        score,
        total: paper.length,
        avgSecondsPerQuestion: paper.length > 0 ? totalTime / paper.length : 0,
        byChapter,
      };
      setFinalRecord(record);
      onSaveAttempt(record);
      setPhase('results');
    }
  };

  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === 'running' && secondsLeft === 0 && paper.length > 0) {
      finishExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, phase]);

  if (phase === 'setup') {
    const numCount = allQuestions.filter((q) => q.type === 'numerical').length;
    const mcqCount = allQuestions.filter((q) => q.type === 'mcq').length;
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-amber-600 dark:text-amber-400" /> Timed Exam Mode
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Mock end-sem papers drawn across all chapters from our {allQuestions.length}-question pool ({numCount} numericals, {mcqCount} MCQs), weighted ~65% toward numericals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { mins: 30 as const, qs: 15, desc: 'Quick revision sprint' },
            { mins: 60 as const, qs: 30, desc: 'Standard mid-length test' },
            { mins: 90 as const, qs: 45, desc: 'Full end-sem simulation' },
          ].map((opt) => (
            <button
              key={opt.mins}
              type="button"
              onClick={() => startExam(opt.mins)}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-left hover:border-indigo-500 hover:shadow-md transition-all space-y-2 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">{opt.mins} min</span>
                <Clock className="w-5 h-5 text-slate-400" />
              </div>
              <div className="font-semibold text-sm">{opt.qs} Questions</div>
              <div className="text-xs text-slate-500">{opt.desc}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (phase === 'running') {
    const q = paper[currentIdx];
    const ch = chapterMap.get(q.chapterId);

    const switchQuestion = (nextIdx: number) => {
      commitQuestionTime(q.id);
      setCurrentIdx(nextIdx);
    };

    return (
      <div className="max-w-3xl mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3">
          <div className="text-sm font-semibold">
            Question {currentIdx + 1} / {paper.length}
            <span className="ml-2 text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {ch?.code} • {q.difficulty}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className={`font-mono font-bold text-sm ${secondsLeft < 120 ? 'text-rose-600' : 'text-indigo-600 dark:text-indigo-400'}`}>
              ⏱ {formatClock(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={finishExam}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
            >
              Submit Paper
            </button>
          </div>
        </div>

        {/* Question card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <div className="text-base font-medium leading-relaxed">
            <RichText text={q.question} />
          </div>

          {q.type === 'mcq' && (
            <div className="space-y-2">
              {q.options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setMcqChoice((prev) => ({ ...prev, [q.id]: idx }))}
                  className={`w-full text-left rounded-lg border p-3 text-sm cursor-pointer ${
                    mcqChoice[q.id] === idx
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/50'
                      : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="font-semibold mr-2">{String.fromCharCode(65 + idx)}.</span>
                  <RichText text={opt.text} />
                </button>
              ))}
            </div>
          )}

          {q.type === 'numerical' && (
            <div className="flex items-center gap-2">
              <input
                type="number"
                step="any"
                placeholder="Enter numerical value"
                value={numVal[q.id] ?? ''}
                onChange={(e) => setNumVal((prev) => ({ ...prev, [q.id]: e.target.value }))}
                className="w-48 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
              />
              <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{q.unit}</span>
            </div>
          )}

          <div className="flex justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => switchQuestion(currentIdx - 1)}
              className="px-3.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={currentIdx === paper.length - 1}
              onClick={() => switchQuestion(currentIdx + 1)}
              className="px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold disabled:opacity-40 cursor-pointer"
            >
              Next Question
            </button>
          </div>
        </div>

        {/* Question Palette */}
        <div className="flex flex-wrap gap-1.5">
          {paper.map((item, idx) => {
            const answered =
              item.type === 'mcq' ? mcqChoice[item.id] !== undefined : Boolean((numVal[item.id] ?? '').trim());
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchQuestion(idx)}
                className={`w-8 h-8 rounded-lg text-xs font-semibold cursor-pointer ${
                  idx === currentIdx
                    ? 'bg-indigo-600 text-white'
                    : answered
                    ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 border border-emerald-400'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Results
  if (!finalRecord) return null;
  const pct = Math.round((finalRecord.score / Math.max(1, finalRecord.total)) * 100);
  const weakChapters = Object.entries(finalRecord.byChapter)
    .map(([chId, stat]) => ({ chId, acc: stat.correct / Math.max(1, stat.total), ...stat }))
    .filter((item) => item.acc < 0.75)
    .sort((a, b) => a.acc - b.acc);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs uppercase font-bold text-indigo-600 dark:text-indigo-400">Exam Complete</div>
          <h1 className="text-2xl sm:text-3xl font-bold mt-1">
            Score: {finalRecord.score} / {finalRecord.total} ({pct}%)
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Average time per question: <strong>{Math.round(finalRecord.avgSecondsPerQuestion)} s</strong>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPhase('setup')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> Take Another Exam
        </button>
      </div>

      {/* Weak Topics */}
      <div className="rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50/70 dark:bg-amber-950/30 p-4 space-y-2">
        <h2 className="font-bold text-sm sm:text-base text-amber-900 dark:text-amber-200">
          Weak Topics to Review
        </h2>
        {weakChapters.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {weakChapters.map((w) => {
              const ch = chapterMap.get(w.chId);
              return (
                <button
                  key={w.chId}
                  type="button"
                  onClick={() => onOpenChapter(w.chId)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700 text-xs font-semibold hover:border-indigo-500 cursor-pointer"
                >
                  <span>
                    {ch?.code}: {ch?.shortTitle} ({w.correct}/{w.total})
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-indigo-500" />
                </button>
              );
            })}
          </div>
        ) : (
          <p className="text-sm text-emerald-700 dark:text-emerald-300">No weak chapters in this run (≥75% everywhere)!</p>
        )}
      </div>

      {/* Per-chapter breakdown */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
        <h2 className="font-bold text-sm sm:text-base">Per-Chapter Breakdown</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 text-xs sm:text-sm">
          {Object.entries(finalRecord.byChapter).map(([chId, stat]) => {
            const ch = chapterMap.get(chId);
            const chPct = Math.round((stat.correct / stat.total) * 100);
            return (
              <button
                key={chId}
                type="button"
                onClick={() => onOpenChapter(chId)}
                className="flex items-center justify-between rounded-lg bg-slate-50 dark:bg-slate-800/60 px-3 py-2 text-left hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <span className="font-medium">
                  {ch?.code}: {ch?.shortTitle}
                </span>
                <span className={`font-bold ${chPct >= 75 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {stat.correct}/{stat.total} ({chPct}%)
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Question-by-question review */}
      <div className="space-y-3">
        <h2 className="font-bold text-base">Detailed Review &amp; Time Per Question</h2>
        {paper.map((q, idx) => {
          const ok = evaluateQuestion(q);
          const ch = chapterMap.get(q.chapterId);
          const secs = Math.round(timePerQ[q.id] ?? 0);
          return (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2 text-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-semibold">
                  {ok ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <XCircle className="w-4 h-4 text-rose-500" />}
                  <span>
                    Q{idx + 1} ({ch?.code})
                  </span>
                </div>
                <span className="text-xs text-slate-500">Time spent: {secs} s</span>
              </div>
              <p>
                <RichText text={q.question} />
              </p>
              {q.type === 'numerical' && (
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  Your answer: <strong>{numVal[q.id] || 'blank'}</strong> • Expected:{' '}
                  <strong>
                    {Number(q.correctValue.toPrecision(4))} {q.unit}
                  </strong>
                  <div className="mt-1">
                    <RichText text={q.solutionExplanation} />
                  </div>
                </div>
              )}
              {q.type === 'mcq' && (
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  Correct option:{' '}
                  <strong className="text-emerald-700 dark:text-emerald-300">
                    <RichText text={q.options.find((o) => o.isCorrect)?.text ?? ''} />
                  </strong>{' '}
                  — <RichText text={q.options.find((o) => o.isCorrect)?.explanation ?? ''} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
