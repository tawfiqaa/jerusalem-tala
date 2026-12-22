import React from 'react';
import {
  Bell,
  Compass,
  GraduationCap,
  Heart,
  Moon,
  Sun,
} from 'lucide-react';
import type { Language } from '../types';
import { translations } from '../i18n/translations';

export type AppView = 'home' | 'questionnaire' | 'results' | 'favorites' | 'student-deals';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  view: AppView;
  onNavigate: (view: AppView) => void;
  favoritesCount: number;
  hasResults: boolean;
  reminderRemainingLabel: string | null;
  onOpenReminder: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  darkMode,
  setDarkMode,
  view,
  onNavigate,
  favoritesCount,
  hasResults,
  reminderRemainingLabel,
  onOpenReminder,
}) => {
  const t = translations[lang];

  return (
    <header className="sticky top-0 z-40 border-b border-sand-200/80 bg-sand-50/88 backdrop-blur-md dark:border-basalt-700/80 dark:bg-basalt-950/88">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        {/* Brand */}
        <button
          id="nav-brand-btn"
          type="button"
          onClick={() => onNavigate('home')}
          className="group flex items-center gap-2.5 text-start focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-olive-600 text-white shadow-sm transition-transform duration-200 group-hover:scale-105 dark:bg-olive-500">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <div className="text-base font-extrabold tracking-tight text-stone-ink dark:text-sand-50 leading-none">
              {t.appName}
            </div>
            <div className="mt-0.5 hidden text-xs font-medium text-stone-muted sm:block dark:text-sand-300">
              {t.tagline}
            </div>
          </div>
        </button>

        {/* Center Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          <button
            id="nav-home-btn"
            type="button"
            onClick={() => onNavigate('home')}
            className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
              view === 'home'
                ? 'bg-olive-100 text-olive-700 dark:bg-olive-600/25 dark:text-olive-100'
                : 'text-stone-muted hover:bg-sand-100 hover:text-stone-ink dark:text-sand-300 dark:hover:bg-basalt-800 dark:hover:text-sand-50'
            }`}
          >
            {t.navHome}
          </button>

          <button
            id="nav-discover-btn"
            type="button"
            onClick={() => onNavigate(hasResults ? 'results' : 'questionnaire')}
            className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
              view === 'results' || view === 'questionnaire'
                ? 'bg-olive-100 text-olive-700 dark:bg-olive-600/25 dark:text-olive-100'
                : 'text-stone-muted hover:bg-sand-100 hover:text-stone-ink dark:text-sand-300 dark:hover:bg-basalt-800 dark:hover:text-sand-50'
            }`}
          >
            {t.navDiscover}
          </button>

          <button
            id="nav-student-deals-btn"
            type="button"
            onClick={() => onNavigate('student-deals')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
              view === 'student-deals'
                ? 'bg-olive-100 text-olive-700 dark:bg-olive-600/25 dark:text-olive-100'
                : 'text-stone-muted hover:bg-sand-100 hover:text-stone-ink dark:text-sand-300 dark:hover:bg-basalt-800 dark:hover:text-sand-50'
            }`}
          >
            <GraduationCap className="h-4 w-4" />
            <span>{t.navStudentDeals}</span>
          </button>

          <button
            id="nav-favorites-btn"
            type="button"
            onClick={() => onNavigate('favorites')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
              view === 'favorites'
                ? 'bg-terracotta-50 text-terracotta-700 dark:bg-terracotta-500/20 dark:text-terracotta-100'
                : 'text-stone-muted hover:bg-sand-100 hover:text-stone-ink dark:text-sand-300 dark:hover:bg-basalt-800 dark:hover:text-sand-50'
            }`}
          >
            <Heart className="h-4 w-4" />
            <span>{t.navFavorites}</span>
            {favoritesCount > 0 && (
              <span className="rounded-full bg-terracotta-500 px-1.5 py-0.5 text-[11px] font-bold text-white leading-none">
                {favoritesCount}
              </span>
            )}
          </button>
        </nav>

        {/* Right Controls: Reminder, Language, Theme */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            id="nav-reminder-btn"
            type="button"
            onClick={onOpenReminder}
            title={t.navReminder}
            className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-all sm:px-3 ${
              reminderRemainingLabel
                ? 'border-terracotta-500 bg-terracotta-50 text-terracotta-700 dark:border-terracotta-500/60 dark:bg-terracotta-500/20 dark:text-terracotta-100'
                : 'border-sand-200 bg-white text-stone-ink hover:border-olive-500 dark:border-basalt-700 dark:bg-basalt-900 dark:text-sand-100'
            }`}
          >
            <Bell className="h-4 w-4 shrink-0" />
            <span className="hidden lg:inline">
              {reminderRemainingLabel ?? t.navReminder}
            </span>
            {reminderRemainingLabel && (
              <span className="font-mono text-[11px] lg:hidden">
                {reminderRemainingLabel}
              </span>
            )}
          </button>

          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-xl border border-sand-200 bg-white p-0.5 dark:border-basalt-700 dark:bg-basalt-900"
          >
            {(['he', 'ar', 'en'] as Language[]).map((code) => (
              <button
                key={code}
                id={`lang-btn-${code}`}
                type="button"
                onClick={() => setLang(code)}
                className={`rounded-lg px-2 py-1 text-xs font-bold transition-colors ${
                  lang === code
                    ? 'bg-olive-600 text-white dark:bg-olive-500'
                    : 'text-stone-muted hover:text-stone-ink dark:text-sand-300 dark:hover:text-white'
                }`}
              >
                {code === 'he' ? 'עב' : code === 'ar' ? 'عر' : 'EN'}
              </button>
            ))}
          </div>

          {/* Dark Mode Toggle */}
          <button
            id="theme-toggle-btn"
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? t.themeLight : t.themeDark}
            title={darkMode ? t.themeLight : t.themeDark}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-sand-200 bg-white text-stone-ink transition-colors hover:border-olive-500 dark:border-basalt-700 dark:bg-basalt-900 dark:text-sand-100"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-olive-700" />}
          </button>
        </div>
      </div>

      {/* Mobile Bottom-style Quick Nav Row inside header on small screens */}
      <div className="flex items-center justify-around border-t border-sand-200/70 px-2 py-1.5 md:hidden dark:border-basalt-800">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
            view === 'home' ? 'bg-olive-100 text-olive-700 dark:bg-olive-600/25 dark:text-olive-100' : 'text-stone-muted dark:text-sand-300'
          }`}
        >
          {t.navHome}
        </button>
        <button
          type="button"
          onClick={() => onNavigate(hasResults ? 'results' : 'questionnaire')}
          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
            view === 'results' || view === 'questionnaire'
              ? 'bg-olive-100 text-olive-700 dark:bg-olive-600/25 dark:text-olive-100'
              : 'text-stone-muted dark:text-sand-300'
          }`}
        >
          {t.navDiscover}
        </button>
        <button
          type="button"
          onClick={() => onNavigate('student-deals')}
          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
            view === 'student-deals'
              ? 'bg-olive-100 text-olive-700 dark:bg-olive-600/25 dark:text-olive-100'
              : 'text-stone-muted dark:text-sand-300'
          }`}
        >
          {t.navStudentDeals}
        </button>
        <button
          type="button"
          onClick={() => onNavigate('favorites')}
          className={`flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold ${
            view === 'favorites'
              ? 'bg-terracotta-50 text-terracotta-700 dark:bg-terracotta-500/20 dark:text-terracotta-100'
              : 'text-stone-muted dark:text-sand-300'
          }`}
        >
          <span>{t.navFavorites}</span>
          {favoritesCount > 0 && (
            <span className="rounded-full bg-terracotta-500 px-1.5 text-[10px] font-bold text-white">
              {favoritesCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
