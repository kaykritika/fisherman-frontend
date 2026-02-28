import { useEffect, useState } from "react";

export type LatLng = { lat: number; lng: number };

export function useUserLocation() {
  const [pos, setPos] = useState<LatLng | null>(null);

  useEffect(() => {
    if (!("geolocation" in navigator)) return;

    navigator.geolocation.getCurrentPosition(
      (p) => setPos({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => setPos(null),
      { enableHighAccuracy: false, timeout: 6000, maximumAge: 5 * 60 * 1000 }
    );
  }, []);

  return pos;
}

