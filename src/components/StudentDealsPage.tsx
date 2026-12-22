import React, { useState } from 'react';
import { GraduationCap, ShieldCheck } from 'lucide-react';
import type { Language, RecommendedActivity, TravelMode, UserLocation } from '../types';
import { translations } from '../i18n/translations';
import { ActivityCard } from './ActivityCard';

interface StudentDealsPageProps {
  lang: Language;
  verifiedDeals: RecommendedActivity[];
  freeSpots: RecommendedActivity[];
  origin: UserLocation | null;
  travelMode: TravelMode;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onOpenDetails: (item: RecommendedActivity) => void;
  onShare: (item: RecommendedActivity) => void;
}

export const StudentDealsPage: React.FC<StudentDealsPageProps> = ({
  lang,
  verifiedDeals,
  freeSpots,
  origin,
  travelMode,
  favorites,
  onToggleFavorite,
  onOpenDetails,
  onShare,
}) => {
  const t = translations[lang];
  const [tab, setTab] = useState<'verified' | 'free'>('verified');

  const list = tab === 'verified' ? verifiedDeals : freeSpots;

  return (
    <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 animate-fade-up">
      <div className="rounded-[2rem] border border-sand-200 bg-white p-6 shadow-xs sm:p-8 dark:border-basalt-700 dark:bg-basalt-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-olive-700 dark:text-olive-100">
              <GraduationCap className="h-4 w-4" />
              <span>JERU GO STUDENTS</span>
            </div>
            <h1 className="mt-1.5 text-2xl font-extrabold text-stone-ink sm:text-3xl dark:text-sand-50">
              {t.studentDealsTitle}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-stone-muted dark:text-sand-300">
              {t.studentDealsSubtitle}
            </p>
          </div>

          <div className="inline-flex rounded-2xl border border-sand-200 bg-sand-50 p-1 dark:border-basalt-700 dark:bg-basalt-800">
            <button
              type="button"
              onClick={() => setTab('verified')}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                tab === 'verified'
                  ? 'bg-olive-600 text-white'
                  : 'text-stone-muted hover:text-stone-ink dark:text-sand-300'
              }`}
            >
              {t.verifiedStudentDeal} ({verifiedDeals.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('free')}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                tab === 'free'
                  ? 'bg-terracotta-500 text-white'
                  : 'text-stone-muted hover:text-stone-ink dark:text-sand-300'
              }`}
            >
              {t.free} ({freeSpots.length})
            </button>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-2xl bg-olive-50/80 px-4 py-3 text-xs font-medium text-olive-700 dark:bg-olive-600/15 dark:text-olive-100">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span>{t.studentDealsHonestyNote}</span>
        </div>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((item) => (
          <ActivityCard
            key={item.activity.id}
            item={item}
            lang={lang}
            origin={origin}
            travelMode={travelMode}
            isFavorite={favorites.includes(item.activity.id)}
            onToggleFavorite={onToggleFavorite}
            onOpenDetails={onOpenDetails}
            onShare={onShare}
          />
        ))}
      </div>
    </main>
  );
};
