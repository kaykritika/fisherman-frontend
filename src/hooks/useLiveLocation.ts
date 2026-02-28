import { useEffect, useMemo, useState } from "react";

export type LiveLocationState = {
  lat: number | null;
  lng: number | null;
  accuracyM: number | null;
  updatedAt: Date | null;
  available: boolean;
};

export function useLiveLocation(): LiveLocationState {
  const [state, setState] = useState<Omit<LiveLocationState, "available">>({
    lat: null,
    lng: null,
    accuracyM: null,
    updatedAt: null
  });

  useEffect(() => {
    if (!("geolocation" in navigator)) return;

    const id = navigator.geolocation.watchPosition(
      (p) => {
        setState({
          lat: p.coords.latitude,
          lng: p.coords.longitude,
          accuracyM: typeof p.coords.accuracy === "number" ? p.coords.accuracy : null,
          updatedAt: new Date()
        });
      },
      () => {
        setState({ lat: null, lng: null, accuracyM: null, updatedAt: null });
      },
      { enableHighAccuracy: true, maximumAge: 3000, timeout: 8000 }
    );

    return () => navigator.geolocation.clearWatch(id);
  }, []);

  return useMemo(
    () => ({ ...state, available: "geolocation" in navigator }),
    [state.accuracyM, state.lat, state.lng, state.updatedAt]
  );
}

