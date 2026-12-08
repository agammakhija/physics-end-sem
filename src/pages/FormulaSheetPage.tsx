import React, { useMemo, useState } from 'react';
import { Search, Eye, EyeOff, AlertTriangle } from 'lucide-react';
import { ChapterData } from '../types/course';
import { MathBlock, RichText } from '../components/MathText';

interface FormulaSheetPageProps {
  chapters: ChapterData[];
  onOpenChapter: (chapterId: string) => void;
}

export const FormulaSheetPage: React.FC<FormulaSheetPageProps> = ({ chapters, onOpenChapter }) => {
  const [query, setQuery] = useState('');
  const [selectedChapter, setSelectedChapter] = useState<string>('ALL');
  const [quizMode, setQuizMode] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const allEntries = useMemo(() => {
    return chapters.flatMap((ch) =>
      ch.formulas.map((f) => ({
        chapterId: ch.id,
        chapterCode: ch.code,
        chapterTitle: ch.shortTitle,
        formula: f,
      })),
    );
  }, [chapters]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allEntries.filter((item) => {
      if (selectedChapter !== 'ALL' && item.chapterId !== selectedChapter) return false;
      if (!q) return true;
      return (
        item.formula.name.toLowerCase().includes(q) ||
        item.chapterCode.toLowerCase().includes(q) ||
        item.chapterTitle.toLowerCase().includes(q) ||
        item.formula.latex.toLowerCase().includes(q) ||
        item.formula.symbols.some((s) => s.meaning.toLowerCase().includes(q))
      );
    });
  }, [allEntries, query, selectedChapter]);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Master Formula Sheet</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Every formula across L1–L23, L27 ({allEntries.length} formula blocks). Search, filter, or hide formulas to test recall.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setQuizMode((q) => !q);
            setRevealedIds({});
          }}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer transition-colors ${
            quizMode
              ? 'bg-indigo-600 text-white'
              : 'border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          {quizMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          {quizMode ? 'Quiz Me: ON (Formulas Hidden)' : 'Quiz Me Mode'}
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by topic, symbol, or formula name (e.g. Grashof, MOI, projectile)..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
          />
        </div>
        <select
          aria-label="Filter by chapter"
          value={selectedChapter}
          onChange={(e) => setSelectedChapter(e.target.value)}
          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm sm:w-64"
        >
          <option value="ALL">All Chapters ({chapters.length})</option>
          {chapters.map((ch) => (
            <option key={ch.id} value={ch.id}>
              {ch.code}: {ch.shortTitle}
            </option>
          ))}
        </select>
      </div>

      {/* Formula cards */}
      <div className="space-y-3">
        {filtered.map(({ chapterId, chapterCode, chapterTitle, formula }) => {
          const isHidden = quizMode && !revealedIds[formula.id];
          return (
            <div
              key={formula.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenChapter(chapterId)}
                    className="text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
                  >
                    {chapterCode}
                  </button>
                  <span className="font-semibold text-sm sm:text-base">{formula.name}</span>
                  <span className="hidden sm:inline text-xs text-slate-400">• {chapterTitle}</span>
                </div>

                {quizMode && (
                  <button
                    type="button"
                    onClick={() => setRevealedIds((p) => ({ ...p, [formula.id]: !p[formula.id] }))}
                    className="text-xs px-2.5 py-1 rounded-md border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    {isHidden ? 'Reveal Formula' : 'Hide'}
                  </button>
                )}
              </div>

              {isHidden ? (
                <div className="rounded-lg bg-slate-100 dark:bg-slate-800 p-3 text-xs text-slate-500 italic">
                  Say or write the formula for “{formula.name}” aloud, then click Reveal Formula.
                </div>
              ) : (
                <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 px-3.5 py-2.5 overflow-x-auto">
                  <MathBlock latex={formula.latex} display={true} />
                </div>
              )}

              <div className="text-xs text-slate-600 dark:text-slate-400">
                <strong>Applies when:</strong> <RichText text={formula.whenApplies} />
              </div>

              {formula.teacherCheckNote && (
                <div className="text-xs text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  <RichText text={formula.teacherCheckNote} />
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-10 text-sm text-slate-500">
            No formulas match “{query}”. Try another keyword or clear the chapter filter.
          </div>
        )}
      </div>
    </div>
  );
};
