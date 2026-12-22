import React from 'react';
import {
  Clock,
  Footprints,
  MapPin,
  Navigation,
  RefreshCw,
  Route,
  Wallet,
  X,
} from 'lucide-react';
import type {
  GeneratedItinerary,
  Language,
  RecommendedActivity,
  TravelMode,
  UserLocation,
} from '../types';
import { formatDuration, interpolate, translations } from '../i18n/translations';
import { buildGoogleMapsDirectionsUrl } from '../utils/routing';
import { resolveActivityImage } from '../utils/images';

interface ItineraryModalProps {
  isOpen: boolean;
  itinerary: GeneratedItinerary | null;
  origin: UserLocation | null;
  lang: Language;
  travelMode: TravelMode;
  onClose: () => void;
  onRegenerate: () => void;
  onOpenActivity: (item: RecommendedActivity) => void;
}

export const ItineraryModal: React.FC<ItineraryModalProps> = ({
  isOpen,
  itinerary,
  origin,
  lang,
  travelMode,
  onClose,
  onRegenerate,
  onOpenActivity,
}) => {
  if (!isOpen) return null;
  const t = translations[lang];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.itineraryTitle}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-fade-up max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] border border-sand-200 bg-white p-5 shadow-2xl sm:rounded-[2rem] sm:p-7 dark:border-basalt-700 dark:bg-basalt-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-olive-600 text-white">
              <Route className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-stone-ink sm:text-2xl dark:text-sand-50">
                {itinerary ? itinerary.title[lang] : t.itineraryTitle}
              </h2>
              <p className="mt-0.5 text-xs text-stone-muted sm:text-sm dark:text-sand-300">
                {t.itinerarySubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sand-100 text-stone-ink hover:bg-sand-200 dark:bg-basalt-800 dark:text-sand-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!itinerary ? (
          <div className="mt-6 rounded-2xl bg-sand-50 p-6 text-center text-sm text-stone-muted dark:bg-basalt-800 dark:text-sand-300">
            {t.itineraryEmpty}
          </div>
        ) : (
          <>
            {/* Summary Metrics */}
            <div className="mt-5 grid grid-cols-3 gap-2.5">
              <div className="rounded-2xl bg-sand-50 p-3 text-center dark:bg-basalt-800">
                <Wallet className="mx-auto mb-1 h-4 w-4 text-terracotta-500" />
                <div className="text-[11px] text-stone-muted dark:text-sand-300">
                  {t.itineraryTotalCost}
                </div>
                <div className="mt-0.5 text-sm font-extrabold text-stone-ink dark:text-sand-50">
                  {itinerary.totalEstimatedCost === 0
                    ? t.free
                    : `~₪${itinerary.totalEstimatedCost}`}
                </div>
              </div>

              <div className="rounded-2xl bg-sand-50 p-3 text-center dark:bg-basalt-800">
                <Clock className="mx-auto mb-1 h-4 w-4 text-olive-600" />
                <div className="text-[11px] text-stone-muted dark:text-sand-300">
                  {t.itineraryTotalTime}
                </div>
                <div className="mt-0.5 text-sm font-extrabold text-stone-ink dark:text-sand-50">
                  {formatDuration(itinerary.totalMinutes, lang)}
                </div>
              </div>

              <div className="rounded-2xl bg-olive-50 p-3 text-center dark:bg-olive-600/20">
                <Clock className="mx-auto mb-1 h-4 w-4 text-olive-700 dark:text-olive-100" />
                <div className="text-[11px] text-olive-700 dark:text-olive-100">
                  {t.itineraryRemaining}
                </div>
                <div className="mt-0.5 text-sm font-extrabold text-olive-700 dark:text-olive-100">
                  +{formatDuration(itinerary.remainingMinutes, lang)}
                </div>
              </div>
            </div>

            {/* Vertical Timeline */}
            <div className="mt-6 space-y-3">
              {/* Origin */}
              {origin && (
                <div className="flex items-center gap-3 rounded-2xl border border-sand-200 bg-sand-50/70 px-4 py-3 text-sm dark:border-basalt-700 dark:bg-basalt-800/70">
                  <MapPin className="h-4 w-4 shrink-0 text-olive-600" />
                  <span className="font-semibold text-stone-muted dark:text-sand-300">
                    {t.itineraryStartFrom}
                  </span>
                  <span className="font-bold text-stone-ink dark:text-sand-50">
                    {origin.label[lang]}
                  </span>
                </div>
              )}

              {itinerary.stops.map((stop, idx) => {
                const act = stop.item.activity;
                const prevLat = idx === 0 ? origin?.lat : itinerary.stops[idx - 1].item.activity.lat;
                const prevLng = idx === 0 ? origin?.lng : itinerary.stops[idx - 1].item.activity.lng;
                const navUrl = buildGoogleMapsDirectionsUrl(
                  prevLat,
                  prevLng,
                  act.lat,
                  act.lng,
                  travelMode
                );

                return (
                  <div key={act.id} className="space-y-2">
                    <div className="flex items-center gap-2 px-3 text-xs font-semibold text-stone-muted dark:text-sand-300">
                      <Footprints className="h-3.5 w-3.5 text-terracotta-500" />
                      <span>
                        {interpolate(t.itineraryStepTravel, {
                          min: stop.legFromPreviousMinutes,
                        })}{' '}
                        ({stop.legDistanceKm} {lang === 'en' ? 'km' : lang === 'ar' ? 'كم' : 'ק"מ'})
                      </span>
                    </div>

                    <div className="flex gap-3.5 rounded-2xl border border-sand-200 bg-white p-3.5 shadow-xs dark:border-basalt-700 dark:bg-basalt-800/80">
                      <img
                        src={resolveActivityImage(act.image)}
                        alt={act.name[lang]}
                        className="h-20 w-24 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-terracotta-500 text-xs font-extrabold text-white">
                            {idx + 1}
                          </span>
                          <h3 className="truncate text-sm font-extrabold text-stone-ink sm:text-base dark:text-sand-50">
                            {act.name[lang]}
                          </h3>
                        </div>
                        <p className="mt-1 text-xs text-stone-muted dark:text-sand-300">
                          {t.categories[act.category]} •{' '}
                          {formatDuration(act.durationMinutes, lang)} •{' '}
                          {act.estimatedPrice === 0 ? t.free : `~₪${act.estimatedPrice}`}
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          <a
                            href={navUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-olive-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-olive-700"
                          >
                            <Navigation className="h-3 w-3" />
                            <span>{t.btnNavigate}</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onOpenActivity(stop.item);
                            }}
                            className="rounded-lg border border-sand-200 px-2.5 py-1 text-xs font-bold text-stone-ink hover:bg-sand-50 dark:border-basalt-700 dark:text-sand-100"
                          >
                            {t.btnDetails}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Return leg + safety buffer */}
              <div className="flex items-center justify-between rounded-2xl border border-dashed border-olive-500/50 bg-olive-50/50 px-4 py-3 text-xs font-bold text-olive-700 dark:bg-olive-600/15 dark:text-olive-100">
                <span>{t.itineraryReturnLeg}</span>
                <span>
                  ~{itinerary.returnLegMinutes} + {itinerary.safetyBufferMinutes} {t.minutesShort}
                </span>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                id="itinerary-regenerate-btn"
                type="button"
                onClick={onRegenerate}
                className="inline-flex items-center gap-2 rounded-2xl bg-terracotta-500 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-terracotta-600"
              >
                <RefreshCw className="h-4 w-4" />
                <span>{t.itineraryRegenerate}</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
