'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { useTranslations } from 'next-intl';
import type { Store, StoreKind } from '@/lib/overpass/query';
import { StoreList } from './StoreList';

const MapView = dynamic(() => import('./MapView').then((m) => m.MapView), {
  ssr: false,
  loading: () => (
    <div className="flex h-[420px] items-center justify-center rounded-md border border-stone-200 bg-stone-50 text-sm text-stone-500">
      …
    </div>
  ),
});

type Origin = { lat: number; lon: number };

type Status =
  | { kind: 'idle' }
  | { kind: 'locating' }
  | { kind: 'denied' }
  | { kind: 'loading'; origin: Origin }
  | { kind: 'error'; origin?: Origin }
  | { kind: 'ready'; origin: Origin; stores: Store[] };

const ALL_KINDS: StoreKind[] = ['pharmacy', 'chemist', 'health_food'];

export function NearbyStoresMap() {
  const t = useTranslations('Stores');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [radius, setRadius] = useState(3000);
  const [enabled, setEnabled] = useState<Set<StoreKind>>(new Set(ALL_KINDS));

  const fetchStores = useCallback(
    async (origin: Origin, r: number) => {
      setStatus({ kind: 'loading', origin });
      try {
        const res = await fetch(
          `/api/stores?lat=${origin.lat}&lon=${origin.lon}&radius=${r}`
        );
        if (!res.ok) throw new Error('http');
        const data = (await res.json()) as { stores: Store[] };
        setStatus({ kind: 'ready', origin, stores: data.stores });
      } catch {
        setStatus({ kind: 'error', origin });
      }
    },
    []
  );

  const requestLocation = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setStatus({ kind: 'denied' });
      return;
    }
    setStatus({ kind: 'locating' });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const origin: Origin = {
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        };
        fetchStores(origin, radius);
      },
      () => setStatus({ kind: 'denied' }),
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 60_000 }
    );
  }, [fetchStores, radius]);

  useEffect(() => {
    if (status.kind === 'ready') {
      fetchStores(status.origin, radius);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [radius]);

  const toggleKind = (k: StoreKind) => {
    setEnabled((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
  };

  const visible = useMemo(() => {
    if (status.kind !== 'ready') return [];
    return status.stores.filter((s) => enabled.has(s.kind));
  }, [status, enabled]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-md border border-stone-200 bg-white p-3 text-sm">
        <button
          type="button"
          onClick={requestLocation}
          className="btn-primary"
          disabled={status.kind === 'locating' || status.kind === 'loading'}
        >
          {status.kind === 'locating' || status.kind === 'loading'
            ? t('loading')
            : t('askLocation')}
        </button>

        <label className="flex items-center gap-2 text-stone-700">
          {t('radiusLabel')}
          <select
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="rounded border border-stone-300 bg-white px-2 py-1"
          >
            <option value={1000}>1 km</option>
            <option value={3000}>3 km</option>
            <option value={5000}>5 km</option>
            <option value={10000}>10 km</option>
          </select>
        </label>

        <div className="flex flex-wrap items-center gap-2">
          {ALL_KINDS.map((k) => (
            <label
              key={k}
              className="flex items-center gap-1 rounded border border-stone-200 px-2 py-1"
            >
              <input
                type="checkbox"
                checked={enabled.has(k)}
                onChange={() => toggleKind(k)}
              />
              <span>
                {k === 'pharmacy'
                  ? t('filterPharmacy')
                  : k === 'chemist'
                    ? t('filterDrugstore')
                    : t('filterHealthFood')}
              </span>
            </label>
          ))}
        </div>
      </div>

      {status.kind === 'idle' && (
        <p className="rounded-md border border-stone-200 bg-stone-50 p-4 text-sm text-stone-600">
          {t('askLocation')}
        </p>
      )}
      {status.kind === 'denied' && (
        <p className="rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          {t('denied')}
        </p>
      )}
      {status.kind === 'error' && (
        <p className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          {t('error')}
        </p>
      )}

      {(status.kind === 'ready' || status.kind === 'loading') && (
        <div className="grid gap-4 lg:grid-cols-[2fr_3fr]">
          <StoreList
            stores={visible}
            origin={status.kind === 'ready' ? status.origin : undefined}
          />
          <MapView
            origin={status.kind === 'ready' ? status.origin : undefined}
            stores={visible}
          />
        </div>
      )}

      <p className="text-xs text-stone-500">{t('focusHint')}</p>
    </div>
  );
}
