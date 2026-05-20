export function buildOverpassQL(
  lat: number,
  lon: number,
  radiusMeters: number
): string {
  return `[out:json][timeout:25];
(
  nwr[amenity=pharmacy](around:${radiusMeters},${lat},${lon});
  nwr[shop=chemist](around:${radiusMeters},${lat},${lon});
  nwr[shop=health_food](around:${radiusMeters},${lat},${lon});
);
out center tags;`;
}

export type StoreKind = 'pharmacy' | 'chemist' | 'health_food';

export type Store = {
  id: string;
  kind: StoreKind;
  name: string;
  lat: number;
  lon: number;
  address?: string;
  openingHours?: string;
  website?: string;
  phone?: string;
  distanceMeters: number;
};

type OverpassElement = {
  type: 'node' | 'way' | 'relation';
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
};

export function classifyKind(tags: Record<string, string>): StoreKind | null {
  if (tags.amenity === 'pharmacy') return 'pharmacy';
  if (tags.shop === 'chemist') return 'chemist';
  if (tags.shop === 'health_food') return 'health_food';
  return null;
}

function formatAddress(tags: Record<string, string>): string | undefined {
  const street = tags['addr:street'];
  const housenumber = tags['addr:housenumber'];
  const postcode = tags['addr:postcode'];
  const city = tags['addr:city'];
  const parts: string[] = [];
  if (street) parts.push(housenumber ? `${street} ${housenumber}` : street);
  if (postcode || city)
    parts.push([postcode, city].filter(Boolean).join(' '));
  return parts.length ? parts.join(', ') : undefined;
}

export function normalizeElements(
  elements: OverpassElement[],
  origin: { lat: number; lon: number },
  haversine: (a: { lat: number; lon: number }, b: { lat: number; lon: number }) => number
): Store[] {
  const stores: Store[] = [];
  for (const el of elements) {
    const tags = el.tags ?? {};
    const kind = classifyKind(tags);
    if (!kind) continue;
    const lat = el.lat ?? el.center?.lat;
    const lon = el.lon ?? el.center?.lon;
    if (lat == null || lon == null) continue;
    const name = tags.name || tags['brand'] || tags['operator'] || 'Unbenannt';
    stores.push({
      id: `${el.type[0]}${el.id}`,
      kind,
      name,
      lat,
      lon,
      address: formatAddress(tags),
      openingHours: tags.opening_hours,
      website: tags.website || tags['contact:website'],
      phone: tags.phone || tags['contact:phone'],
      distanceMeters: Math.round(haversine(origin, { lat, lon })),
    });
  }
  return stores.sort((a, b) => a.distanceMeters - b.distanceMeters);
}
