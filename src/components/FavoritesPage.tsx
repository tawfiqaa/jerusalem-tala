import React from 'react';
import { Compass, Heart } from 'lucide-react';
import type { Language, RecommendedActivity, TravelMode, UserLocation } from '../types';
import { translations } from '../i18n/translations';
import { ActivityCard } from './ActivityCard';

interface FavoritesPageProps {
  lang: Language;
  items: RecommendedActivity[];
  origin: UserLocation | null;
  travelMode: TravelMode;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onOpenDetails: (item: RecommendedActivity) => void;
  onShare: (item: RecommendedActivity) => void;
  onExplore: () => void;
}

export const FavoritesPage: React.FC<FavoritesPageProps> = ({
  lang,
  items,
  origin,
  travelMode,
  favorites,
  onToggleFavorite,
  onOpenDetails,
  onShare,
  onExplore,
}) => {
  const t = translations[lang];

  return (
    <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 animate-fade-up">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-terracotta-50 text-terracotta-600 dark:bg-terracotta-500/20 dark:text-terracotta-100">
          <Heart className="h-5 w-5 fill-current" />
        </div>
        <h1 className="text-2xl font-extrabold text-stone-ink sm:text-3xl dark:text-sand-50">
          {t.favoritesTitle} ({items.length})
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="rounded-[2rem] border border-sand-200 bg-white p-10 text-center shadow-xs dark:border-basalt-700 dark:bg-basalt-900">
          <Heart className="mx-auto h-10 w-10 text-sand-300 dark:text-basalt-700" />
          <p className="mx-auto mt-3 max-w-md text-sm text-stone-muted dark:text-sand-300">
            {t.favoritesEmpty}
          </p>
          <button
            type="button"
            onClick={onExplore}
            className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-terracotta-500 px-6 py-3 text-sm font-bold text-white hover:bg-terracotta-600"
          >
            <Compass className="h-4 w-4" />
            <span>{t.favoritesExploreCta}</span>
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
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
      )}
    </main>
  );
};
