import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  Lightbulb,
  RotateCcw,
  Sparkles,
  ShieldAlert,
} from 'lucide-react';
import { ChapterData, UserProgressState } from '../types/course';
import { MathBlock, RichText } from '../components/MathText';
import { PracticeSection } from '../components/PracticeSection';
import { SimulationView } from '../components/simulations/SimulationRegistry';

interface ChapterPageProps {
  chapter: ChapterData;
  allChapters: ChapterData[];
  progress: UserProgressState;
  onBackHome: () => void;
  onSelectChapter: (chapterId: string) => void;
  onMarkSection: (chapterId: string, sectionKey: string) => void;
  onRecordPractice: (chapterId: string, questionId: string, isCorrect: boolean) => void;
}

export const ChapterPage: React.FC<ChapterPageProps> = ({
  chapter,
  allChapters,
  progress,
  onBackHome,
  onSelectChapter,
  onMarkSection,
  onRecordPractice,
}) => {
  const [hiddenDefs, setHiddenDefs] = useState<Record<string, boolean>>({});
  const [hideAllDefs, setHideAllDefs] = useState(false);
  const [openDerivations, setOpenDerivations] = useState<Record<string, boolean>>({});
  const [revealedSteps, setRevealedSteps] = useState<Record<string, number>>({});

  const chIndex = allChapters.findIndex((c) => c.id === chapter.id);
  const prevChapter = chIndex > 0 ? allChapters[chIndex - 1] : null;
  const nextChapter = chIndex >= 0 && chIndex < allChapters.length - 1 ? allChapters[chIndex + 1] : null;

  const chProg = progress.chapters[chapter.id];
  const visited = chProg?.visitedSections ?? [];
  const correctIds = chProg?.correctPracticeIds ?? [];

  const toggleHideAllDefs = () => {
    const next = !hideAllDefs;
    setHideAllDefs(next);
    const map: Record<string, boolean> = {};
    chapter.definitions.forEach((d) => {
      map[d.id] = next;
    });
    setHiddenDefs(map);
    onMarkSection(chapter.id, 'definitions');
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Top breadcrumb & verify badge */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Course Map
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="px-2.5 py-1 rounded-md text-xs font-bold uppercase bg-indigo-600 text-white">
            {chapter.code}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{chapter.title}</h1>
        </div>

        {chapter.verifyBadge && (
          <div className="rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 p-3.5 flex items-start gap-3 text-sm text-amber-900 dark:text-amber-200">
            <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold">{chapter.verifyBadge.label}</div>
              <p className="text-xs sm:text-sm opacity-90 mt-0.5">
                <RichText text={chapter.verifyBadge.detail} />
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Section navigation pills */}
      <nav className="flex flex-wrap gap-1.5 text-xs">
        {[
          { id: 'sec-why', label: 'a. Why this matters' },
          { id: 'sec-intuition', label: 'b. Intuition' },
          { id: 'sec-defs', label: 'c. Definitions' },
          { id: 'sec-formulas', label: 'd. Formulas' },
          { id: 'sec-sim', label: 'e. Simulation' },
          { id: 'sec-examples', label: 'f. Worked examples' },
          { id: 'sec-traps', label: 'g. Traps' },
          { id: 'sec-practice', label: 'h. Practice' },
          { id: 'sec-summary', label: 'i. Summary' },
        ].map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 transition-colors"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* a. Why this matters */}
      <section
        id="sec-why"
        className="rounded-2xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/70 dark:bg-indigo-950/30 p-5 space-y-2"
      >
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
          <Sparkles className="w-4 h-4" /> a. Why this matters
        </div>
        <p className="text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-200">
          <RichText text={chapter.whyThisMatters} />
        </p>
      </section>

      {/* b. Intuition first */}
      <section
        id="sec-intuition"
        onMouseEnter={() => onMarkSection(chapter.id, 'intuition')}
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-3"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-amber-500" /> b. Intuition First (Before Any Math)
          </h2>
          {visited.includes('intuition') && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
        </div>
        <div className="space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          {chapter.intuition.map((para, i) => (
            <p key={i}>
              <RichText text={para} />
            </p>
          ))}
        </div>
      </section>

      {/* c. Definitions */}
      <section id="sec-defs" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold">c. Exam Definitions</h2>
          <button
            type="button"
            onClick={toggleHideAllDefs}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            {hideAllDefs ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            {hideAllDefs ? 'Show All Definitions' : 'Hide All for Recall'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {chapter.definitions.map((def) => {
            const isHidden = hiddenDefs[def.id] ?? false;
            return (
              <div
                key={def.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-sm sm:text-base text-indigo-700 dark:text-indigo-300">
                      {def.term}
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setHiddenDefs((prev) => ({ ...prev, [def.id]: !isHidden }));
                        onMarkSection(chapter.id, 'definitions');
                      }}
                      className="text-xs px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
                    >
                      {isHidden ? 'Reveal' : 'Hide & recall'}
                    </button>
                  </div>
                  {isHidden ? (
                    <div className="rounded-lg bg-slate-100 dark:bg-slate-800 p-3 text-xs text-slate-500 dark:text-slate-400 italic">
                      Recall the definition of “{def.term}” in your own words, then click Reveal.
                    </div>
                  ) : (
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      <RichText text={def.definition} />
                    </p>
                  )}
                </div>
                {!isHidden && def.examNote && (
                  <div className="text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-2">
                    <RichText text={def.examNote} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* d. Formulas */}
      <section
        id="sec-formulas"
        onMouseEnter={() => onMarkSection(chapter.id, 'formulas')}
        className="space-y-4"
      >
        <h2 className="text-lg font-bold">d. Formulas, Logic &amp; Dimensional Checks</h2>
        <div className="space-y-4">
          {chapter.formulas.map((f) => {
            const derivOpen = openDerivations[f.id] ?? false;
            return (
              <div
                key={f.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4"
              >
                <div className="font-semibold text-base">{f.name}</div>
                <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 px-4 py-3 overflow-x-auto">
                  <MathBlock latex={f.latex} display={true} />
                </div>

                {f.teacherCheckNote && (
                  <div className="rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 p-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                    <div>
                      <strong>Check with your teacher:</strong> <RichText text={f.teacherCheckNote} />
                    </div>
                  </div>
                )}

                {/* (i) Symbols & Units */}
                {f.symbols.length > 0 && (
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-1.5">
                      (i) Symbols &amp; SI Units
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs sm:text-sm">
                      {f.symbols.map((s, idx) => (
                        <div
                          key={idx}
                          className="flex items-baseline gap-2 bg-slate-50 dark:bg-slate-800/40 rounded px-2.5 py-1.5"
                        >
                          <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-300">
                            <RichText text={s.symbol} />
                          </span>
                          <span className="text-slate-600 dark:text-slate-300 flex-1">{s.meaning}</span>
                          <span className="text-xs font-medium text-slate-500">[{s.unit}]</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* (ii) When it applies & doesn't */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="rounded-lg bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900 p-3">
                    <div className="font-bold text-emerald-800 dark:text-emerald-300 mb-1">(ii) Applies when</div>
                    <p className="text-slate-700 dark:text-slate-300">
                      <RichText text={f.whenApplies} />
                    </p>
                  </div>
                  <div className="rounded-lg bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900 p-3">
                    <div className="font-bold text-rose-800 dark:text-rose-300 mb-1">Does NOT apply when</div>
                    <p className="text-slate-700 dark:text-slate-300">
                      <RichText text={f.whenNotApplies} />
                    </p>
                  </div>
                </div>

                {/* (iii) Collapsible derivation */}
                <div className="border-t border-slate-100 dark:border-slate-800 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenDerivations((prev) => ({ ...prev, [f.id]: !derivOpen }));
                      onMarkSection(chapter.id, 'formulas');
                    }}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                  >
                    {derivOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    (iii) Why this formula is true (derivation / logic)
                  </button>
                  {derivOpen && (
                    <div className="mt-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 p-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      <RichText text={f.derivation} />
                    </div>
                  )}
                </div>

                {/* (iv) Dimensional check */}
                <div className="text-xs sm:text-sm bg-slate-50 dark:bg-slate-800/40 rounded-lg px-3 py-2 text-slate-700 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">(iv) Dimensional check: </span>
                  <RichText text={f.dimensionalCheck} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Extra tables from notes.md */}
        {chapter.extraTables && chapter.extraTables.length > 0 && (
          <div className="space-y-4 pt-2">
            {chapter.extraTables.map((tbl, tIdx) => (
              <div
                key={tIdx}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
              >
                <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 font-semibold text-sm">
                  {tbl.title}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-800/70">
                      <tr>
                        {tbl.headers.map((h, hIdx) => (
                          <th key={hIdx} className="px-4 py-2.5 font-semibold text-slate-700 dark:text-slate-200">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {tbl.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className="px-4 py-2 text-slate-700 dark:text-slate-300">
                              <RichText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {tbl.note && (
                  <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/50 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800">
                    <RichText text={tbl.note} />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Extra structured notes from notes.md */}
        {chapter.extraNotes && chapter.extraNotes.length > 0 && (
          <div className="space-y-3 pt-2">
            {chapter.extraNotes.map((note, nIdx) => (
              <div
                key={nIdx}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-sm sm:text-base">{note.title}</h3>
                  {note.verifyBadge && (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                      {note.verifyBadge}
                    </span>
                  )}
                </div>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {note.items.map((item, idx) => (
                    <li key={idx}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
                {note.teacherCheck && (
                  <div className="rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 p-2.5 text-xs text-amber-900 dark:text-amber-200">
                    <strong>Check with your teacher:</strong> <RichText text={note.teacherCheck} />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* e. Interactive simulation */}
      <section
        id="sec-sim"
        onMouseEnter={() => onMarkSection(chapter.id, 'simulation')}
        className="space-y-3"
      >
        <h2 className="text-lg font-bold">e. Interactive Simulation</h2>
        <SimulationView chapterId={chapter.id} />
      </section>

      {/* f. Worked examples */}
      <section
        id="sec-examples"
        onMouseEnter={() => onMarkSection(chapter.id, 'examples')}
        className="space-y-4"
      >
        <h2 className="text-lg font-bold">f. Worked Examples (Step-by-Step)</h2>
        <div className="space-y-4">
          {chapter.workedExamples.map((ex) => {
            const count = revealedSteps[ex.id] ?? 0;
            const allRevealed = count >= ex.steps.length;
            return (
              <div
                key={ex.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-base">{ex.title}</h3>
                  <div className="flex items-center gap-2">
                    {count > 0 && (
                      <button
                        type="button"
                        onClick={() => setRevealedSteps((prev) => ({ ...prev, [ex.id]: 0 }))}
                        className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" /> Reset
                      </button>
                    )}
                    {!allRevealed && (
                      <button
                        type="button"
                        onClick={() => {
                          setRevealedSteps((prev) => ({ ...prev, [ex.id]: count + 1 }));
                          onMarkSection(chapter.id, 'examples');
                        }}
                        className="text-xs px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold cursor-pointer"
                      >
                        Reveal next step ({count}/{ex.steps.length})
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-sm text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/50 rounded-lg p-3">
                  <RichText text={ex.problem} />
                </p>

                {count === 0 && (
                  <p className="text-xs text-slate-500 italic">
                    Try the first step on paper before clicking “Reveal next step”.
                  </p>
                )}

                <div className="space-y-2.5">
                  {ex.steps.slice(0, count).map((step, sIdx) => (
                    <div
                      key={sIdx}
                      className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3 space-y-1.5"
                    >
                      <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
                        Step {sIdx + 1}: {step.prompt}
                      </div>
                      <p className="text-sm text-slate-700 dark:text-slate-300">
                        <RichText text={step.explanation} />
                      </p>
                      {step.latex && (
                        <div className="overflow-x-auto">
                          <MathBlock latex={step.latex} display={true} />
                        </div>
                      )}
                      {step.result && (
                        <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          → <RichText text={step.result} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {allRevealed && (
                  <div className="rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-3.5 py-2.5 text-sm font-semibold text-emerald-900 dark:text-emerald-200">
                    Final Answer: <RichText text={ex.finalAnswer} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* g. Common traps */}
      <section
        id="sec-traps"
        onMouseEnter={() => onMarkSection(chapter.id, 'traps')}
        className="space-y-3"
      >
        <h2 className="text-lg font-bold">g. Common Exam Traps</h2>
        <div className="grid grid-cols-1 gap-3">
          {chapter.traps.map((trap) => (
            <div
              key={trap.id}
              className="rounded-xl border border-rose-200 dark:border-rose-900/70 bg-white dark:bg-slate-900 p-4 space-y-2"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-3">
                  <div className="text-xs font-bold uppercase text-rose-700 dark:text-rose-300 mb-1">
                    ✗ Wrong Trap
                  </div>
                  <p className="text-slate-800 dark:text-slate-200">
                    <RichText text={trap.wrong} />
                  </p>
                </div>
                <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3">
                  <div className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-300 mb-1">
                    ✓ Correct Statement
                  </div>
                  <p className="text-slate-800 dark:text-slate-200">
                    <RichText text={trap.correct} />
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                <strong>Why:</strong> <RichText text={trap.why} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* h. Practice set */}
      <section id="sec-practice" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold">
            h. Practice Set ({chapter.practiceQuestions.length} Questions)
          </h2>
          <span className="text-xs text-slate-500">
            {correctIds.length}/{chapter.practiceQuestions.length} mastered
          </span>
        </div>
        <PracticeSection
          questions={chapter.practiceQuestions}
          correctIds={correctIds}
          onRecordAttempt={(qId, ok) => {
            onMarkSection(chapter.id, 'practice');
            onRecordPractice(chapter.id, qId, ok);
          }}
        />
      </section>

      {/* i. Chapter summary */}
      <section
        id="sec-summary"
        onMouseEnter={() => onMarkSection(chapter.id, 'summary')}
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-slate-100 dark:bg-slate-900 p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center gap-2 text-indigo-300 font-bold text-base">
          <BookOpen className="w-5 h-5" /> i. One-Screen Chapter Summary
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">
          <RichText text={chapter.summary.takeaway} />
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Key Definitions</div>
            <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-slate-200">
              {chapter.summary.definitions.map((d, i) => (
                <li key={i}>
                  <RichText text={d} />
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Key Formulas</div>
            <div className="space-y-2">
              {chapter.summary.formulas.map((f, i) => (
                <div key={i} className="rounded-lg bg-slate-800/80 px-3 py-2 text-xs sm:text-sm overflow-x-auto">
                  <div className="text-indigo-300 font-medium mb-0.5">{f.label}</div>
                  <MathBlock latex={f.latex} display={false} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Prev / Next navigation */}
      <div className="flex items-center justify-between gap-4 pt-2">
        {prevChapter ? (
          <button
            type="button"
            onClick={() => {
              onSelectChapter(prevChapter.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 text-sm font-medium cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {prevChapter.code}: {prevChapter.shortTitle}
            </span>
          </button>
        ) : (
          <div />
        )}
        {nextChapter && (
          <button
            type="button"
            onClick={() => {
              onSelectChapter(nextChapter.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium cursor-pointer"
          >
            <span>
              {nextChapter.code}: {nextChapter.shortTitle}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
