import type { Activity, TravelEstimate, TravelMode } from '../types';

const EARTH_RADIUS_KM = 6371;

export function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return EARTH_RADIUS_KM * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * Realistic Jerusalem fallback estimator accounting for hills, winding alleys,
 * and transit boarding waits. Always labeled as "estimated" in UI.
 */
export function estimateTravelFallback(
  originLat: number,
  originLng: number,
  destLat: number,
  destLng: number,
  mode: TravelMode
): TravelEstimate {
  const straightKm = haversineKm(originLat, originLng, destLat, destLng);
  // Jerusalem streets/hills wind ~1.28x straight line
  const routeKm = Number((straightKm * 1.28).toFixed(2));

  let minutes: number;
  if (mode === 'walk') {
    // ~4.2 km/h hilly walking speed
    minutes = Math.max(3, Math.round((routeKm / 4.2) * 60));
  } else if (mode === 'transit') {
    if (routeKm < 0.8) {
      // Short distance: faster to walk directly
      minutes = Math.max(4, Math.round((routeKm / 4.2) * 60));
    } else {
      // Light rail / bus average urban speed ~15 km/h + 7 min walk & wait
      minutes = Math.max(8, Math.round((routeKm / 15) * 60 + 7));
    }
  } else {
    // Car in Jerusalem traffic ~24 km/h + 4 min parking
    minutes = Math.max(5, Math.round((routeKm / 24) * 60 + 4));
  }

  return {
    distanceKm: Number(Math.max(0.1, routeKm).toFixed(1)),
    travelMinutesOneWay: minutes,
    source: 'estimated',
    mode,
  };
}

/**
 * Fetches real route distances and durations from OpenStreetMap's public OSRM Table API.
 * Falls back cleanly to Jerusalem Haversine estimates on timeout, offline, or non-car/walk transit mode.
 */
export async function fetchTravelMatrix(
  originLat: number,
  originLng: number,
  activities: Activity[],
  mode: TravelMode
): Promise<Record<string, TravelEstimate>> {
  // Always compute instant fallback map first
  const fallbackMap: Record<string, TravelEstimate> = {};
  for (const act of activities) {
    fallbackMap[act.id] = estimateTravelFallback(
      originLat,
      originLng,
      act.lat,
      act.lng,
      mode
    );
  }

  // OSRM public demo server supports driving/foot; for public transit,
  // we fetch OSRM driving distance as route geometry and apply realistic urban transit timing,
  // or keep cleanly labeled fallback if offline.
  const osrmProfile = mode === 'walk' ? 'foot' : 'driving';
  const coords = [
    `${originLng.toFixed(5)},${originLat.toFixed(5)}`,
    ...activities.map((a) => `${a.lng.toFixed(5)},${a.lat.toFixed(5)}`),
  ].join(';');

  const url = `https://router.project-osrm.org/table/v1/${osrmProfile}/${coords}?sources=0&annotations=duration,distance`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3800);

  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) return fallbackMap;
    const data = await res.json();
    if (
      data.code !== 'Ok' ||
      !Array.isArray(data.durations?.[0]) ||
      !Array.isArray(data.distances?.[0])
    ) {
      return fallbackMap;
    }

    const durations: (number | null)[] = data.durations[0];
    const distances: (number | null)[] = data.distances[0];
    const result: Record<string, TravelEstimate> = {};

    activities.forEach((act, idx) => {
      const durSec = durations[idx + 1];
      const distMeters = distances[idx + 1];

      if (typeof durSec === 'number' && typeof distMeters === 'number') {
        const km = Number(Math.max(0.1, distMeters / 1000).toFixed(1));
        if (mode === 'transit') {
          // OSRM has no GTFS transit feed; use real road distance + estimated urban transit time
          const transitMin =
            km < 0.8
              ? Math.max(4, Math.round((km / 4.2) * 60))
              : Math.max(8, Math.round((km / 14.5) * 60 + 7));
          result[act.id] = {
            distanceKm: km,
            travelMinutesOneWay: transitMin,
            source: 'estimated',
            mode,
          };
        } else if (mode === 'walk') {
          // OSRM public demo server often serves car speeds on /foot/.
          // Verify realistic walking pace (<= 6.2 km/h); otherwise compute hilly Jerusalem walk time from real OSRM route distance.
          const osrmMin = Math.max(2, Math.round(durSec / 60));
          const impliedKmh = durSec > 0 ? (distMeters / 1000) / (durSec / 3600) : 99;
          if (impliedKmh <= 6.2) {
            result[act.id] = {
              distanceKm: km,
              travelMinutesOneWay: osrmMin,
              source: 'osrm',
              mode,
            };
          } else {
            const walkMin = Math.max(3, Math.round((km / 4.3) * 60));
            result[act.id] = {
              distanceKm: km,
              travelMinutesOneWay: walkMin,
              source: 'estimated',
              mode,
            };
          }
        } else {
          // Real OSRM driving duration + brief parking allowance
          const mins = Math.max(4, Math.round(durSec / 60) + 3);
          result[act.id] = {
            distanceKm: km,
            travelMinutesOneWay: mins,
            source: 'osrm',
            mode,
          };
        }
      } else {
        result[act.id] = fallbackMap[act.id];
      }
    });

    return result;
  } catch {
    clearTimeout(timeout);
    return fallbackMap;
  }
}

export function buildGoogleMapsDirectionsUrl(
  originLat: number | undefined,
  originLng: number | undefined,
  destLat: number,
  destLng: number,
  mode: TravelMode
): string {
  const travelmode =
    mode === 'walk' ? 'walking' : mode === 'transit' ? 'transit' : 'driving';
  if (originLat !== undefined && originLng !== undefined) {
    return `https://www.google.com/maps/dir/?api=1&origin=${originLat},${originLng}&destination=${destLat},${destLng}&travelmode=${travelmode}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${destLat},${destLng}`;
}
