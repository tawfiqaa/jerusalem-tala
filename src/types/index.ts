export type Language = 'he' | 'ar' | 'en';

export interface LocalizedText {
  he: string;
  ar: string;
  en: string;
}

export type ActivityCategory =
  | 'food'
  | 'coffee'
  | 'desserts'
  | 'sports'
  | 'games'
  | 'nature'
  | 'romantic'
  | 'culture'
  | 'shopping'
  | 'studying';

export type SocialGroup =
  | 'alone'
  | 'couple'
  | 'friends'
  | 'family'
  | 'student_group';

export type TravelMode = 'walk' | 'transit' | 'car';

export type SettingType = 'indoor' | 'outdoor' | 'both';

export interface DayHours {
  open: string; // HH:MM 24h format
  close: string; // HH:MM 24h format (can be "24:00" or next-day like "01:00")
}

export interface OpeningHours {
  is24Hours?: boolean;
  verified: boolean;
  /** Keys 0 (Sunday) through 6 (Saturday); null means typically closed */
  schedule?: Record<string, DayHours | null>;
  note: LocalizedText;
}

export interface StudentDiscount {
  verified: boolean;
  text: LocalizedText;
}

export interface ReservationInfo {
  required: 'none' | 'recommended' | 'required';
  note: LocalizedText;
}

export interface Activity {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  category: ActivityCategory;
  neighborhood: LocalizedText;
  address: LocalizedText;
  lat: number;
  lng: number;
  estimatedPrice: number; // ILS per person (0 = free)
  priceVerifiedNote: LocalizedText;
  durationMinutes: number;
  suitableFor: SocialGroup[];
  openingHours: OpeningHours;
  setting: SettingType;
  image: string;
  googleMapsUrl: string;
  reservation: ReservationInfo;
  studentDiscount: StudentDiscount | null;
  tags: string[];
}

export interface JerusalemLocation {
  id: string;
  type: 'campus' | 'neighborhood';
  name: LocalizedText;
  area: LocalizedText;
  lat: number;
  lng: number;
}

export interface UserLocation {
  id: string;
  label: LocalizedText;
  lat: number;
  lng: number;
  source: 'gps' | 'manual';
}

export interface QuestionnaireAnswers {
  location: UserLocation | null;
  budget: number | null; // null = unlimited, 0 = free
  availableMinutes: number;
  socialGroup: SocialGroup;
}

export type OpenStatus = 'open_24_7' | 'likely_open' | 'likely_closed' | 'unverified';

export interface TravelEstimate {
  distanceKm: number;
  travelMinutesOneWay: number;
  source: 'osrm' | 'estimated';
  mode: TravelMode;
}

export interface RecommendedActivity {
  activity: Activity;
  travel: TravelEstimate;
  roundTripTravelMinutes: number;
  safetyBufferMinutes: number;
  totalRequiredMinutes: number;
  remainingFreeMinutes: number;
  openStatus: OpenStatus;
  score: number;
  matchReasons: string[];
  weatherBoost: 'ideal' | 'neutral' | 'caution';
}

export interface WeatherState {
  status: 'loading' | 'live' | 'unavailable';
  temperatureC?: number;
  weatherCode?: number;
  windSpeedKmh?: number;
  isRainy?: boolean;
  isExtremeTemp?: boolean;
  condition?: 'pleasant' | 'rainy' | 'cold' | 'hot';
  manualPreference: 'auto' | 'indoor' | 'outdoor';
  fetchedAt?: string;
}

export interface ItineraryStop {
  item: RecommendedActivity;
  legFromPreviousMinutes: number;
  legDistanceKm: number;
  legSource: 'osrm' | 'estimated';
  startOffsetMinutes: number;
  endOffsetMinutes: number;
}

export interface GeneratedItinerary {
  stops: ItineraryStop[];
  returnLegMinutes: number;
  safetyBufferMinutes: number;
  totalMinutes: number;
  remainingMinutes: number;
  totalEstimatedCost: number;
  title: LocalizedText;
}
