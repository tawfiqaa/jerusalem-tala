import React from 'react';
import {
  Bus,
  Car,
  Clock,
  CloudRain,
  CloudSun,
  Dices,
  Footprints,
  GraduationCap,
  LayoutGrid,
  Map as MapIcon,
  MapPin,
  Pencil,
  Route,
  SlidersHorizontal,
  Sun,
  ThermometerSnowflake,
  Users,
  Wallet,
} from 'lucide-react';
import type {
  ActivityCategory,
  Language,
  QuestionnaireAnswers,
  RecommendedActivity,
  TravelMode,
  WeatherState,
} from '../types';
import { formatDuration, interpolate, translations } from '../i18n/translations';
import { ActivityCard } from './ActivityCard';
import { ActivityMap } from './ActivityMap';

interface ResultsPageProps {
  lang: Language;
  answers: QuestionnaireAnswers;
  results: RecommendedActivity[];
  categoryCounts: Record<ActivityCategory | 'all', number>;
  diagnostics: {
    excludedByBudget: number;
    excludedByTime: number;
    excludedByCategory: number;
    excludedByClosed: number;
    suggestedBudget: number | null;
    suggestedExtraTime: number | null;
  };
  selectedCategory: ActivityCategory | 'all';
  onSelectCategory: (cat: ActivityCategory | 'all') => void;
  viewMode: 'list' | 'map';
  onChangeViewMode: (mode: 'list' | 'map') => void;
  travelMode: TravelMode;
  onChangeTravelMode: (mode: TravelMode) => void;
  routingLoading: boolean;
  hideLikelyClosed: boolean;
  onToggleHideLikelyClosed: (val: boolean) => void;
  onlyVerifiedDeals: boolean;
  onToggleOnlyVerifiedDeals: (val: boolean) => void;
  sortBy: 'best' | 'nearest' | 'cheapest';
  onChangeSortBy: (sort: 'best' | 'nearest' | 'cheapest') => void;
  weather: WeatherState;
  onChangeWeatherPref: (pref: 'auto' | 'indoor' | 'outdoor') => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onOpenDetails: (item: RecommendedActivity) => void;
  onShare: (item: RecommendedActivity) => void;
  onEditStep: (step: number) => void;
  onSurpriseMe: () => void;
  onOpenItinerary: () => void;
  onQuickUpdateAnswers: (next: QuestionnaireAnswers) => void;
  onResetFilters: () => void;
}

const CATEGORIES: (ActivityCategory | 'all')[] = [
  'all',
  'food',
  'coffee',
  'desserts',
  'sports',
  'games',
  'nature',
  'romantic',
  'culture',
  'shopping',
  'studying',
];

export const ResultsPage: React.FC<ResultsPageProps> = ({
  lang,
  answers,
  results,
  categoryCounts,
  diagnostics,
  selectedCategory,
  onSelectCategory,
  viewMode,
  onChangeViewMode,
  travelMode,
  onChangeTravelMode,
  routingLoading,
  hideLikelyClosed,
  onToggleHideLikelyClosed,
  onlyVerifiedDeals,
  onToggleOnlyVerifiedDeals,
  sortBy,
  onChangeSortBy,
  weather,
  onChangeWeatherPref,
  favorites,
  onToggleFavorite,
  onOpenDetails,
  onShare,
  onEditStep,
  onSurpriseMe,
  onOpenItinerary,
  onQuickUpdateAnswers,
  onResetFilters,
}) => {
  const t = translations[lang];

  const weatherAdvice = () => {
    if (weather.status !== 'live') return t.weatherUnavailableTitle;
    if (weather.condition === 'rainy') return t.weatherRainyAdvice;
    if (weather.condition === 'cold') return t.weatherColdAdvice;
    if (weather.condition === 'hot') return t.weatherHotAdvice;
    return t.weatherPleasantAdvice;
  };

  const WeatherIcon =
    weather.condition === 'rainy'
      ? CloudRain
      : weather.condition === 'cold'
      ? ThermometerSnowflake
      : weather.condition === 'hot'
      ? Sun
      : CloudSun;

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 animate-fade-up">
      {/* Editable Answer Pills Bar */}
      <section className="rounded-[1.75rem] border border-sand-200 bg-white p-4 shadow-xs sm:p-5 dark:border-basalt-700 dark:bg-basalt-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-stone-ink sm:text-3xl dark:text-sand-50">
              {t.resultsTitle}
            </h1>
            <p className="mt-0.5 text-sm font-medium text-stone-muted dark:text-sand-300">
              {interpolate(t.resultsCount, { count: results.length })}
              {routingLoading && (
                <span className="ms-2 inline-block text-xs text-olive-600 dark:text-olive-100">
                  • {lang === 'he' ? 'מעדכן זמני הגעה...' : lang === 'ar' ? 'تحديث أوقات الوصول...' : 'Updating travel routes...'}
                </span>
              )}
            </p>
          </div>

          {/* Primary Action Buttons: Surprise Me + Build Itinerary */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              id="surprise-me-btn"
              type="button"
              disabled={results.length === 0}
              onClick={onSurpriseMe}
              className="inline-flex items-center gap-2 rounded-2xl bg-terracotta-500 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-terracotta-600 disabled:opacity-45"
            >
              <Dices className="h-4 w-4" />
              <span>{t.surpriseMe}</span>
            </button>

            <button
              id="build-itinerary-btn"
              type="button"
              disabled={results.length === 0}
              onClick={onOpenItinerary}
              className="inline-flex items-center gap-2 rounded-2xl bg-olive-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-olive-700 disabled:opacity-45 dark:bg-olive-500"
            >
              <Route className="h-4 w-4" />
              <span>{t.buildItinerary}</span>
            </button>
          </div>
        </div>

        {/* Clickable Answer Pills — Edit Any Step Without Restarting */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            id="edit-step-1-pill"
            type="button"
            onClick={() => onEditStep(1)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-sand-200 bg-sand-50 px-3 py-1.5 text-xs font-bold text-stone-ink transition-colors hover:border-olive-500 dark:border-basalt-700 dark:bg-basalt-800 dark:text-sand-100"
          >
            <MapPin className="h-3.5 w-3.5 text-olive-600" />
            <span className="max-w-[180px] truncate">
              {answers.location?.label[lang]}
            </span>
            <Pencil className="h-3 w-3 opacity-55" />
          </button>

          <button
            id="edit-step-2-pill"
            type="button"
            onClick={() => onEditStep(2)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-sand-200 bg-sand-50 px-3 py-1.5 text-xs font-bold text-stone-ink transition-colors hover:border-terracotta-500 dark:border-basalt-700 dark:bg-basalt-800 dark:text-sand-100"
          >
            <Wallet className="h-3.5 w-3.5 text-terracotta-500" />
            <span>
              {answers.budget === null
                ? t.budgetUnlimited
                : answers.budget === 0
                ? t.budgetFree
                : interpolate(t.upToBudget, { amount: answers.budget })}
            </span>
            <Pencil className="h-3 w-3 opacity-55" />
          </button>

          <button
            id="edit-step-3-pill"
            type="button"
            onClick={() => onEditStep(3)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-sand-200 bg-sand-50 px-3 py-1.5 text-xs font-bold text-stone-ink transition-colors hover:border-olive-500 dark:border-basalt-700 dark:bg-basalt-800 dark:text-sand-100"
          >
            <Clock className="h-3.5 w-3.5 text-olive-600" />
            <span>{formatDuration(answers.availableMinutes, lang)}</span>
            <Pencil className="h-3 w-3 opacity-55" />
          </button>

          <button
            id="edit-step-4-pill"
            type="button"
            onClick={() => onEditStep(4)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-sand-200 bg-sand-50 px-3 py-1.5 text-xs font-bold text-stone-ink transition-colors hover:border-terracotta-500 dark:border-basalt-700 dark:bg-basalt-800 dark:text-sand-100"
          >
            <Users className="h-3.5 w-3.5 text-terracotta-500" />
            <span>{t.socialGroups[answers.socialGroup].label}</span>
            <Pencil className="h-3 w-3 opacity-55" />
          </button>

          {/* Travel Mode Switcher */}
          <div className="ms-auto flex items-center rounded-xl border border-sand-200 bg-sand-50 p-0.5 dark:border-basalt-700 dark:bg-basalt-800">
            {(
              [
                { id: 'walk', icon: Footprints },
                { id: 'transit', icon: Bus },
                { id: 'car', icon: Car },
              ] as { id: TravelMode; icon: React.ComponentType<{ className?: string }> }[]
            ).map(({ id, icon: Icon }) => (
              <button
                key={id}
                id={`travel-mode-${id}`}
                type="button"
                onClick={() => onChangeTravelMode(id)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors ${
                  travelMode === id
                    ? 'bg-olive-600 text-white dark:bg-olive-500'
                    : 'text-stone-muted hover:text-stone-ink dark:text-sand-300'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{t.travelModes[id]}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Weather-Based Recommendation Bar */}
      <section className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-olive-100 bg-olive-50/75 px-4 py-3 dark:border-olive-600/30 dark:bg-olive-600/12">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-olive-700 shadow-xs dark:bg-basalt-900 dark:text-olive-100">
            <WeatherIcon className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold text-olive-700 dark:text-olive-100">
              <span>
                {weather.status === 'live'
                  ? `${t.weatherLiveTitle}: ${weather.temperatureC}°C`
                  : t.weatherUnavailableTitle}
              </span>
            </div>
            <p className="text-xs text-stone-muted dark:text-sand-200">
              {weatherAdvice()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-white p-1 shadow-xs dark:bg-basalt-900">
          {(
            [
              { id: 'auto', label: t.weatherAuto },
              { id: 'indoor', label: t.weatherIndoor },
              { id: 'outdoor', label: t.weatherOutdoor },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChangeWeatherPref(opt.id)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                weather.manualPreference === opt.id
                  ? 'bg-olive-600 text-white dark:bg-olive-500'
                  : 'text-stone-muted hover:text-stone-ink dark:text-sand-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      {/* Category Filter Chips */}
      <section className="mt-5">
        <div
          role="tablist"
          aria-label="Category filters"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-2 md:flex-wrap md:overflow-visible"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            const count = categoryCounts[cat] ?? 0;
            const label = cat === 'all' ? t.allCategories : t.categories[cat];
            return (
              <button
                key={cat}
                id={`cat-filter-${cat}`}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-2xl border px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                  active
                    ? 'border-terracotta-500 bg-terracotta-500 text-white shadow-sm'
                    : 'border-sand-200 bg-white text-stone-ink hover:border-terracotta-500/50 dark:border-basalt-700 dark:bg-basalt-900 dark:text-sand-100'
                }`}
              >
                <span>{label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-sand-100 text-stone-muted dark:bg-basalt-800 dark:text-sand-300'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Secondary Controls: List/Map Toggle, Sort, Open & Verified Deal Toggles */}
      <section className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* List / Map Toggle */}
          <div className="inline-flex rounded-xl border border-sand-200 bg-white p-1 dark:border-basalt-700 dark:bg-basalt-900">
            <button
              id="view-mode-list"
              type="button"
              onClick={() => onChangeViewMode('list')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                viewMode === 'list'
                  ? 'bg-stone-ink text-white dark:bg-sand-50 dark:text-stone-ink'
                  : 'text-stone-muted hover:text-stone-ink dark:text-sand-300'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>{t.listView}</span>
            </button>
            <button
              id="view-mode-map"
              type="button"
              onClick={() => onChangeViewMode('map')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                viewMode === 'map'
                  ? 'bg-stone-ink text-white dark:bg-sand-50 dark:text-stone-ink'
                  : 'text-stone-muted hover:text-stone-ink dark:text-sand-300'
              }`}
            >
              <MapIcon className="h-3.5 w-3.5" />
              <span>{t.mapView}</span>
            </button>
          </div>

          {/* Sort */}
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-sand-200 bg-white px-3 py-1.5 text-xs font-bold dark:border-basalt-700 dark:bg-basalt-900">
            <SlidersHorizontal className="h-3.5 w-3.5 text-stone-muted" />
            <select
              id="results-sort-select"
              value={sortBy}
              onChange={(e) =>
                onChangeSortBy(e.target.value as 'best' | 'nearest' | 'cheapest')
              }
              className="bg-transparent text-stone-ink focus:outline-none dark:text-sand-50"
            >
              <option value="best">{t.sortBestMatch}</option>
              <option value="nearest">{t.sortNearest}</option>
              <option value="cheapest">{t.sortCheapest}</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-stone-muted dark:text-sand-300">
          <label className="inline-flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={hideLikelyClosed}
              onChange={(e) => onToggleHideLikelyClosed(e.target.checked)}
              className="h-4 w-4 rounded accent-olive-600"
            />
            <span>{t.hideLikelyClosed}</span>
          </label>

          <label className="inline-flex cursor-pointer items-center gap-1.5">
            <input
              type="checkbox"
              checked={onlyVerifiedDeals}
              onChange={(e) => onToggleOnlyVerifiedDeals(e.target.checked)}
              className="h-4 w-4 rounded accent-terracotta-500"
            />
            <GraduationCap className="h-3.5 w-3.5 text-terracotta-500" />
            <span>{t.onlyVerifiedDeals}</span>
          </label>
        </div>
      </section>

      {/* Main Content: Empty State OR Grid / Map */}
      <section className="mt-6">
        {results.length === 0 ? (
          <div className="rounded-[2rem] border border-sand-200 bg-white p-8 text-center shadow-xs dark:border-basalt-700 dark:bg-basalt-900">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-terracotta-50 text-terracotta-600 dark:bg-terracotta-500/20 dark:text-terracotta-100">
              <MapPin className="h-7 w-7" />
            </div>
            <h2 className="mt-4 text-xl font-extrabold text-stone-ink dark:text-sand-50">
              {t.emptyTitle}
            </h2>
            <p className="mx-auto mt-1.5 max-w-lg text-sm text-stone-muted dark:text-sand-300">
              {t.emptySubtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {selectedCategory !== 'all' && diagnostics.excludedByCategory > 0 && (
                <button
                  type="button"
                  onClick={() => onSelectCategory('all')}
                  className="rounded-xl bg-olive-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-olive-700"
                >
                  {t.emptySuggestionCategory}
                </button>
              )}

              {hideLikelyClosed && diagnostics.excludedByClosed > 0 && (
                <button
                  type="button"
                  onClick={() => onToggleHideLikelyClosed(false)}
                  className="rounded-xl bg-olive-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-olive-700"
                >
                  {t.emptySuggestionClosed}
                </button>
              )}

              {diagnostics.suggestedExtraTime !== null && (
                <button
                  type="button"
                  onClick={() =>
                    onQuickUpdateAnswers({
                      ...answers,
                      availableMinutes:
                        answers.availableMinutes + diagnostics.suggestedExtraTime!,
                    })
                  }
                  className="rounded-xl bg-terracotta-500 px-4 py-2.5 text-xs font-bold text-white hover:bg-terracotta-600"
                >
                  {interpolate(t.emptySuggestionTime, {
                    minutes: diagnostics.suggestedExtraTime,
                  })}
                </button>
              )}

              {diagnostics.suggestedBudget !== null && (
                <button
                  type="button"
                  onClick={() =>
                    onQuickUpdateAnswers({
                      ...answers,
                      budget: diagnostics.suggestedBudget,
                    })
                  }
                  className="rounded-xl bg-terracotta-500 px-4 py-2.5 text-xs font-bold text-white hover:bg-terracotta-600"
                >
                  {interpolate(t.emptySuggestionBudget, {
                    amount: diagnostics.suggestedBudget,
                  })}
                </button>
              )}

              <button
                type="button"
                onClick={onResetFilters}
                className="rounded-xl border border-sand-200 px-4 py-2.5 text-xs font-bold text-stone-ink hover:bg-sand-50 dark:border-basalt-700 dark:text-sand-100"
              >
                {t.emptyResetFilters}
              </button>
            </div>
          </div>
        ) : viewMode === 'map' ? (
          <ActivityMap
            items={results}
            origin={answers.location}
            lang={lang}
            travelMode={travelMode}
            onSelectActivity={onOpenDetails}
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((item) => (
              <ActivityCard
                key={item.activity.id}
                item={item}
                lang={lang}
                origin={answers.location}
                travelMode={travelMode}
                isFavorite={favorites.includes(item.activity.id)}
                onToggleFavorite={onToggleFavorite}
                onOpenDetails={onOpenDetails}
                onShare={onShare}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};
