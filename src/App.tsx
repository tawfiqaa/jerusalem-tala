import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BellRing, CheckCircle2, X } from 'lucide-react';
import rawActivities from './data/activities.json';
import rawLocations from './data/locations.json';
import type {
  Activity,
  ActivityCategory,
  JerusalemLocation,
  Language,
  QuestionnaireAnswers,
  RecommendedActivity,
  TravelEstimate,
  TravelMode,
  WeatherState,
} from './types';
import { translations } from './i18n/translations';
import {
  SAFETY_BUFFER_MINUTES,
  computeRecommendations,
  evaluateOpenStatus,
  evaluateWeatherFit,
  generatePersonalizedItinerary,
} from './utils/recommendation';
import {
  buildGoogleMapsDirectionsUrl,
  estimateTravelFallback,
  fetchTravelMatrix,
} from './utils/routing';
import { fetchJerusalemWeather } from './utils/weather';
import { Navbar, type AppView } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { Questionnaire } from './components/Questionnaire';
import { ResultsPage } from './components/ResultsPage';
import { ActivityDetailModal } from './components/ActivityDetailModal';
import { ItineraryModal } from './components/ItineraryModal';
import { SurpriseModal } from './components/SurpriseModal';
import {
  ClassReminderModal,
  type ClassReminderState,
} from './components/ClassReminderModal';
import { StudentDealsPage } from './components/StudentDealsPage';
import { FavoritesPage } from './components/FavoritesPage';

const ACTIVITIES = rawActivities as Activity[];
const LOCATIONS = rawLocations as JerusalemLocation[];

const DEFAULT_ORIGIN_LOC = LOCATIONS.find((l) => l.id === 'city-center') ?? LOCATIONS[0];

const STORAGE_KEYS = {
  favorites: 'jeru_go_favorites_v1',
  theme: 'jeru_go_theme_v1',
  lang: 'jeru_go_lang_v1',
  reminder: 'jeru_go_reminder_v1',
};

function playGentleChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.3);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.95);
  } catch {
    // Audio playback blocked by browser autoplay policy
  }
}

export function App() {
  // Language & Theme
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    return saved === 'he' || saved === 'ar' || saved === 'en' ? saved : 'he';
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return false;
  });

  // Navigation & Questionnaire state
  const [view, setView] = useState<AppView>('home');
  const [hasCompletedQuestionnaire, setHasCompletedQuestionnaire] = useState(false);
  const [questionnaireStep, setQuestionnaireStep] = useState(1);

  const [answers, setAnswers] = useState<QuestionnaireAnswers>({
    location: {
      id: DEFAULT_ORIGIN_LOC.id,
      label: DEFAULT_ORIGIN_LOC.name,
      lat: DEFAULT_ORIGIN_LOC.lat,
      lng: DEFAULT_ORIGIN_LOC.lng,
      source: 'manual',
    },
    budget: 50,
    availableMinutes: 120,
    socialGroup: 'friends',
  });

  // Results filters & view options
  const [selectedCategory, setSelectedCategory] = useState<ActivityCategory | 'all'>('all');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [travelMode, setTravelMode] = useState<TravelMode>('transit');
  const [hideLikelyClosed, setHideLikelyClosed] = useState(false);
  const [onlyVerifiedDeals, setOnlyVerifiedDeals] = useState(false);
  const [sortBy, setSortBy] = useState<'best' | 'nearest' | 'cheapest'>('best');

  // Favorites in localStorage
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.favorites);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  // Live Weather (Open-Meteo)
  const [weather, setWeather] = useState<WeatherState>({
    status: 'loading',
    manualPreference: 'auto',
  });

  // Routing / Travel Matrix (OSRM with clearly labeled Jerusalem fallback)
  const [travelMap, setTravelMap] = useState<Record<string, TravelEstimate>>({});
  const [routingLoading, setRoutingLoading] = useState(false);

  // Modals & Toasts
  const [detailItem, setDetailItem] = useState<RecommendedActivity | null>(null);
  const [surpriseItem, setSurpriseItem] = useState<RecommendedActivity | null>(null);
  const [itineraryOpen, setItineraryOpen] = useState(false);
  const [itinerarySeed, setItinerarySeed] = useState(0);
  const [reminderModalOpen, setReminderModalOpen] = useState(false);
  const [reminderDefaultTravel, setReminderDefaultTravel] = useState(15);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Return-to-Class Reminder
  const [reminder, setReminder] = useState<ClassReminderState | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.reminder);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as ClassReminderState;
      return parsed.targetReturnTimestamp > Date.now() ? parsed : null;
    } catch {
      return null;
    }
  });
  const [reminderAlertFired, setReminderAlertFired] = useState(false);
  const [nowTick, setNowTick] = useState(() => Date.now());
  const chimePlayedRef = useRef(false);

  const t = translations[lang];

  // Sync HTML dir/lang & document title
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    document.title = `${t.appName} — ${t.heroTitle}`;
    localStorage.setItem(STORAGE_KEYS.lang, lang);
  }, [lang, t.appName, t.heroTitle]);

  // Sync dark mode class
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem(STORAGE_KEYS.theme, darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // Persist favorites
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites]);

  // Persist reminder
  useEffect(() => {
    if (reminder) {
      localStorage.setItem(STORAGE_KEYS.reminder, JSON.stringify(reminder));
    } else {
      localStorage.removeItem(STORAGE_KEYS.reminder);
    }
  }, [reminder]);

  // Reminder ticker
  useEffect(() => {
    if (!reminder) return;
    const interval = setInterval(() => {
      const now = Date.now();
      setNowTick(now);
      if (now >= reminder.leaveByTimestamp && !chimePlayedRef.current) {
        chimePlayedRef.current = true;
        setReminderAlertFired(true);
        playGentleChime();
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [reminder]);

  // Fetch live Jerusalem weather on mount
  useEffect(() => {
    let active = true;
    fetchJerusalemWeather().then((res) => {
      if (!active) return;
      setWeather((prev) => ({ ...prev, ...res }));
    });
    return () => {
      active = false;
    };
  }, []);

  // Recompute travel matrix when origin or travelMode changes
  useEffect(() => {
    const loc = answers.location ?? {
      lat: DEFAULT_ORIGIN_LOC.lat,
      lng: DEFAULT_ORIGIN_LOC.lng,
    };

    // Immediate local fallback so UI never stalls
    const immediate: Record<string, TravelEstimate> = {};
    for (const act of ACTIVITIES) {
      immediate[act.id] = estimateTravelFallback(
        loc.lat,
        loc.lng,
        act.lat,
        act.lng,
        travelMode
      );
    }
    setTravelMap(immediate);

    let cancelled = false;
    setRoutingLoading(true);
    fetchTravelMatrix(loc.lat, loc.lng, ACTIVITIES, travelMode).then((matrix) => {
      if (cancelled) return;
      setTravelMap(matrix);
      setRoutingLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [answers.location?.lat, answers.location?.lng, travelMode]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3200);
  }, []);

  // Compute personalized recommendations
  const { results, diagnostics } = useMemo(
    () =>
      computeRecommendations({
        activities: ACTIVITIES,
        answers,
        travelMap,
        weather,
        selectedCategory,
        hideLikelyClosed,
        onlyVerifiedDeals,
        sortBy,
      }),
    [
      answers,
      travelMap,
      weather,
      selectedCategory,
      hideLikelyClosed,
      onlyVerifiedDeals,
      sortBy,
    ]
  );

  // Category counts across currently matching items (ignoring category filter itself)
  const categoryCounts = useMemo(() => {
    const base = computeRecommendations({
      activities: ACTIVITIES,
      answers,
      travelMap,
      weather,
      selectedCategory: 'all',
      hideLikelyClosed,
      onlyVerifiedDeals,
      sortBy,
    }).results;

    const counts: Record<ActivityCategory | 'all', number> = {
      all: base.length,
      food: 0,
      coffee: 0,
      desserts: 0,
      sports: 0,
      games: 0,
      nature: 0,
      romantic: 0,
      culture: 0,
      shopping: 0,
      studying: 0,
    };
    base.forEach((r) => {
      counts[r.activity.category] += 1;
    });
    return counts;
  }, [answers, travelMap, weather, hideLikelyClosed, onlyVerifiedDeals, sortBy]);

  // Build Recommendation wrappers for Favorites & Student Deals pages
  const allDecorated = useMemo<RecommendedActivity[]>(() => {
    return ACTIVITIES.map((activity) => {
      const travel = travelMap[activity.id] ?? {
        distanceKm: 2.0,
        travelMinutesOneWay: 15,
        source: 'estimated' as const,
        mode: travelMode,
      };
      const roundTripTravelMinutes = travel.travelMinutesOneWay * 2;
      const totalRequiredMinutes =
        roundTripTravelMinutes + activity.durationMinutes + SAFETY_BUFFER_MINUTES;
      const remainingFreeMinutes = Math.max(
        0,
        answers.availableMinutes - totalRequiredMinutes
      );
      return {
        activity,
        travel,
        roundTripTravelMinutes,
        safetyBufferMinutes: SAFETY_BUFFER_MINUTES,
        totalRequiredMinutes,
        remainingFreeMinutes,
        openStatus: evaluateOpenStatus(activity),
        score: 50,
        matchReasons: [],
        weatherBoost: evaluateWeatherFit(activity, weather),
      };
    });
  }, [travelMap, travelMode, answers.availableMinutes, weather]);

  const favoriteItems = useMemo(
    () => allDecorated.filter((d) => favorites.includes(d.activity.id)),
    [allDecorated, favorites]
  );

  const verifiedStudentDeals = useMemo(
    () =>
      allDecorated
        .filter((d) => d.activity.studentDiscount?.verified)
        .sort((a, b) => a.travel.travelMinutesOneWay - b.travel.travelMinutesOneWay),
    [allDecorated]
  );

  const freeJerusalemSpots = useMemo(
    () =>
      allDecorated
        .filter((d) => d.activity.estimatedPrice === 0)
        .sort((a, b) => a.travel.travelMinutesOneWay - b.travel.travelMinutesOneWay),
    [allDecorated]
  );

  const itinerary = useMemo(
    () =>
      itineraryOpen
        ? generatePersonalizedItinerary(results, answers, travelMode, itinerarySeed)
        : null,
    [itineraryOpen, results, answers, travelMode, itinerarySeed]
  );

  const handleToggleFavorite = useCallback((id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleShare = useCallback(
    async (item: RecommendedActivity) => {
      const act = item.activity;
      const navUrl = buildGoogleMapsDirectionsUrl(
        answers.location?.lat,
        answers.location?.lng,
        act.lat,
        act.lng,
        travelMode
      );
      const text = `${act.name[lang]} (${act.neighborhood[lang]}) — ${
        act.estimatedPrice === 0 ? t.free : `~₪${act.estimatedPrice}`
      }\n${navUrl}`;

      if (navigator.share) {
        try {
          await navigator.share({
            title: `JERU GO • ${act.name[lang]}`,
            text,
            url: navUrl,
          });
          return;
        } catch {
          // User canceled share or unsupported context -> fallback to clipboard
        }
      }

      try {
        await navigator.clipboard.writeText(text);
        showToast(t.copiedToClipboard);
      } catch {
        window.open(
          `https://wa.me/?text=${encodeURIComponent(text)}`,
          '_blank',
          'noopener,noreferrer'
        );
      }
    },
    [answers.location, lang, showToast, t.copiedToClipboard, t.free, travelMode]
  );

  const handleSurpriseMe = useCallback(() => {
    if (results.length === 0) return;
    const pool = results.length > 1
      ? results.filter((r) => r.activity.id !== surpriseItem?.activity.id)
      : results;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setSurpriseItem(pick);
  }, [results, surpriseItem]);

  // Reminder badge string for navbar
  const reminderRemainingLabel = useMemo(() => {
    if (!reminder) return null;
    const sec = Math.floor((reminder.leaveByTimestamp - nowTick) / 1000);
    if (sec <= 0) return t.reminderTimeToLeave;
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    return hrs > 0 ? `${hrs}:${String(mins).padStart(2, '0')}h` : `${mins}m`;
  }, [reminder, nowTick, t.reminderTimeToLeave]);

  return (
    <div className="flex min-h-screen flex-col bg-sand-50 text-stone-ink dark:bg-basalt-950 dark:text-sand-50">
      <Navbar
        lang={lang}
        setLang={setLang}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        view={view}
        onNavigate={(next) => {
          if (next === 'questionnaire') {
            setQuestionnaireStep(1);
          }
          setView(next);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        favoritesCount={favorites.length}
        hasResults={hasCompletedQuestionnaire}
        reminderRemainingLabel={reminderRemainingLabel}
        onOpenReminder={() => setReminderModalOpen(true)}
      />

      {/* Active Class Reminder Time-To-Leave Alert Banner */}
      {reminderAlertFired && reminder && (
        <div className="bg-terracotta-600 px-4 py-3 text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 text-sm font-bold">
            <div className="flex items-center gap-2">
              <BellRing className="h-5 w-5 animate-bounce" />
              <span>{t.reminderTimeToLeave}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setReminderAlertFired(false);
                setReminder(null);
              }}
              className="rounded-lg bg-white/20 px-3 py-1 text-xs hover:bg-white/30"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}

      {/* Main View Router */}
      <div className="flex-1">
        {view === 'home' && (
          <HomePage
            lang={lang}
            totalActivitiesCount={ACTIVITIES.length}
            onStartQuestionnaire={() => {
              setQuestionnaireStep(1);
              setView('questionnaire');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenStudentDeals={() => {
              setView('student-deals');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'questionnaire' && (
          <Questionnaire
            lang={lang}
            locations={LOCATIONS}
            answers={answers}
            initialStep={questionnaireStep}
            isEditing={hasCompletedQuestionnaire}
            onUpdateAnswers={setAnswers}
            onComplete={() => {
              setHasCompletedQuestionnaire(true);
              setView('results');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onCancel={() => {
              setView(hasCompletedQuestionnaire ? 'results' : 'home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'results' && (
          <ResultsPage
            lang={lang}
            answers={answers}
            results={results}
            categoryCounts={categoryCounts}
            diagnostics={diagnostics}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            viewMode={viewMode}
            onChangeViewMode={setViewMode}
            travelMode={travelMode}
            onChangeTravelMode={setTravelMode}
            routingLoading={routingLoading}
            hideLikelyClosed={hideLikelyClosed}
            onToggleHideLikelyClosed={setHideLikelyClosed}
            onlyVerifiedDeals={onlyVerifiedDeals}
            onToggleOnlyVerifiedDeals={setOnlyVerifiedDeals}
            sortBy={sortBy}
            onChangeSortBy={setSortBy}
            weather={weather}
            onChangeWeatherPref={(pref) =>
              setWeather((prev) => ({ ...prev, manualPreference: pref }))
            }
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onOpenDetails={setDetailItem}
            onShare={handleShare}
            onEditStep={(step) => {
              setQuestionnaireStep(step);
              setView('questionnaire');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSurpriseMe={handleSurpriseMe}
            onOpenItinerary={() => {
              setItinerarySeed(0);
              setItineraryOpen(true);
            }}
            onQuickUpdateAnswers={setAnswers}
            onResetFilters={() => {
              setSelectedCategory('all');
              setHideLikelyClosed(false);
              setOnlyVerifiedDeals(false);
              setWeather((prev) => ({ ...prev, manualPreference: 'auto' }));
            }}
          />
        )}

        {view === 'student-deals' && (
          <StudentDealsPage
            lang={lang}
            verifiedDeals={verifiedStudentDeals}
            freeSpots={freeJerusalemSpots}
            origin={answers.location}
            travelMode={travelMode}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onOpenDetails={setDetailItem}
            onShare={handleShare}
          />
        )}

        {view === 'favorites' && (
          <FavoritesPage
            lang={lang}
            items={favoriteItems}
            origin={answers.location}
            travelMode={travelMode}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onOpenDetails={setDetailItem}
            onShare={handleShare}
            onExplore={() => {
              setView(hasCompletedQuestionnaire ? 'results' : 'questionnaire');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </div>

      {/* Footer with Honest Transparency Note */}
      <footer className="mt-10 border-t border-sand-200 bg-sand-100/70 px-4 py-6 text-center text-xs leading-relaxed text-stone-muted dark:border-basalt-800 dark:bg-basalt-900/60 dark:text-sand-300">
        <div className="mx-auto max-w-4xl">{t.footerDisclaimer}</div>
      </footer>

      {/* Modals */}
      <ActivityDetailModal
        item={detailItem}
        lang={lang}
        origin={answers.location}
        travelMode={travelMode}
        isFavorite={detailItem ? favorites.includes(detailItem.activity.id) : false}
        onClose={() => setDetailItem(null)}
        onToggleFavorite={handleToggleFavorite}
        onShare={handleShare}
        onSetReminderForActivity={(travelMin) => {
          setDetailItem(null);
          setReminderDefaultTravel(travelMin);
          setReminderModalOpen(true);
        }}
      />

      <SurpriseModal
        item={surpriseItem}
        lang={lang}
        origin={answers.location}
        travelMode={travelMode}
        isFavorite={surpriseItem ? favorites.includes(surpriseItem.activity.id) : false}
        onClose={() => setSurpriseItem(null)}
        onRollAgain={handleSurpriseMe}
        onToggleFavorite={handleToggleFavorite}
        onOpenDetails={setDetailItem}
      />

      <ItineraryModal
        isOpen={itineraryOpen}
        itinerary={itinerary}
        origin={answers.location}
        lang={lang}
        travelMode={travelMode}
        onClose={() => setItineraryOpen(false)}
        onRegenerate={() => setItinerarySeed((s) => s + 1)}
        onOpenActivity={setDetailItem}
      />

      <ClassReminderModal
        isOpen={reminderModalOpen}
        lang={lang}
        reminder={reminder}
        defaultTravelMinutes={reminderDefaultTravel}
        onSaveReminder={(next) => {
          chimePlayedRef.current = false;
          setReminderAlertFired(false);
          setReminder(next);
          showToast(t.reminderActive);
        }}
        onClearReminder={() => {
          setReminder(null);
          setReminderAlertFired(false);
        }}
        onClose={() => setReminderModalOpen(false)}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 start-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-2xl bg-stone-ink px-4 py-3 text-xs font-bold text-white shadow-xl sm:text-sm dark:bg-sand-50 dark:text-stone-ink">
          <CheckCircle2 className="h-4 w-4 text-olive-500" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="ms-1 opacity-70 hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
