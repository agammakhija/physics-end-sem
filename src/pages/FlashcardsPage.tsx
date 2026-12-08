import React, { useMemo, useState } from 'react';
import { RotateCcw, CheckCircle2, Layers } from 'lucide-react';
import { ChapterData, FlashcardGrade, FlashcardProgress } from '../types/course';
import { MathBlock, RichText } from '../components/MathText';

interface FlashcardItem {
  id: string;
  chapterId: string;
  chapterCode: string;
  kind: 'Definition' | 'Formula';
  front: string;
  backText?: string;
  backLatex?: string;
  hint?: string;
}

interface FlashcardsPageProps {
  chapters: ChapterData[];
  flashcardProgress: Record<string, FlashcardProgress>;
  onGradeCard: (cardId: string, grade: FlashcardGrade) => void;
}

export const FlashcardsPage: React.FC<FlashcardsPageProps> = ({
  chapters,
  flashcardProgress,
  onGradeCard,
}) => {
  const [filterChapter, setFilterChapter] = useState<string>('ALL');
  const [filterKind, setFilterKind] = useState<'ALL' | 'Definition' | 'Formula'>('ALL');
  const [onlyDue, setOnlyDue] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [sessionQueue, setSessionQueue] = useState<string[] | null>(null);
  const [now] = useState(() => Date.now());

  const allCards: FlashcardItem[] = useMemo(() => {
    const items: FlashcardItem[] = [];
    for (const ch of chapters) {
      for (const def of ch.definitions) {
        items.push({
          id: `def:${def.id}`,
          chapterId: ch.id,
          chapterCode: ch.code,
          kind: 'Definition',
          front: def.term,
          backText: def.definition,
          hint: def.examNote,
        });
      }
      for (const f of ch.formulas) {
        items.push({
          id: `form:${f.id}`,
          chapterId: ch.id,
          chapterCode: ch.code,
          kind: 'Formula',
          front: f.name,
          backLatex: f.latex,
          hint: f.whenApplies,
        });
      }
    }
    return items;
  }, [chapters]);

  const cardById = useMemo(() => new Map(allCards.map((c) => [c.id, c])), [allCards]);

  const filteredCards = useMemo(() => {
    const t = Date.now();
    return allCards.filter((c) => {
      if (filterChapter !== 'ALL' && c.chapterId !== filterChapter) return false;
      if (filterKind !== 'ALL' && c.kind !== filterKind) return false;
      if (onlyDue) {
        const prog = flashcardProgress[c.id];
        if (prog && prog.dueAt > t) return false;
      }
      return true;
    });
  }, [allCards, filterChapter, filterKind, onlyDue, flashcardProgress]);

  const dueCount = useMemo(() => {
    return allCards.filter((c) => {
      const p = flashcardProgress[c.id];
      return !p || p.dueAt <= now;
    }).length;
  }, [allCards, flashcardProgress, now]);

  // Active queue
  const activeQueue = sessionQueue ?? filteredCards.map((c) => c.id);
  const currentCard = activeQueue.length > 0 ? cardById.get(activeQueue[0]) : undefined;

  const handleGrade = (grade: FlashcardGrade) => {
    if (!currentCard) return;
    onGradeCard(currentCard.id, grade);
    setFlipped(false);

    const rest = activeQueue.slice(1);
    if (grade === 'again') {
      // Re-insert 2 cards later (or at end if queue short) so user sees it again soon!
      const insertAt = Math.min(2, rest.length);
      const nextQueue = [...rest.slice(0, insertAt), currentCard.id, ...rest.slice(insertAt)];
      setSessionQueue(nextQueue);
    } else {
      setSessionQueue(rest);
    }
  };

  const resetQueue = (nextOnlyDue = onlyDue) => {
    setFlipped(false);
    setSessionQueue(null);
    setOnlyDue(nextOnlyDue);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Layers className="w-6 h-6 text-emerald-600 dark:text-emerald-400" /> Spaced-Repetition Flashcards
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {allCards.length} total cards • {dueCount} due today. Cards marked “Again” come right back.
          </p>
        </div>
        <button
          type="button"
          onClick={() => resetQueue(onlyDue)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Refresh Deck
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 text-xs sm:text-sm">
        <select
          aria-label="Filter flashcards by chapter"
          value={filterChapter}
          onChange={(e) => {
            setFilterChapter(e.target.value);
            setSessionQueue(null);
            setFlipped(false);
          }}
          className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5"
        >
          <option value="ALL">All Chapters</option>
          {chapters.map((ch) => (
            <option key={ch.id} value={ch.id}>
              {ch.code}: {ch.shortTitle}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter card type"
          value={filterKind}
          onChange={(e) => {
            setFilterKind(e.target.value as 'ALL' | 'Definition' | 'Formula');
            setSessionQueue(null);
            setFlipped(false);
          }}
          className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5"
        >
          <option value="ALL">Definitions + Formulas</option>
          <option value="Definition">Definitions Only</option>
          <option value="Formula">Formulas Only</option>
        </select>

        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 cursor-pointer">
          <input
            type="checkbox"
            checked={onlyDue}
            onChange={(e) => resetQueue(e.target.checked)}
          />
          <span>Due only</span>
        </label>
      </div>

      {/* Card Stage */}
      {currentCard ? (
        <div className="space-y-4">
          <div className="text-xs text-slate-500 flex justify-between">
            <span>Cards remaining in deck: {activeQueue.length}</span>
            <span>
              {currentCard.chapterCode} • {currentCard.kind}
            </span>
          </div>

          <div
            onClick={() => setFlipped((f) => !f)}
            className="min-h-[250px] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm flex flex-col justify-between cursor-pointer select-none hover:border-indigo-400 transition-colors"
          >
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                {currentCard.chapterCode} — {currentCard.kind}
              </span>
              <span>Click card to flip</span>
            </div>

            <div className="py-6 text-center space-y-4">
              <h2 className="text-lg sm:text-xl font-bold">{currentCard.front}</h2>

              {flipped ? (
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3 text-left">
                  {currentCard.backText && (
                    <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                      <RichText text={currentCard.backText} />
                    </p>
                  )}
                  {currentCard.backLatex && (
                    <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-3 overflow-x-auto">
                      <MathBlock latex={currentCard.backLatex} display={true} />
                    </div>
                  )}
                  {currentCard.hint && (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <RichText text={currentCard.hint} />
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-sm text-slate-400 italic">Try to recall it aloud, then click to reveal.</p>
              )}
            </div>

            <div />
          </div>

          {flipped ? (
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => handleGrade('again')}
                className="py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold cursor-pointer"
              >
                Again
                <span className="block text-[11px] font-normal opacity-90">Back soon</span>
              </button>
              <button
                type="button"
                onClick={() => handleGrade('good')}
                className="py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
              >
                Good
                <span className="block text-[11px] font-normal opacity-90">1–3 days</span>
              </button>
              <button
                type="button"
                onClick={() => handleGrade('easy')}
                className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer"
              >
                Easy
                <span className="block text-[11px] font-normal opacity-90">4+ days</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setFlipped(true)}
              className="w-full py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-semibold cursor-pointer"
            >
              Show Answer
            </button>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 p-8 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
          <div className="text-lg font-bold">All caught up in this deck!</div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No cards are currently due under this filter. You can practice all cards anyway.
          </p>
          <button
            type="button"
            onClick={() => resetQueue(false)}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold cursor-pointer"
          >
            Study All Matching Cards
          </button>
        </div>
      )}
    </div>
  );
};
