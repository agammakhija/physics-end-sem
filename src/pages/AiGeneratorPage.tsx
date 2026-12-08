import React, { useMemo, useState } from 'react';
import { Sparkles, RefreshCw, Wand2, KeyRound, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import { ChapterData, PracticeQuestion, QuestionDifficulty, UserProgressState } from '../types/course';
import {
  TOPIC_CATALOG,
  generateQuestionsForTopics,
  generateWithGeminiApi,
  matchTopicsToChapters,
} from '../utils/aiQuestionGenerator';
import { PracticeSection } from '../components/PracticeSection';
import { computeChapterCompletion } from '../utils/storage';

interface AiGeneratorPageProps {
  chapters: ChapterData[];
  progress: UserProgressState;
  initialPrompt?: string;
  onOpenChapter: (chapterId: string) => void;
  onRecordPractice: (chapterId: string, questionId: string, isCorrect: boolean) => void;
}

const API_KEY_STORAGE = 'applied_physics_gemini_key_v1';

function loadSavedApiKey(): string {
  try {
    return window.localStorage.getItem(API_KEY_STORAGE) ?? '';
  } catch {
    return '';
  }
}

function saveApiKey(key: string): void {
  try {
    if (key.trim()) window.localStorage.setItem(API_KEY_STORAGE, key.trim());
    else window.localStorage.removeItem(API_KEY_STORAGE);
  } catch {
    // Ignore storage failures
  }
}

export const AiGeneratorPage: React.FC<AiGeneratorPageProps> = ({
  chapters,
  progress,
  initialPrompt = 'Kutzbach DOF, Grashof inversions, elastic collisions, stress-strain',
  onOpenChapter,
  onRecordPractice,
}) => {
  const [topicInput, setTopicInput] = useState(initialPrompt);
  const [count, setCount] = useState<5 | 10 | 15>(8 as unknown as 5 | 10 | 15);
  const [questionCount, setQuestionCount] = useState<5 | 10 | 15>(10);
  const [difficulty, setDifficulty] = useState<'Mixed' | QuestionDifficulty>('Mixed');
  const [useGemini, setUseGemini] = useState(false);
  const [apiKey, setApiKey] = useState(() => loadSavedApiKey());
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [generated, setGenerated] = useState<PracticeQuestion[]>(() => {
    const m = matchTopicsToChapters(initialPrompt);
    return generateQuestionsForTopics(m.matchedChapterIds, chapters, 5, 'Mixed');
  });
  const [solvedIds, setSolvedIds] = useState<string[]>([]);

  void count;
  void setCount;

  const match = useMemo(() => matchTopicsToChapters(topicInput), [topicInput]);

  const appendTopicChip = (chipText: string) => {
    setTopicInput((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return chipText;
      if (trimmed.toLowerCase().includes(chipText.toLowerCase())) return prev;
      return `${trimmed}, ${chipText}`;
    });
  };

  const loadWeakestTopics = () => {
    const scored = chapters.map((ch) => {
      const cp = progress.chapters[ch.id];
      const attempted = cp?.attemptedPracticeIds.length ?? 0;
      const correct = cp?.correctPracticeIds.length ?? 0;
      const acc = attempted > 0 ? (correct / attempted) * 100 : null;
      const comp = computeChapterCompletion(progress, ch.id, ch.practiceQuestions.length);
      return { ch, score: acc !== null ? acc : comp - 1 };
    });
    const topWeak = scored.sort((a, b) => a.score - b.score).slice(0, 4);
    setTopicInput(topWeak.map((w) => `${w.ch.code} ${w.ch.shortTitle}`).join(', '));
  };

  const handleGenerate = async () => {
    setErrorMsg(null);
    const targetIds = match.matchedChapterIds;
    if (targetIds.length === 0 && !useGemini) {
      setErrorMsg('No syllabus topics matched yet. Type a topic like "Grashof, friction, MOI, projectile" or click topic chips below.');
      return;
    }

    if (useGemini) {
      if (!apiKey.trim()) {
        setErrorMsg('Please enter your Gemini API key, or switch back to Built-in Offline AI.');
        return;
      }
      saveApiKey(apiKey);
      setLoading(true);
      try {
        const targetChapters =
          targetIds.length > 0 ? chapters.filter((c) => targetIds.includes(c.id)) : chapters.slice(0, 5);
        const aiQs = await generateWithGeminiApi(apiKey, topicInput, targetChapters, questionCount, difficulty);
        setGenerated(aiQs);
        setSolvedIds([]);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Failed to reach Gemini API.';
        setErrorMsg(`${msg} Showing built-in code-verified questions instead.`);
        setGenerated(generateQuestionsForTopics(targetIds, chapters, questionCount, difficulty));
        setSolvedIds([]);
      } finally {
        setLoading(false);
      }
      return;
    }

    const qs = generateQuestionsForTopics(targetIds, chapters, questionCount, difficulty);
    setGenerated(qs);
    setSolvedIds([]);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
          <Sparkles className="w-3.5 h-3.5" /> AI Topic Drill Studio
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          List Topics for Custom Practice Questions
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Type any list of topics you want to drill (comma or line separated). Our built-in AI matches your syllabus
          chapters and generates fresh, code-computed numericals and conceptual questions with instant step-by-step
          feedback—even offline.
        </p>
      </div>

      {/* Prompt Builder */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="ai-topic-input" className="text-sm font-semibold">
            Topics you want more questions on
          </label>
          <div className="flex flex-wrap gap-2 text-xs">
            <button
              type="button"
              onClick={loadWeakestTopics}
              className="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 font-semibold hover:opacity-90 cursor-pointer"
            >
              Load My Weakest Topics
            </button>
            <button
              type="button"
              onClick={() => setTopicInput('')}
              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>

        <textarea
          id="ai-topic-input"
          rows={3}
          value={topicInput}
          onChange={(e) => setTopicInput(e.target.value)}
          placeholder="e.g. projectile range, vertical circle tension, Kutzbach DOF, Grashof inversions, gear ratios, stress-strain..."
          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        {/* Quick Topic Chips */}
        <div className="space-y-1.5">
          <div className="text-xs font-medium text-slate-500">Quick-add syllabus topics:</div>
          <div className="flex flex-wrap gap-1.5">
            {TOPIC_CATALOG.map((entry) => {
              const active = match.matchedChapterIds.includes(entry.chapterId);
              return (
                <button
                  key={entry.chapterId}
                  type="button"
                  onClick={() => appendTopicChip(entry.label)}
                  className={`px-2.5 py-1 rounded-full text-xs border transition-colors cursor-pointer ${
                    active
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:border-indigo-400'
                  }`}
                >
                  {entry.chapterId}: {entry.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Matched Chapters Feedback */}
        <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 p-3 text-xs space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-semibold text-slate-700 dark:text-slate-200">Detected chapters:</span>
            {match.matchedLabels.length > 0 ? (
              match.matchedChapterIds.map((chId) => (
                <button
                  key={chId}
                  type="button"
                  onClick={() => onOpenChapter(chId)}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 font-semibold hover:underline cursor-pointer"
                >
                  <CheckCircle2 className="w-3 h-3" /> {chId}
                </button>
              ))
            ) : (
              <span className="text-slate-400">None yet — add keywords or click chips above.</span>
            )}
          </div>
          {match.unmatchedTokens.length > 0 && (
            <div className="text-amber-700 dark:text-amber-300">
              Unrecognized phrase(s): {match.unmatchedTokens.join(', ')}. (Built-in mode matches syllabus keywords; optional Gemini mode can handle custom phrasing.)
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
            <label className="flex items-center gap-1.5">
              <span className="font-medium text-slate-600 dark:text-slate-300">Questions:</span>
              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value) as 5 | 10 | 15)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={15}>15</option>
              </select>
            </label>

            <label className="flex items-center gap-1.5">
              <span className="font-medium text-slate-600 dark:text-slate-300">Difficulty:</span>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as 'Mixed' | QuestionDifficulty)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5"
              >
                <option value="Mixed">Mixed (Easy + Moderate)</option>
                <option value="Easy">Easy</option>
                <option value="Moderate">Moderate</option>
              </select>
            </label>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={handleGenerate}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-semibold cursor-pointer shadow-sm"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
            {loading ? 'Generating...' : 'Generate Practice Set'}
          </button>
        </div>

        {/* Optional BYOK Gemini toggle */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs">
          <label className="inline-flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-400">
            <input
              type="checkbox"
              checked={useGemini}
              onChange={(e) => setUseGemini(e.target.checked)}
            />
            <KeyRound className="w-3.5 h-3.5" />
            <span>Use Optional Gemini API Key (for custom open-ended LLM phrasing; off = offline code-computed AI)</span>
          </label>
          {useGemini && (
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Paste Gemini API key (stored only in your browser localStorage)"
                className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs"
              />
            </div>
          )}
        </div>

        {errorMsg && (
          <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* Generated Question Set */}
      {generated.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold">
              Generated Questions ({generated.length})
            </h2>
            <button
              type="button"
              onClick={handleGenerate}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> New Number Variations
            </button>
          </div>

          <PracticeSection
            questions={generated}
            correctIds={solvedIds}
            onRecordAttempt={(qId, isCorrect) => {
              const q = generated.find((item) => item.id === qId);
              if (isCorrect && !solvedIds.includes(qId)) {
                setSolvedIds((prev) => [...prev, qId]);
              }
              if (q) {
                onRecordPractice(q.chapterId, qId, isCorrect);
              }
            }}
          />

          {match.matchedChapterIds.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-slate-500">
              <span>Want to review the theory behind these questions?</span>
              {match.matchedChapterIds.map((chId) => (
                <button
                  key={chId}
                  type="button"
                  onClick={() => onOpenChapter(chId)}
                  className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 font-semibold hover:underline cursor-pointer"
                >
                  Open {chId} <ArrowRight className="w-3 h-3" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
