import React from 'react';
import { ArrowRight, AlertCircle, CheckCircle2, Calculator, Layers, GraduationCap, BarChart3, Sparkles } from 'lucide-react';
import { ChapterData, UserProgressState } from '../types/course';
import { UNITS } from '../data/units';
import { computeChapterCompletion } from '../utils/storage';
import { AppView } from '../components/Layout';

interface HomePageProps {
  chapters: ChapterData[];
  progress: UserProgressState;
  onNavigate: (view: AppView) => void;
}

const ACCENT_MAP: Record<string, string> = {
  indigo: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
  emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  amber: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  rose: 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300',
};

export const HomePage: React.FC<HomePageProps> = ({ chapters, progress, onNavigate }) => {
  const chapterById = new Map(chapters.map((c) => [c.id, c]));

  const totalCompletion =
    chapters.length > 0
      ? Math.round(
          chapters.reduce((acc, ch) => acc + computeChapterCompletion(progress, ch.id, ch.practiceQuestions.length), 0) /
            chapters.length,
        )
      : 0;

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
              First-Year B.Tech • End-Sem Interactive Guide
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Applied Physics — The Mechanics Behind Robotics
            </h1>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              Understand the logic behind every formula before memorizing it. Every chapter covers intuition first,
              word-perfect exam definitions, KaTeX formulas with dimensional checks, live simulations, step-by-step
              worked examples, exam traps, and practice sets.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 px-4 py-3">
              <div className="text-xs text-slate-500 dark:text-slate-400">Overall Course Progress</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{totalCompletion}%</span>
                <span className="text-xs text-slate-500">across {chapters.length} chapters</span>
              </div>
              <div className="mt-2 h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full bg-indigo-600 dark:bg-indigo-400 transition-all"
                  style={{ width: `${totalCompletion}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Quick tools */}
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-5 gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ kind: 'formulas' })}
            className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 bg-slate-50 dark:bg-slate-800/50 text-left transition-colors cursor-pointer"
          >
            <Calculator className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <div>
              <div className="text-sm font-semibold">Formula Sheet</div>
              <div className="text-xs text-slate-500">Search + Quiz Me</div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ kind: 'flashcards' })}
            className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-emerald-400 dark:hover:border-emerald-500 bg-slate-50 dark:bg-slate-800/50 text-left transition-colors cursor-pointer"
          >
            <Layers className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div>
              <div className="text-sm font-semibold">Flashcards</div>
              <div className="text-xs text-slate-500">Spaced repetition</div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ kind: 'exam' })}
            className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-amber-400 dark:hover:border-amber-500 bg-slate-50 dark:bg-slate-800/50 text-left transition-colors cursor-pointer"
          >
            <GraduationCap className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
            <div>
              <div className="text-sm font-semibold">Exam Mode</div>
              <div className="text-xs text-slate-500">30 / 60 / 90 min</div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ kind: 'ai' })}
            className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-purple-400 dark:hover:border-purple-500 bg-slate-50 dark:bg-slate-800/50 text-left transition-colors cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0" />
            <div>
              <div className="text-sm font-semibold">AI Topic Drill</div>
              <div className="text-xs text-slate-500">Custom questions</div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ kind: 'progress' })}
            className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-rose-400 dark:hover:border-rose-500 bg-slate-50 dark:bg-slate-800/50 text-left transition-colors cursor-pointer col-span-2 sm:col-span-1"
          >
            <BarChart3 className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
            <div>
              <div className="text-sm font-semibold">Progress</div>
              <div className="text-xs text-slate-500">Accuracy & weak topics</div>
            </div>
          </button>
        </div>
      </section>

      {/* Priority guide from notes.md */}
      <section className="rounded-xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/70 dark:bg-indigo-950/30 p-4 sm:p-5 text-sm">
        <div className="font-semibold text-indigo-900 dark:text-indigo-200 mb-2">
          End-Sem High-Yield Priority (from course notes)
        </div>
        <ul className="space-y-1 text-slate-700 dark:text-slate-300 list-disc pl-5">
          <li>
            <strong>Almost certain numericals:</strong> Kutzbach DOF, Grashof classification &amp; inversions, gear-train
            ratios, MOI with parallel/perpendicular axes, elastic collisions, projectile H/T/R, and stress–strain
            extension.
          </li>
          <li>
            <strong>Word-perfect definitions:</strong> lower vs higher pair, mechanism vs manipulator, the 3 linkage
            tasks (path, motion, function), 4 synthesis stages, conservative force, coefficient of restitution,
            ductility vs malleability, fatigue.
          </li>
        </ul>
      </section>

      {/* 4 Units */}
      {UNITS.map((unit) => (
        <section key={unit.id} className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-semibold border mb-1.5 ${ACCENT_MAP[unit.accent]}`}>
                Unit {unit.id}
              </span>
              <h2 className="text-lg sm:text-xl font-bold">{unit.title}</h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{unit.subtitle}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {unit.chapterIds.map((id) => {
              const ch = chapterById.get(id);
              if (!ch) return null;
              const pct = computeChapterCompletion(progress, ch.id, ch.practiceQuestions.length);
              const done = pct >= 90;

              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    onNavigate({ kind: 'chapter', chapterId: ch.id });
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="group text-left rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-indigo-400 dark:hover:border-indigo-500 hover:shadow-md transition-all flex flex-col justify-between gap-3 cursor-pointer"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {ch.code}
                      </span>
                      {ch.verifyBadge && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                          <AlertCircle className="w-3 h-3" />
                          Verify notes
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold text-base group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {ch.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{ch.whyThisMatters}</p>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                        {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                        {pct}% complete
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-indigo-600 dark:text-indigo-400">
                        Open <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full transition-all ${done ? 'bg-emerald-500' : 'bg-indigo-600 dark:bg-indigo-400'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};
