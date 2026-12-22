import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Clock,
  GraduationCap,
  Heart,
  Home,
  Loader2,
  LocateFixed,
  MapPin,
  Search,
  Sparkles,
  User,
  Users,
  Wallet,
} from 'lucide-react';
import type {
  JerusalemLocation,
  Language,
  QuestionnaireAnswers,
  SocialGroup,
} from '../types';
import { formatDuration, interpolate, translations } from '../i18n/translations';

interface QuestionnaireProps {
  lang: Language;
  locations: JerusalemLocation[];
  answers: QuestionnaireAnswers;
  initialStep?: number;
  isEditing?: boolean;
  onUpdateAnswers: (next: QuestionnaireAnswers) => void;
  onComplete: () => void;
  onCancel: () => void;
}

const BUDGET_PRESETS: { labelKey?: 'budgetFree' | 'budgetUnlimited'; value: number | null }[] = [
  { labelKey: 'budgetFree', value: 0 },
  { value: 25 },
  { value: 50 },
  { value: 100 },
  { value: 200 },
  { labelKey: 'budgetUnlimited', value: null },
];

const TIME_OPTIONS = [30, 60, 90, 120, 180, 360, 720];

const SOCIAL_OPTIONS: { id: SocialGroup; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'alone', icon: User },
  { id: 'couple', icon: Heart },
  { id: 'friends', icon: Users },
  { id: 'family', icon: Home },
  { id: 'student_group', icon: GraduationCap },
];

export const Questionnaire: React.FC<QuestionnaireProps> = ({
  lang,
  locations,
  answers,
  initialStep = 1,
  isEditing = false,
  onUpdateAnswers,
  onComplete,
  onCancel,
}) => {
  const t = translations[lang];
  const isRtl = lang === 'he' || lang === 'ar';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const NextArrow = isRtl ? ArrowLeft : ArrowRight;

  const [step, setStep] = useState<number>(initialStep);
  const [searchQuery, setSearchQuery] = useState('');
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsFeedback, setGpsFeedback] = useState<{
    type: 'success' | 'warn' | 'error';
    text: string;
  } | null>(null);

  const filteredLocations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return locations;
    return locations.filter(
      (loc) =>
        loc.name.he.toLowerCase().includes(q) ||
        loc.name.ar.toLowerCase().includes(q) ||
        loc.name.en.toLowerCase().includes(q) ||
        loc.area.he.toLowerCase().includes(q) ||
        loc.area.en.toLowerCase().includes(q)
    );
  }, [locations, searchQuery]);

  const campuses = filteredLocations.filter((l) => l.type === 'campus');
  const neighborhoods = filteredLocations.filter((l) => l.type === 'neighborhood');

  const handleDetectGps = () => {
    if (!navigator.geolocation) {
      setGpsFeedback({ type: 'error', text: t.gpsUnsupported });
      return;
    }
    setGpsLoading(true);
    setGpsFeedback(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsLoading(false);
        const { latitude, longitude } = pos.coords;
        const inJerusalemArea =
          latitude >= 31.68 && latitude <= 31.88 && longitude >= 35.08 && longitude <= 35.33;

        if (!inJerusalemArea) {
          setGpsFeedback({ type: 'warn', text: t.gpsOutOfJerusalem });
          return;
        }

        onUpdateAnswers({
          ...answers,
          location: {
            id: 'gps-current',
            label: {
              he: 'המיקום הנוכחי שלי (GPS)',
              ar: 'موقعي الحالي (GPS)',
              en: 'My Current Location (GPS)',
            },
            lat: latitude,
            lng: longitude,
            source: 'gps',
          },
        });
        setGpsFeedback({ type: 'success', text: t.gpsSuccess });
      },
      () => {
        setGpsLoading(false);
        setGpsFeedback({ type: 'error', text: t.gpsDenied });
      },
      { enableHighAccuracy: true, timeout: 7000 }
    );
  };

  const selectManualLocation = (loc: JerusalemLocation) => {
    setGpsFeedback(null);
    onUpdateAnswers({
      ...answers,
      location: {
        id: loc.id,
        label: loc.name,
        lat: loc.lat,
        lng: loc.lng,
        source: 'manual',
      },
    });
  };

  const handleBack = () => {
    if (step === 1) {
      onCancel();
    } else {
      setStep(step - 1);
    }
  };

  const canContinue = step !== 1 || answers.location !== null;

  const handleNext = () => {
    if (!canContinue) return;
    if (step < 4) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const progressPercent = (step / 4) * 100;

  return (
    <main className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="animate-fade-up rounded-[2rem] border border-sand-200 bg-white p-5 shadow-md sm:p-9 dark:border-basalt-700 dark:bg-basalt-900">
        {/* Top bar: Back + Step counter + Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between gap-3">
            <button
              id="questionnaire-back-btn"
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-1.5 rounded-xl border border-sand-200 bg-sand-50 px-3.5 py-2 text-sm font-semibold text-stone-ink transition-colors hover:border-olive-500 dark:border-basalt-700 dark:bg-basalt-800 dark:text-sand-100"
            >
              <BackArrow className="h-4 w-4" />
              <span>{t.back}</span>
            </button>

            <div className="flex items-center gap-2">
              {[1, 2, 3, 4].map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={s > 1 && !answers.location}
                  onClick={() => setStep(s)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    s === step
                      ? 'w-7 bg-terracotta-500'
                      : s < step
                      ? 'w-2.5 bg-olive-500'
                      : 'w-2.5 bg-sand-200 dark:bg-basalt-700'
                  }`}
                  aria-label={`Step ${s}`}
                />
              ))}
              <span className="ms-2 text-xs font-bold text-stone-muted dark:text-sand-300">
                {interpolate(t.stepOf, { current: step, total: 4 })}
              </span>
            </div>
          </div>

          {/* Continuous Progress Bar */}
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-sand-100 dark:bg-basalt-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-olive-600 to-terracotta-500 transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* STEP 1: CURRENT LOCATION */}
        {step === 1 && (
          <div className="animate-fade-up space-y-5">
            <div>
              <h1 className="text-2xl font-extrabold text-stone-ink sm:text-3xl dark:text-sand-50">
                {t.step1Title}
              </h1>
              <p className="mt-1.5 text-sm text-stone-muted sm:text-base dark:text-sand-300">
                {t.step1Subtitle}
              </p>
            </div>

            {/* GPS Detection Button */}
            <button
              id="detect-gps-btn"
              type="button"
              onClick={handleDetectGps}
              disabled={gpsLoading}
              className="flex w-full items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed border-olive-500/60 bg-olive-50/70 px-5 py-4 text-sm font-bold text-olive-700 transition-all hover:border-olive-600 hover:bg-olive-50 disabled:opacity-60 sm:text-base dark:border-olive-500/50 dark:bg-olive-600/15 dark:text-olive-100"
            >
              {gpsLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <LocateFixed className="h-5 w-5" />
              )}
              <span>{gpsLoading ? t.detectingGps : t.detectGps}</span>
            </button>

            {gpsFeedback && (
              <div
                className={`rounded-2xl px-4 py-3 text-sm font-medium ${
                  gpsFeedback.type === 'success'
                    ? 'bg-olive-50 text-olive-700 dark:bg-olive-600/20 dark:text-olive-100'
                    : gpsFeedback.type === 'warn'
                    ? 'bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-200'
                    : 'bg-terracotta-50 text-terracotta-700 dark:bg-terracotta-500/20 dark:text-terracotta-100'
                }`}
              >
                {gpsFeedback.text}
              </div>
            )}

            {/* Search Filter */}
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-stone-muted" />
              <input
                id="location-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchLocationPlaceholder}
                className="w-full rounded-2xl border border-sand-200 bg-sand-50 py-3 ps-10 pe-4 text-sm text-stone-ink placeholder:text-stone-muted focus:border-olive-500 focus:bg-white focus:outline-none dark:border-basalt-700 dark:bg-basalt-800 dark:text-sand-50 dark:placeholder:text-sand-300/60"
              />
            </div>

            {/* Campuses */}
            {campuses.length > 0 && (
              <div>
                <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-olive-700 dark:text-olive-100">
                  <GraduationCap className="h-4 w-4" />
                  <span>{t.campusesGroup}</span>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {campuses.map((loc) => {
                    const selected = answers.location?.id === loc.id;
                    return (
                      <button
                        key={loc.id}
                        id={`loc-btn-${loc.id}`}
                        type="button"
                        onClick={() => selectManualLocation(loc)}
                        className={`flex items-center justify-between gap-2 rounded-2xl border p-3.5 text-start transition-all ${
                          selected
                            ? 'border-olive-600 bg-olive-50 ring-2 ring-olive-500/30 dark:border-olive-500 dark:bg-olive-600/20'
                            : 'border-sand-200 bg-white hover:border-olive-500/50 hover:bg-sand-50 dark:border-basalt-700 dark:bg-basalt-800/60 dark:hover:bg-basalt-800'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm font-bold text-stone-ink dark:text-sand-50">
                            {loc.name[lang]}
                          </div>
                          <div className="text-xs text-stone-muted dark:text-sand-300">
                            {loc.area[lang]}
                          </div>
                        </div>
                        {selected && (
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-olive-600 text-white">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Neighborhoods */}
            {neighborhoods.length > 0 && (
              <div>
                <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-terracotta-700 dark:text-terracotta-100">
                  <Building2 className="h-4 w-4" />
                  <span>{t.neighborhoodsGroup}</span>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {neighborhoods.map((loc) => {
                    const selected = answers.location?.id === loc.id;
                    return (
                      <button
                        key={loc.id}
                        id={`loc-btn-${loc.id}`}
                        type="button"
                        onClick={() => selectManualLocation(loc)}
                        className={`flex items-center justify-between gap-2 rounded-2xl border p-3.5 text-start transition-all ${
                          selected
                            ? 'border-terracotta-500 bg-terracotta-50 ring-2 ring-terracotta-500/25 dark:border-terracotta-500 dark:bg-terracotta-500/20'
                            : 'border-sand-200 bg-white hover:border-terracotta-500/50 hover:bg-sand-50 dark:border-basalt-700 dark:bg-basalt-800/60 dark:hover:bg-basalt-800'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm font-bold text-stone-ink dark:text-sand-50">
                            {loc.name[lang]}
                          </div>
                          <div className="text-xs text-stone-muted dark:text-sand-300">
                            {loc.area[lang]}
                          </div>
                        </div>
                        {selected && (
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-terracotta-500 text-white">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: BUDGET */}
        {step === 2 && (
          <div className="animate-fade-up space-y-6">
            <div>
              <h1 className="text-2xl font-extrabold text-stone-ink sm:text-3xl dark:text-sand-50">
                {t.step2Title}
              </h1>
              <p className="mt-1.5 text-sm text-stone-muted sm:text-base dark:text-sand-300">
                {t.step2Subtitle}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {BUDGET_PRESETS.map((preset) => {
                const selected = answers.budget === preset.value;
                const label = preset.labelKey
                  ? t[preset.labelKey]
                  : `₪${preset.value}`;
                return (
                  <button
                    key={String(preset.value)}
                    id={`budget-btn-${preset.value ?? 'unlimited'}`}
                    type="button"
                    onClick={() =>
                      onUpdateAnswers({ ...answers, budget: preset.value })
                    }
                    className={`flex flex-col items-center justify-center rounded-2xl border p-4 text-center transition-all ${
                      selected
                        ? 'border-terracotta-500 bg-terracotta-50 text-terracotta-700 ring-2 ring-terracotta-500/25 dark:border-terracotta-500 dark:bg-terracotta-500/20 dark:text-terracotta-100'
                        : 'border-sand-200 bg-sand-50/60 text-stone-ink hover:border-terracotta-500/50 dark:border-basalt-700 dark:bg-basalt-800 dark:text-sand-100'
                    }`}
                  >
                    <Wallet className="mb-1.5 h-5 w-5 opacity-80" />
                    <span className="text-base font-extrabold">{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Custom Budget Slider */}
            <div className="rounded-3xl border border-sand-200 bg-sand-50/80 p-5 dark:border-basalt-700 dark:bg-basalt-800/70">
              <div className="mb-3 flex items-center justify-between gap-2">
                <label
                  htmlFor="custom-budget-slider"
                  className="text-sm font-semibold text-stone-ink dark:text-sand-100"
                >
                  {t.customBudgetLabel}
                </label>
                <span className="rounded-xl bg-terracotta-500 px-3 py-1 text-sm font-extrabold text-white">
                  {answers.budget === null
                    ? t.budgetUnlimited
                    : answers.budget === 0
                    ? t.free
                    : interpolate(t.upToBudget, { amount: answers.budget })}
                </span>
              </div>
              <input
                id="custom-budget-slider"
                type="range"
                min={0}
                max={300}
                step={5}
                value={answers.budget === null ? 300 : Math.min(300, answers.budget)}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  onUpdateAnswers({
                    ...answers,
                    budget: val >= 300 ? null : val,
                  });
                }}
                className="jeru-slider w-full"
              />
              <div className="mt-2 flex justify-between text-xs font-medium text-stone-muted dark:text-sand-300">
                <span>₪0</span>
                <span>₪75</span>
                <span>₪150</span>
                <span>₪225</span>
                <span>{t.budgetUnlimited}</span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: AVAILABLE TIME */}
        {step === 3 && (
          <div className="animate-fade-up space-y-6">
            <div>
              <h1 className="text-2xl font-extrabold text-stone-ink sm:text-3xl dark:text-sand-50">
                {t.step3Title}
              </h1>
              <p className="mt-1.5 text-sm text-stone-muted sm:text-base dark:text-sand-300">
                {t.step3Subtitle}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {TIME_OPTIONS.map((mins) => {
                const selected = answers.availableMinutes === mins;
                return (
                  <button
                    key={mins}
                    id={`time-btn-${mins}`}
                    type="button"
                    onClick={() =>
                      onUpdateAnswers({ ...answers, availableMinutes: mins })
                    }
                    className={`flex flex-col items-center justify-center rounded-2xl border p-4 text-center transition-all ${
                      selected
                        ? 'border-olive-600 bg-olive-50 text-olive-700 ring-2 ring-olive-500/30 dark:border-olive-500 dark:bg-olive-600/20 dark:text-olive-100'
                        : 'border-sand-200 bg-sand-50/60 text-stone-ink hover:border-olive-500/50 dark:border-basalt-700 dark:bg-basalt-800 dark:text-sand-100'
                    }`}
                  >
                    <Clock className="mb-1.5 h-5 w-5 opacity-80" />
                    <span className="text-base font-extrabold">
                      {formatDuration(mins, lang)}
                    </span>
                    <span className="mt-0.5 text-xs text-stone-muted dark:text-sand-300">
                      {mins} {t.minutesShort}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-olive-50/80 px-4 py-3.5 text-sm font-medium text-olive-700 dark:bg-olive-600/15 dark:text-olive-100">
              <Clock className="h-5 w-5 shrink-0" />
              <span>{t.timeBufferNote}</span>
            </div>
          </div>
        )}

        {/* STEP 4: SOCIAL GROUP */}
        {step === 4 && (
          <div className="animate-fade-up space-y-6">
            <div>
              <h1 className="text-2xl font-extrabold text-stone-ink sm:text-3xl dark:text-sand-50">
                {t.step4Title}
              </h1>
              <p className="mt-1.5 text-sm text-stone-muted sm:text-base dark:text-sand-300">
                {t.step4Subtitle}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {SOCIAL_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const selected = answers.socialGroup === opt.id;
                const copy = t.socialGroups[opt.id];
                return (
                  <button
                    key={opt.id}
                    id={`social-btn-${opt.id}`}
                    type="button"
                    onClick={() =>
                      onUpdateAnswers({ ...answers, socialGroup: opt.id })
                    }
                    className={`flex items-start gap-3.5 rounded-2xl border p-4 text-start transition-all ${
                      selected
                        ? 'border-terracotta-500 bg-terracotta-50 ring-2 ring-terracotta-500/25 dark:border-terracotta-500 dark:bg-terracotta-500/20'
                        : 'border-sand-200 bg-sand-50/60 hover:border-terracotta-500/50 dark:border-basalt-700 dark:bg-basalt-800'
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                        selected
                          ? 'bg-terracotta-500 text-white'
                          : 'bg-white text-olive-700 dark:bg-basalt-900 dark:text-olive-100'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-base font-extrabold text-stone-ink dark:text-sand-50">
                        {copy.label}
                      </div>
                      <div className="mt-0.5 text-xs leading-relaxed text-stone-muted dark:text-sand-300">
                        {copy.desc}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="mt-8 flex items-center justify-between gap-3 border-t border-sand-200 pt-5 dark:border-basalt-700">
          {answers.location ? (
            <div className="hidden items-center gap-1.5 text-xs font-semibold text-stone-muted sm:flex dark:text-sand-300">
              <MapPin className="h-3.5 w-3.5 text-olive-600" />
              <span className="max-w-[240px] truncate">{answers.location.label[lang]}</span>
            </div>
          ) : (
            <div />
          )}

          <div className="flex w-full items-center justify-end gap-2.5 sm:w-auto">
            {isEditing && step < 4 && answers.location && (
              <button
                type="button"
                onClick={onComplete}
                className="rounded-2xl border border-olive-600 px-5 py-3 text-sm font-bold text-olive-700 transition-colors hover:bg-olive-50 dark:border-olive-500 dark:text-olive-100 dark:hover:bg-olive-600/20"
              >
                {t.seeResults}
              </button>
            )}

            <button
              id="questionnaire-next-btn"
              type="button"
              disabled={!canContinue}
              onClick={handleNext}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-terracotta-500 px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-terracotta-600 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto sm:text-base"
            >
              {step === 4 ? (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>{t.seeResults}</span>
                </>
              ) : (
                <>
                  <span>{t.next}</span>
                  <NextArrow className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
