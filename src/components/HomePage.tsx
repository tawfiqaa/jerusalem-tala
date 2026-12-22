import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Users,
  Wallet,
} from 'lucide-react';
import type { Language } from '../types';
import { translations } from '../i18n/translations';
import { resolveActivityImage } from '../utils/images';

interface HomePageProps {
  lang: Language;
  totalActivitiesCount: number;
  onStartQuestionnaire: () => void;
  onOpenStudentDeals: () => void;
}

const SHOWCASE_CARDS = [
  {
    image: '/images/mahane_yehuda.jpg',
    label: { he: 'שוק מחנה יהודה', ar: 'سوق محني يهودا', en: 'Mahane Yehuda' },
  },
  {
    image: '/images/yemin_moshe_romantic.jpg',
    label: { he: 'ימין משה בשקיעה', ar: 'يمين موشيه عند الغروب', en: 'Yemin Moshe at Dusk' },
  },
  {
    image: '/images/study_library.jpg',
    label: { he: 'הספרייה הלאומית', ar: 'المكتبة الوطنية', en: 'National Library' },
  },
  {
    image: '/images/gazelle_valley_nature.jpg',
    label: { he: 'עמק הצבאים', ar: 'وادي الغزلان', en: 'Gazelle Valley' },
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  totalActivitiesCount,
  onStartQuestionnaire,
  onOpenStudentDeals,
}) => {
  const t = translations[lang];
  const isRtl = lang === 'he' || lang === 'ar';
  const CtaArrow = isRtl ? ArrowLeft : ArrowRight;

  const stepIcons = [MapPin, Wallet, Clock, Users];

  return (
    <main className="animate-fade-up">
      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-4 pt-5 pb-10 sm:px-6 sm:pt-8">
        <div className="relative overflow-hidden rounded-[2rem] shadow-xl">
          <img
            src={resolveActivityImage('/images/hero_jerusalem.jpg')}
            alt="Jerusalem golden hour limestone architecture and olive trees"
            className="h-[520px] w-full object-cover object-center sm:h-[580px]"
          />
          {/* Rich warm editorial gradient scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1511]/92 via-[#1A1511]/55 to-[#1A1511]/25" />

          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-12 lg:p-16">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold tracking-wide text-sand-200 sm:text-sm">
                {t.heroBadge}
              </p>

              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl leading-[1.08]">
                {t.heroTitle}
              </h1>

              <p className="mt-4 max-w-xl text-lg font-normal text-sand-100/95 sm:text-2xl leading-relaxed">
                {t.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  id="hero-start-btn"
                  type="button"
                  onClick={onStartQuestionnaire}
                  className="group inline-flex items-center gap-2.5 rounded-2xl bg-terracotta-500 px-7 py-4 text-base font-bold text-white shadow-lg shadow-terracotta-700/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-600 focus:outline-none focus:ring-2 focus:ring-terracotta-100 sm:text-lg"
                >
                  <span>{t.heroCta}</span>
                  <CtaArrow className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-[-3px] ltr:group-hover:translate-x-[3px]" />
                </button>

                <button
                  id="hero-student-deals-btn"
                  type="button"
                  onClick={onOpenStudentDeals}
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/15 px-5 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/25 sm:text-base"
                >
                  <GraduationCap className="h-5 w-5" />
                  <span>{t.heroSecondaryCta}</span>
                </button>
              </div>

              {/* Clean Trust Indicators */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/20 pt-5 text-xs font-medium text-sand-200 sm:text-sm">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-terracotta-100" />
                  {totalActivitiesCount}+{' '}
                  {lang === 'he'
                    ? 'מקומות אמיתיים בירושלים'
                    : lang === 'ar'
                    ? 'مكاناً حقيقياً في القدس'
                    : 'real Jerusalem spots'}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-terracotta-100" />
                  {t.heroStatsSmartTime}
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-terracotta-100" />
                  {t.heroStatsNoSignup}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works — 4 Steps */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-7 flex items-end justify-between gap-4">
          <h2 className="text-2xl font-extrabold tracking-tight text-stone-ink sm:text-3xl dark:text-sand-50">
            {t.howItWorksTitle}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.howSteps.map((step, idx) => {
            const Icon = stepIcons[idx];
            return (
              <div
                key={step.title}
                className="rounded-3xl border border-sand-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-basalt-700 dark:bg-basalt-900"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-olive-50 text-olive-600 dark:bg-olive-600/20 dark:text-olive-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-extrabold text-sand-300 dark:text-basalt-700">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-stone-ink dark:text-sand-50">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-muted dark:text-sand-300">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Visual Jerusalem Highlights Strip */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
          {SHOWCASE_CARDS.map((card) => (
            <button
              key={card.image}
              type="button"
              onClick={onStartQuestionnaire}
              className="group relative overflow-hidden rounded-3xl text-start shadow-sm focus:outline-none focus:ring-2 focus:ring-olive-500"
            >
              <img
                src={resolveActivityImage(card.image)}
                alt={card.label[lang]}
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <span className="text-sm font-bold text-white sm:text-base">
                  {card.label[lang]}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
};
