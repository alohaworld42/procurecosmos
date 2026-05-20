import { NextRequest, NextResponse } from 'next/server';
import { unstable_cache } from 'next/cache';
import { buildOverpassQL, normalizeElements } from '@/lib/overpass/query';
import { roundCoord } from '@/lib/overpass/cache';
import { haversineMeters } from '@/lib/geo/haversine';

export const runtime = 'nodejs';

const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';
const USER_AGENT = 'ProcureCosmos/0.1 (+https://github.com/alohaworld42/procurecosmos)';

async function fetchStoresUncached(lat: number, lon: number, radius: number) {
  const query = buildOverpassQL(lat, lon, radius);
  const res = await fetch(OVERPASS_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': USER_AGENT,
    },
    body: `data=${encodeURIComponent(query)}`,
  });
  if (!res.ok) {
    throw new Error(`Overpass ${res.status}`);
  }
  const json = (await res.json()) as { elements?: unknown };
  const elements = Array.isArray(json.elements) ? json.elements : [];
  return normalizeElements(
    elements as Parameters<typeof normalizeElements>[0],
    { lat, lon },
    haversineMeters
  );
}

function clampRadius(value: number): number {
  if (Number.isNaN(value)) return 3000;
  return Math.min(10000, Math.max(500, Math.round(value)));
}

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const lat = Number(sp.get('lat'));
  const lon = Number(sp.get('lon'));
  const radius = clampRadius(Number(sp.get('radius') ?? '3000'));

  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    return NextResponse.json(
      { error: 'lat and lon required' },
      { status: 400 }
    );
  }

  const keyLat = roundCoord(lat);
  const keyLon = roundCoord(lon);

  const cached = unstable_cache(
    async () => fetchStoresUncached(keyLat, keyLon, radius),
    ['stores', String(keyLat), String(keyLon), String(radius)],
    { revalidate: 60 * 60 * 24, tags: ['stores'] }
  );

  try {
    const stores = await cached();
    return NextResponse.json(
      { stores, origin: { lat, lon }, radius },
      {
        headers: {
          'Cache-Control': 'public, max-age=3600, s-maxage=86400',
        },
      }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'unknown error';
    return NextResponse.json(
      { error: 'overpass_unavailable', detail: message, retryAfterSec: 60 },
      { status: 503 }
    );
  }
}
