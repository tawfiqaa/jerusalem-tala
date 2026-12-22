import React from 'react';
import {
  AlertCircle,
  Bell,
  CalendarClock,
  Clock,
  GraduationCap,
  Heart,
  MapPin,
  Navigation,
  Share2,
  X,
} from 'lucide-react';
import type { Language, RecommendedActivity, TravelMode, UserLocation } from '../types';
import { formatDuration, interpolate, translations } from '../i18n/translations';
import { buildGoogleMapsDirectionsUrl } from '../utils/routing';
import { getJerusalemNow } from '../utils/recommendation';
import { resolveActivityImage } from '../utils/images';

interface ActivityDetailModalProps {
  item: RecommendedActivity | null;
  lang: Language;
  origin: UserLocation | null;
  travelMode: TravelMode;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onShare: (item: RecommendedActivity) => void;
  onSetReminderForActivity: (travelBackMinutes: number) => void;
}

export const ActivityDetailModal: React.FC<ActivityDetailModalProps> = ({
  item,
  lang,
  origin,
  travelMode,
  isFavorite,
  onClose,
  onToggleFavorite,
  onShare,
  onSetReminderForActivity,
}) => {
  if (!item) return null;

  const t = translations[lang];
  const {
    activity,
    travel,
    roundTripTravelMinutes,
    safetyBufferMinutes,
    totalRequiredMinutes,
    remainingFreeMinutes,
  } = item;

  const navUrl = buildGoogleMapsDirectionsUrl(
    origin?.lat,
    origin?.lng,
    activity.lat,
    activity.lng,
    travelMode
  );

  const todayIdx = getJerusalemNow().day;

  const reservationLabel =
    activity.reservation.required === 'required'
      ? t.reservationRequired
      : activity.reservation.required === 'recommended'
      ? t.reservationRecommended
      : t.reservationNone;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activity.name[lang]}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="animate-fade-up relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] border border-sand-200 bg-white shadow-2xl sm:rounded-[2rem] dark:border-basalt-700 dark:bg-basalt-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Image Banner */}
        <div className="relative h-56 w-full sm:h-64">
          <img
            src={resolveActivityImage(activity.image)}
            alt={activity.name[lang]}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />

          <button
            id="modal-close-btn"
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="absolute top-4 end-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/75"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute inset-x-5 bottom-4">
            <span className="inline-block rounded-lg bg-terracotta-500 px-2.5 py-1 text-xs font-bold text-white">
              {t.categories[activity.category]}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl leading-tight">
              {activity.name[lang]}
            </h2>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-5 p-5 sm:p-7">
          {/* Description */}
          <p className="text-sm leading-relaxed text-stone-ink sm:text-base dark:text-sand-100">
            {activity.description[lang]}
          </p>

          {/* Address & Price */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-sand-200 bg-sand-50/70 p-3.5 dark:border-basalt-700 dark:bg-basalt-800/70">
              <div className="flex items-center gap-1.5 text-xs font-bold text-stone-muted dark:text-sand-300">
                <MapPin className="h-3.5 w-3.5 text-terracotta-500" />
                <span>{t.detailAddress}</span>
              </div>
              <div className="mt-1 text-sm font-bold text-stone-ink dark:text-sand-50">
                {activity.address[lang]}
              </div>
              <div className="mt-0.5 text-xs text-stone-muted dark:text-sand-300">
                {interpolate(t.distanceKm, { km: travel.distanceKm })} •{' '}
                {travel.source === 'osrm' ? t.sourceOsrm : t.sourceEstimated}
              </div>
            </div>

            <div className="rounded-2xl border border-sand-200 bg-sand-50/70 p-3.5 dark:border-basalt-700 dark:bg-basalt-800/70">
              <div className="text-xs font-bold text-stone-muted dark:text-sand-300">
                {lang === 'he' ? 'מחיר משוער לאדם' : lang === 'ar' ? 'السعر التقديري للشخص' : 'Estimated Price / Person'}
              </div>
              <div className="mt-1 text-lg font-extrabold text-stone-ink dark:text-sand-50">
                {activity.estimatedPrice === 0 ? (
                  t.free
                ) : (
                  <span>
                    {lang === 'he' ? 'משוער ' : lang === 'ar' ? 'تقديري ' : 'Est. '}
                    <span dir="ltr">~₪{activity.estimatedPrice}</span>
                  </span>
                )}
              </div>
              <div className="mt-0.5 text-xs text-stone-muted dark:text-sand-300">
                {activity.priceVerifiedNote[lang]}
              </div>
            </div>
          </div>

          {/* Full Time Breakdown */}
          <div className="rounded-2xl border border-olive-100 bg-olive-50/60 p-4 dark:border-olive-600/30 dark:bg-olive-600/10">
            <div className="mb-3 flex items-center gap-2 text-sm font-extrabold text-olive-700 dark:text-olive-100">
              <Clock className="h-4 w-4" />
              <span>{t.detailTimeBreakdown}</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs sm:grid-cols-4">
              <div className="rounded-xl bg-white p-2.5 dark:bg-basalt-900">
                <div className="text-stone-muted dark:text-sand-300">{t.roundTrip}</div>
                <div className="mt-0.5 text-sm font-extrabold text-stone-ink dark:text-sand-50">
                  {roundTripTravelMinutes} {t.minutesShort}
                </div>
              </div>
              <div className="rounded-xl bg-white p-2.5 dark:bg-basalt-900">
                <div className="text-stone-muted dark:text-sand-300">{t.activityDuration}</div>
                <div className="mt-0.5 text-sm font-extrabold text-stone-ink dark:text-sand-50">
                  {formatDuration(activity.durationMinutes, lang)}
                </div>
              </div>
              <div className="rounded-xl bg-white p-2.5 dark:bg-basalt-900">
                <div className="text-stone-muted dark:text-sand-300">{t.safetyBuffer}</div>
                <div className="mt-0.5 text-sm font-extrabold text-stone-ink dark:text-sand-50">
                  +{safetyBufferMinutes} {t.minutesShort}
                </div>
              </div>
              <div className="rounded-xl bg-olive-600 p-2.5 text-white">
                <div className="text-olive-100">{t.remainingFree}</div>
                <div className="mt-0.5 text-sm font-extrabold">
                  +{formatDuration(Math.max(0, remainingFreeMinutes), lang)}
                </div>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between text-xs font-bold text-olive-700 dark:text-olive-100">
              <span>
                {t.totalRequired}: {formatDuration(totalRequiredMinutes, lang)}
              </span>
              <button
                type="button"
                onClick={() => onSetReminderForActivity(travel.travelMinutesOneWay)}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-olive-700 shadow-xs hover:bg-sand-50 dark:bg-basalt-900 dark:text-olive-100"
              >
                <Bell className="h-3.5 w-3.5" />
                <span>{t.navReminder}</span>
              </button>
            </div>
          </div>

          {/* Student Discount */}
          <div
            className={`rounded-2xl border p-4 ${
              activity.studentDiscount?.verified
                ? 'border-amber-300/80 bg-amber-50/70 dark:border-amber-500/30 dark:bg-amber-500/10'
                : 'border-sand-200 bg-sand-50/60 dark:border-basalt-700 dark:bg-basalt-800/60'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-extrabold text-stone-ink dark:text-sand-50">
              <GraduationCap className="h-4 w-4 text-terracotta-600 dark:text-amber-300" />
              <span>{t.detailStudentDiscount}</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-stone-muted sm:text-sm dark:text-sand-200">
              {activity.studentDiscount?.verified
                ? activity.studentDiscount.text[lang]
                : t.detailNoVerifiedDiscount}
            </p>
          </div>

          {/* Reservation & Opening Hours */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-sand-200 p-4 dark:border-basalt-700">
              <div className="flex items-center gap-1.5 text-sm font-extrabold text-stone-ink dark:text-sand-50">
                <CalendarClock className="h-4 w-4 text-olive-600" />
                <span>{t.detailReservation}</span>
              </div>
              <div className="mt-1.5 inline-block rounded-lg bg-sand-100 px-2.5 py-1 text-xs font-bold text-stone-ink dark:bg-basalt-800 dark:text-sand-100">
                {reservationLabel}
              </div>
              <p className="mt-1.5 text-xs text-stone-muted dark:text-sand-300">
                {activity.reservation.note[lang]}
              </p>
            </div>

            <div className="rounded-2xl border border-sand-200 p-4 dark:border-basalt-700">
              <div className="text-sm font-extrabold text-stone-ink dark:text-sand-50">
                {t.detailOpeningHours}
              </div>
              {activity.openingHours.is24Hours ? (
                <div className="mt-2 text-sm font-bold text-olive-700 dark:text-olive-100">
                  {t.open247}
                </div>
              ) : activity.openingHours.schedule ? (
                <ul className="mt-2 space-y-1 text-xs">
                  {t.daysOfWeek.map((dayName, idx) => {
                    const slot = activity.openingHours.schedule?.[String(idx)];
                    const isToday = idx === todayIdx;
                    return (
                      <li
                        key={dayName}
                        className={`flex justify-between rounded-lg px-2 py-0.5 ${
                          isToday
                            ? 'bg-olive-50 font-bold text-olive-700 dark:bg-olive-600/20 dark:text-olive-100'
                            : 'text-stone-muted dark:text-sand-300'
                        }`}
                      >
                        <span>{dayName}</span>
                        <span dir="ltr">
                          {slot ? `${slot.open}–${slot.close}` : t.closedLabel}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
              <p className="mt-2 text-[11px] leading-relaxed text-stone-muted dark:text-sand-300">
                {activity.openingHours.note[lang]}
              </p>
            </div>
          </div>

          {/* Honesty Disclaimer */}
          <div className="flex items-start gap-2.5 rounded-2xl bg-sand-100/90 p-3.5 text-xs leading-relaxed text-stone-muted dark:bg-basalt-800 dark:text-sand-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-500" />
            <span>{t.detailHonestyDisclaimer}</span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href={navUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-olive-600 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-olive-700 dark:bg-olive-500"
            >
              <Navigation className="h-4 w-4" />
              <span>{t.btnNavigate}</span>
            </a>

            <button
              type="button"
              onClick={() => onToggleFavorite(activity.id)}
              className={`inline-flex items-center justify-center gap-2 rounded-2xl border px-4 py-3.5 text-sm font-bold transition-colors ${
                isFavorite
                  ? 'border-terracotta-500 bg-terracotta-50 text-terracotta-700 dark:bg-terracotta-500/20 dark:text-terracotta-100'
                  : 'border-sand-200 bg-white text-stone-ink hover:bg-sand-50 dark:border-basalt-700 dark:bg-basalt-800 dark:text-sand-100'
              }`}
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
              <span>{isFavorite ? t.btnSaved : t.btnSave}</span>
            </button>

            <button
              type="button"
              onClick={() => onShare(item)}
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-sand-200 bg-white px-4 py-3.5 text-sm font-bold text-stone-ink transition-colors hover:bg-sand-50 dark:border-basalt-700 dark:bg-basalt-800 dark:text-sand-100"
            >
              <Share2 className="h-4 w-4" />
              <span>{t.btnShare}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
