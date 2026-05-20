export function roundCoord(value: number, decimals = 2): number {
  const m = 10 ** decimals;
  return Math.round(value * m) / m;
}

export function cacheKey(lat: number, lon: number, radius: number): string {
  return `stores:${roundCoord(lat)}:${roundCoord(lon)}:${radius}`;
}
