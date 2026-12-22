import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { Language, RecommendedActivity, TravelMode, UserLocation } from '../types';
import { formatDuration, translations } from '../i18n/translations';
import { buildGoogleMapsDirectionsUrl } from '../utils/routing';
import { resolveActivityImage } from '../utils/images';

interface ActivityMapProps {
  items: RecommendedActivity[];
  origin: UserLocation | null;
  lang: Language;
  travelMode: TravelMode;
  onSelectActivity: (item: RecommendedActivity) => void;
}

export const ActivityMap: React.FC<ActivityMapProps> = ({
  items,
  origin,
  lang,
  travelMode,
  onSelectActivity,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const t = translations[lang];

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [origin?.lat ?? 31.7767, origin?.lng ?? 35.2137],
      zoom: 13,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  // Update markers whenever items, origin, or language changes
  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();
    const boundsPoints: L.LatLngExpression[] = [];

    if (origin) {
      const originIcon = L.divIcon({
        className: 'jeru-origin-pin',
        html: `<div style="width:20px;height:20px;border-radius:9999px;background:#4A5D3F;border:3px solid #ffffff;box-shadow:0 0 0 5px rgba(74,93,63,0.28);"></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      });

      L.marker([origin.lat, origin.lng], { icon: originIcon })
        .bindPopup(
          `<div style="font-family:Heebo,sans-serif;text-align:${
            lang === 'en' ? 'left' : 'right'
          };min-width:140px;">
            <strong style="color:#4A5D3F;">${t.mapYourLocation}</strong>
            <div style="font-size:12px;margin-top:2px;">${origin.label[lang]}</div>
          </div>`
        )
        .addTo(group);

      boundsPoints.push([origin.lat, origin.lng]);
    }

    items.forEach((item, index) => {
      const { activity, totalRequiredMinutes } = item;
      const isTopPick = index < 3;
      const pinColor = isTopPick ? '#C86440' : '#5A6F4C';

      const markerIcon = L.divIcon({
        className: 'jeru-activity-pin',
        html: `<div style="display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:9999px;background:${pinColor};color:#fff;font-weight:800;font-size:12px;border:2.5px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,0.28);">${
          index + 1
        }</div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      const navUrl = buildGoogleMapsDirectionsUrl(
        origin?.lat,
        origin?.lng,
        activity.lat,
        activity.lng,
        travelMode
      );

      const popupEl = document.createElement('div');
      popupEl.style.fontFamily = 'Heebo, sans-serif';
      popupEl.style.minWidth = '210px';
      popupEl.style.direction = lang === 'en' ? 'ltr' : 'rtl';
      popupEl.innerHTML = `
        <img src="${resolveActivityImage(activity.image)}" alt="" style="width:100%;height:92px;object-fit:cover;border-radius:10px;margin-bottom:8px;" />
        <div style="font-weight:800;font-size:14px;line-height:1.3;">${activity.name[lang]}</div>
        <div style="font-size:12px;opacity:0.8;margin-top:3px;">
          ${activity.estimatedPrice === 0 ? t.free : `~₪${activity.estimatedPrice}`} • ${formatDuration(totalRequiredMinutes, lang)}
        </div>
        <div style="display:flex;gap:6px;margin-top:9px;">
          <button type="button" data-action="details" style="flex:1;padding:6px 10px;border-radius:8px;border:none;background:#C86440;color:#fff;font-weight:700;font-size:12px;cursor:pointer;">
            ${t.mapOpenDetails}
          </button>
          <a href="${navUrl}" target="_blank" rel="noopener noreferrer" style="flex:1;padding:6px 10px;border-radius:8px;background:#4A5D3F;color:#fff;font-weight:700;font-size:12px;text-align:center;text-decoration:none;">
            ${t.btnNavigate}
          </a>
        </div>
      `;

      const detailsBtn = popupEl.querySelector('[data-action="details"]');
      if (detailsBtn) {
        detailsBtn.addEventListener('click', () => onSelectActivity(item));
      }

      L.marker([activity.lat, activity.lng], { icon: markerIcon })
        .bindPopup(popupEl)
        .addTo(group);

      boundsPoints.push([activity.lat, activity.lng]);
    });

    if (boundsPoints.length > 1) {
      map.fitBounds(L.latLngBounds(boundsPoints), { padding: [45, 45], maxZoom: 15 });
    } else if (boundsPoints.length === 1) {
      map.setView(boundsPoints[0], 14);
    }

    // Ensure tiles render cleanly after visibility changes
    setTimeout(() => map.invalidateSize(), 150);
  }, [items, origin, lang, travelMode, onSelectActivity, t]);

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-sand-200 bg-white shadow-sm dark:border-basalt-700 dark:bg-basalt-900">
      <div
        id="jerusalem-leaflet-map"
        ref={containerRef}
        className="h-[520px] w-full sm:h-[600px]"
      />
    </div>
  );
};
