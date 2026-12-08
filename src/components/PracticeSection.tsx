import React, { useState } from 'react';
import { CheckCircle2, XCircle, HelpCircle, RotateCcw } from 'lucide-react';
import { PracticeQuestion } from '../types/course';
import { RichText } from './MathText';

interface PracticeSectionProps {
  questions: PracticeQuestion[];
  onRecordAttempt: (questionId: string, isCorrect: boolean) => void;
  correctIds: string[];
}

export const PracticeSection: React.FC<PracticeSectionProps> = ({
  questions,
  onRecordAttempt,
  correctIds,
}) => {
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [numInputs, setNumInputs] = useState<Record<string, string>>({});
  const [numSubmitted, setNumSubmitted] = useState<Record<string, boolean>>({});
  const [shortRevealed, setShortRevealed] = useState<Record<string, boolean>>({});
  const [shortChecks, setShortChecks] = useState<Record<string, boolean[]>>({});
  const [shortGraded, setShortGraded] = useState<Record<string, 'correct' | 'review'>>({});

  const checkNumerical = (q: Extract<PracticeQuestion, { type: 'numerical' }>, raw: string) => {
    const val = Number.parseFloat(raw);
    if (!Number.isFinite(val)) return { valid: false, isCorrect: false };
    const tol = q.tolerancePct ?? 2;
    if (Math.abs(q.correctValue) < 1e-9) {
      return { valid: true, isCorrect: Math.abs(val) <= 0.02 };
    }
    const pctDiff = Math.abs((val - q.correctValue) / q.correctValue) * 100;
    return { valid: true, isCorrect: pctDiff <= tol };
  };

  return (
    <div className="space-y-4">
      {questions.map((q, idx) => {
        const alreadySolved = correctIds.includes(q.id);
        return (
          <div
            key={q.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                  Q{idx + 1}
                </span>
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded ${
                    q.difficulty === 'Easy'
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                      : q.difficulty === 'Moderate'
                      ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                      : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {q.difficulty}
                </span>
                <span className="text-xs uppercase tracking-wide text-slate-400">
                  {q.type === 'mcq' ? 'MCQ' : q.type === 'numerical' ? 'Numerical (±2%)' : 'Short Answer'}
                </span>
              </div>
              {alreadySolved && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
                </span>
              )}
            </div>

            <div className="text-sm sm:text-base font-medium leading-relaxed">
              <RichText text={q.question} />
            </div>

            {q.type === 'mcq' && (
              <div className="space-y-2">
                {q.options.map((opt, optIdx) => {
                  const chosen = mcqAnswers[q.id];
                  const hasAnswered = chosen !== undefined;
                  const isChosen = chosen === optIdx;

                  let style =
                    'border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 bg-slate-50 dark:bg-slate-800/50';
                  if (hasAnswered) {
                    if (opt.isCorrect) {
                      style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40';
                    } else if (isChosen && !opt.isCorrect) {
                      style = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40';
                    } else {
                      style = 'border-slate-200 dark:border-slate-800 opacity-85';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => {
                        setMcqAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                        onRecordAttempt(q.id, opt.isCorrect);
                      }}
                      className={`w-full text-left rounded-lg border p-3 transition-colors cursor-pointer ${style}`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="font-semibold text-xs mt-0.5 text-slate-500">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        <div className="flex-1 text-sm">
                          <RichText text={opt.text} />
                          {hasAnswered && (
                            <p
                              className={`mt-1.5 text-xs ${
                                opt.isCorrect
                                  ? 'text-emerald-700 dark:text-emerald-300 font-medium'
                                  : 'text-slate-600 dark:text-slate-400'
                              }`}
                            >
                              {opt.isCorrect ? '✓ Correct: ' : '✗ Why not: '}
                              <RichText text={opt.explanation} />
                            </p>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {q.type === 'numerical' && (
              <div className="space-y-3">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const res = checkNumerical(q, numInputs[q.id] ?? '');
                    if (!res.valid) return;
                    setNumSubmitted((prev) => ({ ...prev, [q.id]: true }));
                    onRecordAttempt(q.id, res.isCorrect);
                  }}
                  className="flex flex-wrap items-center gap-2"
                >
                  <input
                    type="number"
                    step="any"
                    placeholder="Enter numerical answer"
                    value={numInputs[q.id] ?? ''}
                    onChange={(e) => {
                      setNumInputs((prev) => ({ ...prev, [q.id]: e.target.value }));
                      setNumSubmitted((prev) => ({ ...prev, [q.id]: false }));
                    }}
                    className="w-44 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-sm"
                  />
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{q.unit}</span>
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium cursor-pointer"
                  >
                    Check
                  </button>
                </form>

                {numSubmitted[q.id] && (() => {
                  const res = checkNumerical(q, numInputs[q.id] ?? '');
                  return (
                    <div
                      className={`rounded-lg border p-3 text-sm space-y-1 ${
                        res.isCorrect
                          ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                          : 'border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                      }`}
                    >
                      <div className="font-semibold flex items-center gap-1.5">
                        {res.isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" /> Within ±{q.tolerancePct ?? 2}%! Answer:{' '}
                            {Number(q.correctValue.toPrecision(4))} {q.unit}
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" /> Not quite. Expected:{' '}
                            {Number(q.correctValue.toPrecision(4))} {q.unit}
                          </>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm opacity-90">
                        <RichText text={q.solutionExplanation} />
                      </p>
                    </div>
                  );
                })()}
              </div>
            )}

            {q.type === 'short' && (
              <div className="space-y-3">
                <textarea
                  rows={2}
                  placeholder="Write or mentally formulate your exam answer first, then reveal the model answer..."
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 px-3 py-2 text-sm"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShortRevealed((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    {shortRevealed[q.id] ? 'Hide Model Answer' : 'Reveal Model Answer & Self-Grade'}
                  </button>
                </div>

                {shortRevealed[q.id] && (
                  <div className="rounded-lg border border-indigo-200 dark:border-indigo-900 bg-indigo-50/70 dark:bg-indigo-950/30 p-3.5 space-y-3 text-sm">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-300 mb-1">
                        Model Exam Answer
                      </div>
                      <p className="leading-relaxed">
                        <RichText text={q.modelAnswer} />
                      </p>
                    </div>

                    <div>
                      <div className="text-xs font-bold uppercase tracking-wide text-slate-600 dark:text-slate-400 mb-1.5">
                        Key-Point Self-Grading Checklist
                      </div>
                      <div className="space-y-1.5">
                        {q.checklist.map((item, cIdx) => {
                          const arr = shortChecks[q.id] ?? q.checklist.map(() => false);
                          const checked = arr[cIdx] ?? false;
                          return (
                            <label key={cIdx} className="flex items-start gap-2 text-xs sm:text-sm cursor-pointer">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={(e) => {
                                  const next = [...arr];
                                  next[cIdx] = e.target.checked;
                                  setShortChecks((prev) => ({ ...prev, [q.id]: next }));
                                }}
                                className="mt-0.5 rounded"
                              />
                              <span>
                                <RichText text={item} />
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-400 border-t border-indigo-200/70 dark:border-indigo-800/70 pt-2">
                      <strong>Why it matters:</strong> <RichText text={q.explanation} />
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setShortGraded((prev) => ({ ...prev, [q.id]: 'correct' }));
                          onRecordAttempt(q.id, true);
                        }}
                        className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                          shortGraded[q.id] === 'correct'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200'
                        }`}
                      >
                        I hit all key points
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShortGraded((prev) => ({ ...prev, [q.id]: 'review' }));
                          onRecordAttempt(q.id, false);
                        }}
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                          shortGraded[q.id] === 'review'
                            ? 'bg-amber-600 text-white'
                            : 'bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200'
                        }`}
                      >
                        <RotateCcw className="w-3 h-3" /> Need to review
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
