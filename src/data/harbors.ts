import type { LatLng } from "../hooks/useUserLocation";
import { haversineKm } from "../screens/MapScreen/utils/regions";

export type Harbor = {
  id: string;
  name: string;
  pos: LatLng;
};

// Minimal starter list. Expand/replace with your official ports/harbors dataset.
export const HARBORS: Harbor[] = [
  { id: "kandla", name: "Kandla (Deendayal) Port", pos: { lat: 23.033, lng: 70.219 } },
  { id: "mumbai", name: "Mumbai Port", pos: { lat: 18.95, lng: 72.84 } },
  { id: "mormugao", name: "Mormugao Port (Goa)", pos: { lat: 15.42, lng: 73.80 } },
  { id: "newmangalore", name: "New Mangalore Port", pos: { lat: 12.92, lng: 74.80 } },
  { id: "kochi", name: "Cochin (Kochi) Port", pos: { lat: 9.97, lng: 76.25 } },
  { id: "tuticorin", name: "V.O. Chidambaranar (Tuticorin) Port", pos: { lat: 8.76, lng: 78.20 } },
  { id: "chennai", name: "Chennai Port", pos: { lat: 13.10, lng: 80.29 } },
  { id: "visakhapatnam", name: "Visakhapatnam Port", pos: { lat: 17.69, lng: 83.29 } },
  { id: "paradip", name: "Paradip Port", pos: { lat: 20.26, lng: 86.67 } },
  { id: "kolkata", name: "Kolkata Port", pos: { lat: 22.55, lng: 88.30 } },
  { id: "portblair", name: "Port Blair", pos: { lat: 11.67, lng: 92.74 } }
];

export function findNearestHarbor(from: LatLng): { harbor: Harbor; distKm: number } | null {
  let best: { harbor: Harbor; distKm: number } | null = null;
  for (const h of HARBORS) {
    const d = haversineKm(from, h.pos);
    if (!best || d < best.distKm) best = { harbor: h, distKm: d };
  }
  return best;
}

