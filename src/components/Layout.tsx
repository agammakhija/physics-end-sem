import React, { useState } from 'react';
import {
  BookOpen,
  Calculator,
  Layers,
  GraduationCap,
  BarChart3,
  Sun,
  Moon,
  Menu,
  X,
  Atom,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { ChapterData } from '../types/course';

export type AppView =
  | { kind: 'home' }
  | { kind: 'chapter'; chapterId: string }
  | { kind: 'formulas' }
  | { kind: 'flashcards' }
  | { kind: 'exam' }
  | { kind: 'ai'; initialPrompt?: string }
  | { kind: 'progress' };

interface LayoutProps {
  view: AppView;
  onNavigate: (view: AppView) => void;
  darkMode: boolean;
  onToggleDark: () => void;
  storageOk: boolean;
  chapters: ChapterData[];
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  view,
  onNavigate,
  darkMode,
  onToggleDark,
  storageOk,
  chapters,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: AppView['kind']; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Course Map', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'formulas', label: 'Formula Sheet', icon: <Calculator className="w-4 h-4" /> },
    { id: 'flashcards', label: 'Flashcards', icon: <Layers className="w-4 h-4" /> },
    { id: 'exam', label: 'Exam Mode', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'ai', label: 'AI Drill', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'progress', label: 'Progress', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  const handleNav = (next: AppView) => {
    onNavigate(next);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleNav({ kind: 'home' })}
            className="flex items-center gap-2.5 text-left font-semibold tracking-tight hover:opacity-80 transition-opacity cursor-pointer"
          >
            <span className="p-1.5 rounded-lg bg-indigo-600 text-white">
              <Atom className="w-4 h-4" />
            </span>
            <span className="text-sm sm:text-base leading-tight">
              Applied Physics
              <span className="hidden md:inline text-slate-500 dark:text-slate-400 font-normal">
                {' '}
                — Mechanics Behind Robotics
              </span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const active = view.kind === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav({ kind: item.id } as AppView)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {/* Quick chapter dropdown */}
            <select
              aria-label="Jump to chapter"
              value={view.kind === 'chapter' ? view.chapterId : ''}
              onChange={(e) => {
                if (e.target.value) handleNav({ kind: 'chapter', chapterId: e.target.value });
              }}
              className="hidden sm:block text-xs sm:text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 max-w-[190px]"
            >
              <option value="">Jump to chapter...</option>
              {chapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {ch.code}: {ch.shortTitle}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={onToggleDark}
              aria-label="Toggle dark mode"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => {
                const active = view.kind === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav({ kind: item.id } as AppView)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium cursor-pointer ${
                      active
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                );
              })}
            </div>
            <div>
              <select
                aria-label="Jump to chapter mobile"
                value={view.kind === 'chapter' ? view.chapterId : ''}
                onChange={(e) => {
                  if (e.target.value) handleNav({ kind: 'chapter', chapterId: e.target.value });
                }}
                className="w-full text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2"
              >
                <option value="">Jump to chapter...</option>
                {chapters.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.code}: {ch.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </header>

      {!storageOk && (
        <div className="bg-amber-50 dark:bg-amber-950/60 border-b border-amber-200 dark:border-amber-800 px-4 py-2 text-xs text-amber-800 dark:text-amber-200 flex items-center justify-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Browser storage is unavailable. Progress will work in this session but won’t persist after closing.</span>
        </div>
      )}

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 sm:py-8">{children}</main>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-5 text-center text-xs text-slate-500 dark:text-slate-400">
        Applied Physics — Mechanics Behind Robotics • SI Units Everywhere • Based on L1–L23, L27 Course Notes
      </footer>
    </div>
  );
};
