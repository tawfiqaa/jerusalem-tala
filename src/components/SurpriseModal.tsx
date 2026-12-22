import React from 'react';
import {
  Clock,
  Dices,
  Heart,
  Info,
  MapPin,
  Navigation,
  Sparkles,
  X,
} from 'lucide-react';
import type { Language, RecommendedActivity, TravelMode, UserLocation } from '../types';
import { formatDuration, interpolate, translations } from '../i18n/translations';
import { buildGoogleMapsDirectionsUrl } from '../utils/routing';
import { resolveActivityImage } from '../utils/images';

interface SurpriseModalProps {
  item: RecommendedActivity | null;
  lang: Language;
  origin: UserLocation | null;
  travelMode: TravelMode;
  isFavorite: boolean;
  onClose: () => void;
  onRollAgain: () => void;
  onToggleFavorite: (id: string) => void;
  onOpenDetails: (item: RecommendedActivity) => void;
}

export const SurpriseModal: React.FC<SurpriseModalProps> = ({
  item,
  lang,
  origin,
  travelMode,
  isFavorite,
  onClose,
  onRollAgain,
  onToggleFavorite,
  onOpenDetails,
}) => {
  if (!item) return null;
  const t = translations[lang];
  const { activity, travel, totalRequiredMinutes, remainingFreeMinutes } = item;

  const navUrl = buildGoogleMapsDirectionsUrl(
    origin?.lat,
    origin?.lng,
    activity.lat,
    activity.lng,
    travelMode
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.surpriseTitle}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="animate-fade-up w-full max-w-lg overflow-hidden rounded-[2rem] border border-sand-200 bg-white shadow-2xl dark:border-basalt-700 dark:bg-basalt-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 w-full">
          <img
            src={resolveActivityImage(activity.image)}
            alt={activity.name[lang]}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="absolute top-3.5 end-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="absolute inset-x-5 bottom-4">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-terracotta-500 px-3 py-1 text-xs font-bold text-white">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.surpriseTitle}</span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-white leading-tight">
              {activity.name[lang]}
            </h2>
          </div>
        </div>

        <div className="space-y-4 p-5 sm:p-6">
          <p className="text-sm text-stone-muted dark:text-sand-300">
            {activity.description[lang]}
          </p>

          <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-stone-ink dark:text-sand-100">
            <span className="inline-flex items-center gap-1 rounded-xl bg-sand-100 px-3 py-1.5 dark:bg-basalt-800">
              <MapPin className="h-3.5 w-3.5 text-terracotta-500" />
              {activity.neighborhood[lang]} ({interpolate(t.distanceKm, { km: travel.distanceKm })})
            </span>
            <span className="inline-flex items-center gap-1 rounded-xl bg-sand-100 px-3 py-1.5 dark:bg-basalt-800">
              <Clock className="h-3.5 w-3.5 text-olive-600" />
              {formatDuration(totalRequiredMinutes, lang)} • +{formatDuration(remainingFreeMinutes, lang)}
            </span>
            <span className="rounded-xl bg-terracotta-50 px-3 py-1.5 text-terracotta-700 dark:bg-terracotta-500/20 dark:text-terracotta-100">
              {activity.estimatedPrice === 0 ? t.free : `~₪${activity.estimatedPrice}`}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <a
              href={navUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-olive-600 px-4 py-3 text-sm font-bold text-white hover:bg-olive-700"
            >
              <Navigation className="h-4 w-4" />
              <span>{t.btnNavigate}</span>
            </a>

            <button
              id="surprise-roll-again-btn"
              type="button"
              onClick={onRollAgain}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-terracotta-500 px-4 py-3 text-sm font-bold text-white hover:bg-terracotta-600"
            >
              <Dices className="h-4 w-4" />
              <span>{t.surpriseRollAgain}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenDetails(item);
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-sand-200 px-4 py-2.5 text-xs font-bold text-stone-ink hover:bg-sand-50 dark:border-basalt-700 dark:text-sand-100"
            >
              <Info className="h-3.5 w-3.5" />
              <span>{t.btnDetails}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleFavorite(activity.id)}
              className={`inline-flex items-center justify-center gap-1.5 rounded-2xl border px-4 py-2.5 text-xs font-bold ${
                isFavorite
                  ? 'border-terracotta-500 bg-terracotta-50 text-terracotta-700 dark:bg-terracotta-500/20 dark:text-terracotta-100'
                  : 'border-sand-200 text-stone-ink dark:border-basalt-700 dark:text-sand-100'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
              <span>{isFavorite ? t.btnSaved : t.btnSave}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
