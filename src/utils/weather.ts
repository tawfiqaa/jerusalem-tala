import type { WeatherState } from '../types';

const JERUSALEM_LAT = 31.7683;
const JERUSALEM_LNG = 35.2137;

/**
 * Fetches real live weather for Jerusalem from Open-Meteo (free, no API key).
 * Never fakes weather: if unreachable, returns status: 'unavailable' so the UI
 * honestly asks the user for a manual indoor/outdoor preference.
 */
export async function fetchJerusalemWeather(): Promise<Omit<WeatherState, 'manualPreference'>> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${JERUSALEM_LAT}&longitude=${JERUSALEM_LNG}&current=temperature_2m,weather_code,wind_speed_10m&timezone=Asia%2FJerusalem`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);

  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) return { status: 'unavailable' };
    const data = await res.json();
    const current = data?.current;
    if (!current || typeof current.temperature_2m !== 'number') {
      return { status: 'unavailable' };
    }

    const temp = Math.round(current.temperature_2m);
    const code = Number(current.weather_code ?? 0);
    const wind = Math.round(Number(current.wind_speed_10m ?? 0));

    // WMO rain/drizzle/snow/thunder codes
    const isRainy = code >= 51;
    const isCold = temp <= 11;
    const isHot = temp >= 31;

    let condition: 'pleasant' | 'rainy' | 'cold' | 'hot' = 'pleasant';
    if (isRainy) condition = 'rainy';
    else if (isHot) condition = 'hot';
    else if (isCold) condition = 'cold';

    return {
      status: 'live',
      temperatureC: temp,
      weatherCode: code,
      windSpeedKmh: wind,
      isRainy,
      isExtremeTemp: isCold || isHot,
      condition,
      fetchedAt: current.time,
    };
  } catch {
    clearTimeout(timeout);
    return { status: 'unavailable' };
  }
}
