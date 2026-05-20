'use client';

import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Store, StoreKind } from '@/lib/overpass/query';

const colors: Record<StoreKind, string> = {
  pharmacy: '#0f766e',
  chemist: '#b45309',
  health_food: '#15803d',
};

function svgPin(color: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 36" width="24" height="36"><path fill="${color}" stroke="white" stroke-width="2" d="M12 0C5.4 0 0 5.4 0 12c0 9 12 24 12 24s12-15 12-24C24 5.4 18.6 0 12 0z"/><circle cx="12" cy="12" r="4" fill="white"/></svg>`
  )}`;
}

function makeIcon(kind: StoreKind): L.Icon {
  return L.icon({
    iconUrl: svgPin(colors[kind]),
    iconSize: [24, 36],
    iconAnchor: [12, 36],
    popupAnchor: [0, -32],
  });
}

function userIcon(): L.DivIcon {
  return L.divIcon({
    className: '',
    html: '<div style="width:14px;height:14px;border-radius:9999px;background:#0f766e;border:3px solid white;box-shadow:0 0 0 2px #0f766e"></div>',
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });
}

function Recenter({ origin }: { origin?: { lat: number; lon: number } }) {
  const map = useMap();
  useEffect(() => {
    if (origin) map.setView([origin.lat, origin.lon], map.getZoom());
  }, [origin, map]);
  return null;
}

export function MapView({
  origin,
  stores,
}: {
  origin?: { lat: number; lon: number };
  stores: Store[];
}) {
  const initial = useRef(origin ?? { lat: 51.1657, lon: 10.4515 });

  return (
    <div className="h-[480px] overflow-hidden rounded-md border border-stone-200">
      <MapContainer
        center={[initial.current.lat, initial.current.lon]}
        zoom={origin ? 14 : 6}
        scrollWheelZoom
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Recenter origin={origin} />
        {origin && (
          <Marker
            position={[origin.lat, origin.lon]}
            icon={userIcon()}
            zIndexOffset={1000}
          />
        )}
        {stores.map((s) => (
          <Marker key={s.id} position={[s.lat, s.lon]} icon={makeIcon(s.kind)}>
            <Popup>
              <div className="space-y-1 text-sm">
                <div className="font-semibold">{s.name}</div>
                {s.address && <div>{s.address}</div>}
                {s.openingHours && (
                  <div className="text-xs text-stone-500">
                    {s.openingHours}
                  </div>
                )}
                <div className="text-xs text-stone-500">
                  {Math.round(s.distanceMeters)} m
                </div>
                <a
                  className="text-cosmos-700 underline"
                  href={`https://www.openstreetmap.org/${s.id.startsWith('n') ? 'node' : s.id.startsWith('w') ? 'way' : 'relation'}/${s.id.slice(1)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  OSM ↗
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
