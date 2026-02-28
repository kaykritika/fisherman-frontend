export type LatLng = { lat: number; lng: number };

type CoastalRegion = {
  name: string;
  center: LatLng;
  zoom: number;
};

// Rough centroids for "nearest coastal region" behavior.
const COASTAL_REGIONS: CoastalRegion[] = [
  { name: "Gujarat", center: { lat: 22.9, lng: 69.4 }, zoom: 6 },
  { name: "Maharashtra / Goa", center: { lat: 18.3, lng: 72.8 }, zoom: 6 },
  { name: "Karnataka", center: { lat: 14.3, lng: 74.4 }, zoom: 6 },
  { name: "Kerala", center: { lat: 9.7, lng: 76.3 }, zoom: 7 },
  { name: "Tamil Nadu", center: { lat: 10.8, lng: 79.8 }, zoom: 6 },
  { name: "Andhra Pradesh", center: { lat: 16.6, lng: 82.2 }, zoom: 6 },
  { name: "Odisha", center: { lat: 19.8, lng: 86.4 }, zoom: 6 },
  { name: "West Bengal", center: { lat: 21.7, lng: 88.3 }, zoom: 7 },
  { name: "Lakshadweep", center: { lat: 10.6, lng: 72.6 }, zoom: 7 },
  { name: "Andaman & Nicobar", center: { lat: 11.7, lng: 92.7 }, zoom: 6 }
];

function toRad(x: number) {
  return (x * Math.PI) / 180;
}

export function haversineKm(a: LatLng, b: LatLng) {
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const s =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLng / 2) * Math.sin(dLng / 2) * Math.cos(lat1) * Math.cos(lat2);
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
}

export function chooseNearestCoastalRegion(pos: LatLng | null) {
  if (!pos) return null;
  let best: { region: CoastalRegion; distKm: number } | null = null;
  for (const r of COASTAL_REGIONS) {
    const d = haversineKm(pos, r.center);
    if (!best || d < best.distKm) best = { region: r, distKm: d };
  }
  return best?.region ?? null;
}

