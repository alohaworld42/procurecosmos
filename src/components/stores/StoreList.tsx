'use client';

import { useTranslations } from 'next-intl';
import type { Store } from '@/lib/overpass/query';

function formatDistance(meters: number, t: (k: string) => string): string {
  if (meters < 1000) return `${meters} ${t('meters')}`;
  return `${(meters / 1000).toFixed(1)} ${t('kilometers')}`;
}

export function StoreList({
  stores,
  origin,
}: {
  stores: Store[];
  origin?: { lat: number; lon: number };
}) {
  const t = useTranslations('Stores');
  const tAv = useTranslations('Availability');

  if (stores.length === 0) {
    return (
      <p className="rounded-md border border-stone-200 bg-stone-50 p-4 text-sm text-stone-600">
        {t('noResults')}
      </p>
    );
  }

  return (
    <ul className="max-h-[480px] divide-y divide-stone-200 overflow-y-auto rounded-md border border-stone-200 bg-white">
      {stores.map((s) => {
        const kindLabel =
          s.kind === 'pharmacy'
            ? tAv('pharmacy')
            : s.kind === 'chemist'
              ? tAv('drugstore')
              : tAv('healthFood');
        const directionsHref = origin
          ? `https://www.openstreetmap.org/directions?from=${origin.lat}%2C${origin.lon}&to=${s.lat}%2C${s.lon}`
          : `https://www.openstreetmap.org/?mlat=${s.lat}&mlon=${s.lon}`;
        return (
          <li key={s.id} className="flex items-start justify-between gap-3 p-3 text-sm">
            <div className="min-w-0">
              <p className="truncate font-medium text-stone-900">{s.name}</p>
              <p className="text-xs uppercase tracking-wide text-stone-500">
                {kindLabel} · {formatDistance(s.distanceMeters, t)}
              </p>
              {s.address && (
                <p className="text-stone-600">{s.address}</p>
              )}
              {s.openingHours && (
                <p className="text-xs text-stone-500">{s.openingHours}</p>
              )}
            </div>
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary shrink-0 !px-3 !py-1 text-xs"
            >
              {t('openInOsm')} ↗
            </a>
          </li>
        );
      })}
    </ul>
  );
}
