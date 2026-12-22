import type {
  Activity,
  ActivityCategory,
  GeneratedItinerary,
  ItineraryStop,
  OpenStatus,
  QuestionnaireAnswers,
  RecommendedActivity,
  TravelEstimate,
  TravelMode,
  WeatherState,
} from '../types';
import { estimateTravelFallback } from './routing';

export const SAFETY_BUFFER_MINUTES = 10;

/**
 * Gets current local day (0=Sun..6=Sat) and minutes since midnight in Asia/Jerusalem timezone.
 */
export function getJerusalemNow(): { day: number; minutesOfDay: number; formattedTime: string } {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jerusalem',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Sun';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const dayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  return {
    day: dayMap[weekdayStr] ?? now.getDay(),
    minutesOfDay: (hour === 24 ? 0 : hour) * 60 + minute,
    formattedTime: `${String(hour === 24 ? 0 : hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
  };
}

function parseTimeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

/**
 * Checks approximate opening status against current Jerusalem time.
 * Always reflects approximate/unverified nature honestly.
 */
export function evaluateOpenStatus(activity: Activity): OpenStatus {
  const hours = activity.openingHours;
  if (hours.is24Hours) return 'open_24_7';
  if (!hours.schedule) return 'unverified';

  const { day, minutesOfDay } = getJerusalemNow();
  const todayHours = hours.schedule[String(day)];
  if (!todayHours) return 'likely_closed';

  const openMin = parseTimeToMinutes(todayHours.open);
  const closeMin = parseTimeToMinutes(todayHours.close);

  if (minutesOfDay >= openMin && minutesOfDay <= closeMin - 15) {
    return 'likely_open';
  }
  return 'likely_closed';
}

export function evaluateWeatherFit(
  activity: Activity,
  weather: WeatherState
): 'ideal' | 'neutral' | 'caution' {
  if (weather.manualPreference === 'indoor') {
    return activity.setting === 'indoor' ? 'ideal' : activity.setting === 'both' ? 'neutral' : 'caution';
  }
  if (weather.manualPreference === 'outdoor') {
    return activity.setting === 'outdoor' ? 'ideal' : activity.setting === 'both' ? 'neutral' : 'caution';
  }

  if (weather.status !== 'live') return 'neutral';

  if (weather.condition === 'rainy' || weather.condition === 'cold' || weather.condition === 'hot') {
    if (activity.setting === 'indoor') return 'ideal';
    if (activity.setting === 'both') return 'neutral';
    return 'caution';
  }

  // Pleasant weather
  if (activity.setting === 'outdoor' || activity.setting === 'both') return 'ideal';
  return 'neutral';
}

export interface RecommendationOptions {
  activities: Activity[];
  answers: QuestionnaireAnswers;
  travelMap: Record<string, TravelEstimate>;
  weather: WeatherState;
  selectedCategory: ActivityCategory | 'all';
  hideLikelyClosed: boolean;
  onlyVerifiedDeals: boolean;
  sortBy: 'best' | 'nearest' | 'cheapest';
}

export function computeRecommendations({
  activities,
  answers,
  travelMap,
  weather,
  selectedCategory,
  hideLikelyClosed,
  onlyVerifiedDeals,
  sortBy,
}: RecommendationOptions): {
  results: RecommendedActivity[];
  diagnostics: {
    excludedByBudget: number;
    excludedByTime: number;
    excludedByCategory: number;
    excludedByClosed: number;
    suggestedBudget: number | null;
    suggestedExtraTime: number | null;
  };
} {
  const results: RecommendedActivity[] = [];
  let excludedByBudget = 0;
  let excludedByTime = 0;
  let excludedByCategory = 0;
  let excludedByClosed = 0;
  let minExcludedPrice = Infinity;
  let minExtraMinutesNeeded = Infinity;

  for (const activity of activities) {
    // 1. Social group match
    if (!activity.suitableFor.includes(answers.socialGroup)) {
      continue;
    }

    // 2. Travel time & 10-min safety buffer calculation
    const travel = travelMap[activity.id] ?? {
      distanceKm: 2.0,
      travelMinutesOneWay: 15,
      source: 'estimated' as const,
      mode: 'walk' as const,
    };
    const roundTripTravelMinutes = travel.travelMinutesOneWay * 2;
    const totalRequiredMinutes =
      roundTripTravelMinutes + activity.durationMinutes + SAFETY_BUFFER_MINUTES;
    const remainingFreeMinutes = answers.availableMinutes - totalRequiredMinutes;

    // 3. Budget filter
    const withinBudget =
      answers.budget === null || activity.estimatedPrice <= answers.budget;
    if (!withinBudget) {
      excludedByBudget++;
      if (activity.estimatedPrice < minExcludedPrice) {
        minExcludedPrice = activity.estimatedPrice;
      }
      continue;
    }

    // 4. Time filter (strictly exclude activities exceeding available time)
    if (totalRequiredMinutes > answers.availableMinutes) {
      excludedByTime++;
      const extra = totalRequiredMinutes - answers.availableMinutes;
      if (extra < minExtraMinutesNeeded) {
        minExtraMinutesNeeded = extra;
      }
      continue;
    }

    // 5. Verified student deals filter
    if (onlyVerifiedDeals && !activity.studentDiscount?.verified) {
      continue;
    }

    // 6. Manual weather indoor/outdoor filter
    if (weather.manualPreference === 'indoor' && activity.setting === 'outdoor') {
      continue;
    }
    if (weather.manualPreference === 'outdoor' && activity.setting === 'indoor') {
      continue;
    }

    // 7. Category filter
    if (selectedCategory !== 'all' && activity.category !== selectedCategory) {
      excludedByCategory++;
      continue;
    }

    // 8. Opening hours evaluation
    const openStatus = evaluateOpenStatus(activity);
    if (hideLikelyClosed && openStatus === 'likely_closed') {
      excludedByClosed++;
      continue;
    }

    // 9. Weather fit
    const weatherBoost = evaluateWeatherFit(activity, weather);

    // 10. Relevance & proximity scoring
    let score = 50;

    // Proximity score (closer is much better, up to +30)
    score += Math.max(0, 30 - travel.travelMinutesOneWay * 0.9);

    // Open status score
    if (openStatus === 'open_24_7' || openStatus === 'likely_open') score += 18;
    else if (openStatus === 'likely_closed') score -= 35;

    // Weather alignment
    if (weatherBoost === 'ideal') score += 12;
    else if (weatherBoost === 'caution') score -= 12;

    // Social specificity bonus (activities tailored specifically to group)
    if (activity.suitableFor.length <= 3) score += 6;
    if (answers.socialGroup === 'couple' && activity.category === 'romantic') score += 10;
    if (answers.socialGroup === 'student_group' && activity.studentDiscount?.verified) score += 10;

    // Time utilization sweet spot (uses 45%-90% of available time)
    const ratio = totalRequiredMinutes / Math.max(1, answers.availableMinutes);
    if (ratio >= 0.4 && ratio <= 0.9) score += 8;

    // Free / budget-friendly bonus
    if (activity.estimatedPrice === 0) score += 5;

    const matchReasons: string[] = [];
    if (travel.travelMinutesOneWay <= 12) matchReasons.push('nearby');
    if (activity.studentDiscount?.verified) matchReasons.push('student_deal');
    if (weatherBoost === 'ideal') matchReasons.push('weather_fit');
    if (activity.estimatedPrice === 0) matchReasons.push('free');

    results.push({
      activity,
      travel,
      roundTripTravelMinutes,
      safetyBufferMinutes: SAFETY_BUFFER_MINUTES,
      totalRequiredMinutes,
      remainingFreeMinutes,
      openStatus,
      score,
      matchReasons,
      weatherBoost,
    });
  }

  // Sort results
  results.sort((a, b) => {
    if (sortBy === 'nearest') {
      return a.travel.travelMinutesOneWay - b.travel.travelMinutesOneWay || b.score - a.score;
    }
    if (sortBy === 'cheapest') {
      return a.activity.estimatedPrice - b.activity.estimatedPrice || b.score - a.score;
    }
    return b.score - a.score;
  });

  const suggestedBudget =
    minExcludedPrice < Infinity ? Math.ceil(minExcludedPrice / 10) * 10 : null;
  const suggestedExtraTime =
    minExtraMinutesNeeded < Infinity ? Math.ceil(minExtraMinutesNeeded / 15) * 15 : null;

  return {
    results,
    diagnostics: {
      excludedByBudget,
      excludedByTime,
      excludedByCategory,
      excludedByClosed,
      suggestedBudget,
      suggestedExtraTime,
    },
  };
}

/**
 * Generates a cohesive multi-stop itinerary (2–3 varied stops) that fits within the
 * user's remaining time, budget, inter-stop travel, return leg, and 10-min safety buffer.
 */
export function generatePersonalizedItinerary(
  candidates: RecommendedActivity[],
  answers: QuestionnaireAnswers,
  travelMode: TravelMode,
  seedOffset = 0
): GeneratedItinerary | null {
  if (!answers.location || candidates.length === 0) return null;

  // Prefer open or 24/7 spots
  const pool = candidates.filter((c) => c.openStatus !== 'likely_closed');
  const usable = pool.length >= 2 ? pool : candidates;
  if (usable.length === 0) return null;

  const maxBudget = answers.budget ?? Infinity;
  const maxTime = answers.availableMinutes;

  // Rotate starting anchor by seedOffset for "Shuffle Route"
  const startIdx = seedOffset % Math.min(usable.length, 6);
  const first = usable[startIdx];

  const chosen: ItineraryStop[] = [];
  const usedIds = new Set<string>([first.activity.id]);
  const usedCategories = new Set<string>([first.activity.category]);

  let currentLat = first.activity.lat;
  let currentLng = first.activity.lng;
  let elapsed = first.travel.travelMinutesOneWay + first.activity.durationMinutes;
  let totalCost = first.activity.estimatedPrice;

  chosen.push({
    item: first,
    legFromPreviousMinutes: first.travel.travelMinutesOneWay,
    legDistanceKm: first.travel.distanceKm,
    legSource: first.travel.source,
    startOffsetMinutes: first.travel.travelMinutesOneWay,
    endOffsetMinutes: elapsed,
  });

  // Try chaining up to 3 total stops with varied categories and proximity
  while (chosen.length < 3) {
    let bestNext: {
      candidate: RecommendedActivity;
      legMin: number;
      legKm: number;
      returnMin: number;
      chainScore: number;
    } | null = null;

    for (const cand of usable) {
      if (usedIds.has(cand.activity.id)) continue;
      if (totalCost + cand.activity.estimatedPrice > maxBudget) continue;

      const leg = estimateTravelFallback(
        currentLat,
        currentLng,
        cand.activity.lat,
        cand.activity.lng,
        travelMode
      );
      const returnLeg = estimateTravelFallback(
        cand.activity.lat,
        cand.activity.lng,
        answers.location.lat,
        answers.location.lng,
        travelMode
      );

      const projectedTotal =
        elapsed +
        leg.travelMinutesOneWay +
        cand.activity.durationMinutes +
        returnLeg.travelMinutesOneWay +
        SAFETY_BUFFER_MINUTES;

      if (projectedTotal > maxTime) continue;

      // Prefer different category & short hop between stops
      const diversityBonus = usedCategories.has(cand.activity.category) ? -25 : 22;
      const proximityBonus = Math.max(0, 25 - leg.travelMinutesOneWay * 1.4);
      const chainScore = cand.score * 0.5 + diversityBonus + proximityBonus;

      if (!bestNext || chainScore > bestNext.chainScore) {
        bestNext = {
          candidate: cand,
          legMin: leg.travelMinutesOneWay,
          legKm: leg.distanceKm,
          returnMin: returnLeg.travelMinutesOneWay,
          chainScore,
        };
      }
    }

    if (!bestNext) break;

    const startOffset = elapsed + bestNext.legMin;
    elapsed = startOffset + bestNext.candidate.activity.durationMinutes;
    totalCost += bestNext.candidate.activity.estimatedPrice;
    currentLat = bestNext.candidate.activity.lat;
    currentLng = bestNext.candidate.activity.lng;
    usedIds.add(bestNext.candidate.activity.id);
    usedCategories.add(bestNext.candidate.activity.category);

    chosen.push({
      item: bestNext.candidate,
      legFromPreviousMinutes: bestNext.legMin,
      legDistanceKm: bestNext.legKm,
      legSource: 'estimated',
      startOffsetMinutes: startOffset,
      endOffsetMinutes: elapsed,
    });
  }

  const finalReturnMinutes =
    chosen.length === 1
      ? chosen[0].item.travel.travelMinutesOneWay
      : estimateTravelFallback(
          currentLat,
          currentLng,
          answers.location.lat,
          answers.location.lng,
          travelMode
        ).travelMinutesOneWay;

  const totalMinutes = elapsed + finalReturnMinutes + SAFETY_BUFFER_MINUTES;
  const remainingMinutes = Math.max(0, maxTime - totalMinutes);

  if (totalMinutes > maxTime) {
    return null;
  }

  const count = chosen.length;

  return {
    stops: chosen,
    returnLegMinutes: finalReturnMinutes,
    safetyBufferMinutes: SAFETY_BUFFER_MINUTES,
    totalMinutes,
    remainingMinutes,
    totalEstimatedCost: totalCost,
    title: {
      he:
        count === 1
          ? 'מסלול ירושלמי בן תחנה אחת'
          : `מסלול ירושלמי בן ${count} תחנות`,
      ar:
        count === 1
          ? 'مسار مقدسي من محطة واحدة'
          : count === 2
          ? 'مسار مقدسي من محطتين'
          : `مسار مقدسي من ${count} محطات`,
      en:
        count === 1
          ? '1-Stop Jerusalem Mini-Itinerary'
          : `${count}-Stop Jerusalem Mini-Itinerary`,
    },
  };
}
