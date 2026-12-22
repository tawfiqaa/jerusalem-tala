import React from 'react';
import {
  Clock,
  GraduationCap,
  Heart,
  Info,
  MapPin,
  Navigation,
  Share2,
  Sun,
  Home,
} from 'lucide-react';
import type { Language, RecommendedActivity, TravelMode, UserLocation } from '../types';
import { formatDuration, interpolate, translations } from '../i18n/translations';
import { buildGoogleMapsDirectionsUrl } from '../utils/routing';
import { resolveActivityImage } from '../utils/images';

interface ActivityCardProps {
  item: RecommendedActivity;
  lang: Language;
  origin: UserLocation | null;
  travelMode: TravelMode;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpenDetails: (item: RecommendedActivity) => void;
  onShare: (item: RecommendedActivity) => void;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({
  item,
  lang,
  origin,
  travelMode,
  isFavorite,
  onToggleFavorite,
  onOpenDetails,
  onShare,
}) => {
  const t = translations[lang];
  const { activity, travel, totalRequiredMinutes, remainingFreeMinutes, openStatus } = item;

  const navUrl = buildGoogleMapsDirectionsUrl(
    origin?.lat,
    origin?.lng,
    activity.lat,
    activity.lng,
    travelMode
  );

  const openBadge = () => {
    if (openStatus === 'open_24_7') {
      return {
        label: t.open247,
        cls: 'bg-olive-600/90 text-white',
      };
    }
    if (openStatus === 'likely_open') {
      return {
        label: t.likelyOpen,
        cls: 'bg-olive-600/90 text-white',
      };
    }
    if (openStatus === 'likely_closed') {
      return {
        label: t.likelyClosed,
        cls: 'bg-stone-800/85 text-amber-200',
      };
    }
    return {
      label: t.hoursUnverified,
      cls: 'bg-stone-800/80 text-sand-100',
    };
  };

  const statusStyle = openBadge();

  return (
    <article className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-sand-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-basalt-700 dark:bg-basalt-900">
      {/* Image Header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand-100 dark:bg-basalt-800">
        <img
          src={resolveActivityImage(activity.image)}
          alt={activity.name[lang]}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25" />

        {/* Top Badges */}
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-xl bg-white/92 px-2.5 py-1 text-xs font-bold text-stone-ink shadow-xs backdrop-blur-sm dark:bg-basalt-900/90 dark:text-sand-50">
              {t.categories[activity.category]}
            </span>
            <span className="inline-flex items-center gap-1 rounded-xl bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
              {activity.setting === 'indoor' ? (
                <Home className="h-3 w-3" />
              ) : (
                <Sun className="h-3 w-3" />
              )}
              {activity.setting === 'indoor'
                ? t.indoor
                : activity.setting === 'outdoor'
                ? t.outdoor
                : t.indoorOutdoor}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onToggleFavorite(activity.id)}
            aria-label={isFavorite ? t.btnSaved : t.btnSave}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full backdrop-blur-md transition-all ${
              isFavorite
                ? 'bg-terracotta-500 text-white shadow-sm'
                : 'bg-white/85 text-stone-ink hover:bg-white dark:bg-basalt-900/80 dark:text-sand-100'
            }`}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Bottom Image Overlay: Open Status + Verified Student Deal */}
        <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-1.5">
          <span
            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold backdrop-blur-sm ${statusStyle.cls}`}
          >
            {statusStyle.label}
          </span>

          {activity.studentDiscount?.verified && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-amber-400/95 px-2.5 py-1 text-[11px] font-extrabold text-stone-ink shadow-xs">
              <GraduationCap className="h-3.5 w-3.5" />
              {t.verifiedStudentDeal}
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="line-clamp-2 text-lg font-extrabold leading-snug text-stone-ink dark:text-sand-50">
              {activity.name[lang]}
            </h3>
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-stone-muted dark:text-sand-300">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-terracotta-500" />
              <span className="truncate">{activity.neighborhood[lang]}</span>
            </p>
          </div>

          {/* Estimated Price Pill */}
          <div className="shrink-0 rounded-2xl bg-sand-100 px-3 py-1.5 text-center dark:bg-basalt-800">
            <div className="text-sm font-extrabold text-stone-ink dark:text-sand-50">
              {activity.estimatedPrice === 0 ? (
                t.free
              ) : (
                <span dir="ltr">~₪{activity.estimatedPrice}</span>
              )}
            </div>
            {activity.estimatedPrice > 0 && (
              <div className="text-[10px] font-medium text-stone-muted dark:text-sand-300">
                {lang === 'he' ? 'משוער' : lang === 'ar' ? 'تقديري' : 'est.'}
              </div>
            )}
          </div>
        </div>

        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-stone-muted dark:text-sand-300">
          {activity.description[lang]}
        </p>

        {/* Required Time & Distance Breakdown Grid */}
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-sand-50/90 p-3 text-xs dark:bg-basalt-800/80">
          <div>
            <span className="block text-[11px] text-stone-muted dark:text-sand-300">
              {t.travelOneWay} ({interpolate(t.distanceKm, { km: travel.distanceKm })})
            </span>
            <span className="mt-0.5 flex items-center gap-1.5 font-bold text-stone-ink dark:text-sand-50">
              <span>{travel.travelMinutesOneWay} {t.minutesShort}</span>
              <span
                className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                  travel.source === 'osrm'
                    ? 'bg-olive-100 text-olive-700 dark:bg-olive-600/25 dark:text-olive-100'
                    : 'bg-sand-200 text-stone-muted dark:bg-basalt-700 dark:text-sand-200'
                }`}
              >
                {travel.source === 'osrm' ? t.sourceOsrm : t.sourceEstimated}
              </span>
            </span>
          </div>

          <div>
            <span className="block text-[11px] text-stone-muted dark:text-sand-300">
              {t.activityDuration}
            </span>
            <span className="mt-0.5 block font-bold text-stone-ink dark:text-sand-50">
              {formatDuration(activity.durationMinutes, lang)}
            </span>
          </div>

          <div className="border-t border-sand-200/80 pt-2 dark:border-basalt-700">
            <span className="block text-[11px] text-stone-muted dark:text-sand-300">
              {t.totalRequired} (+10{t.minutesShort})
            </span>
            <span className="mt-0.5 flex items-center gap-1 font-extrabold text-terracotta-700 dark:text-terracotta-100">
              <Clock className="h-3.5 w-3.5" />
              {formatDuration(totalRequiredMinutes, lang)}
            </span>
          </div>

          <div className="border-t border-sand-200/80 pt-2 dark:border-basalt-700">
            <span className="block text-[11px] text-stone-muted dark:text-sand-300">
              {t.remainingFree}
            </span>
            <span className="mt-0.5 block font-extrabold text-olive-700 dark:text-olive-100">
              +{formatDuration(Math.max(0, remainingFreeMinutes), lang)}
            </span>
          </div>
        </div>

        {/* 4 Functional Action Buttons */}
        <div className="mt-4 grid grid-cols-2 gap-2 pt-1">
          <a
            href={navUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-olive-600 px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-olive-700 dark:bg-olive-500 dark:hover:bg-olive-600"
          >
            <Navigation className="h-3.5 w-3.5" />
            <span>{t.btnNavigate}</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenDetails(item)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-sand-200 bg-white px-3 py-2.5 text-xs font-bold text-stone-ink transition-colors hover:border-olive-500 hover:bg-sand-50 dark:border-basalt-700 dark:bg-basalt-800 dark:text-sand-50 dark:hover:bg-basalt-700"
          >
            <Info className="h-3.5 w-3.5" />
            <span>{t.btnDetails}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(activity.id)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
              isFavorite
                ? 'border-terracotta-500 bg-terracotta-50 text-terracotta-700 dark:bg-terracotta-500/20 dark:text-terracotta-100'
                : 'border-sand-200 bg-sand-50/70 text-stone-muted hover:text-stone-ink dark:border-basalt-700 dark:bg-basalt-800/60 dark:text-sand-200'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
            <span>{isFavorite ? t.btnSaved : t.btnSave}</span>
          </button>

          <button
            type="button"
            onClick={() => onShare(item)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-sand-200 bg-sand-50/70 px-3 py-2 text-xs font-semibold text-stone-muted transition-colors hover:text-stone-ink dark:border-basalt-700 dark:bg-basalt-800/60 dark:text-sand-200"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>{t.btnShare}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
