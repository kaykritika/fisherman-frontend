import { useEffect, useMemo, useState } from "react";
import type { LatLng } from "./regions";
import type { WeatherStatus } from "../WeatherBanner";

type WeatherState = {
  waveHeightM: number | null;
  windKmh: number | null;
  visibilityKm: number | null;
  seaSurfaceTempC: number | null;
  status: WeatherStatus;
};

function computeStatus(waveHeightM: number | null, windKmh: number | null, visibilityKm: number | null): WeatherStatus {
  if (waveHeightM == null || windKmh == null) return "unknown";
  if (visibilityKm != null && visibilityKm < 1) return "danger";
  if (waveHeightM >= 2.5 || windKmh >= 30) return "danger";
  if (visibilityKm != null && visibilityKm < 3) return "warning";
  if (waveHeightM >= 1.5 || windKmh >= 20) return "warning";
  return "safe";
}

// Uses Open-Meteo Marine + Weather endpoints (no API key).
// If network fails, banner still renders with "—".
export function useWeather(center?: LatLng): WeatherState {
  const [waveHeightM, setWaveHeightM] = useState<number | null>(null);
  const [windKmh, setWindKmh] = useState<number | null>(null);
  const [visibilityKm, setVisibilityKm] = useState<number | null>(null);
  const [seaSurfaceTempC, setSeaSurfaceTempC] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    const lat = center?.lat;
    const lng = center?.lng;
    if (lat == null || lng == null) return;
    const latStr = String(lat);
    const lngStr = String(lng);

    const ac = new AbortController();
    const t = setTimeout(() => ac.abort(), 6000);

    async function run() {
      try {
        const marineUrl =
          `https://marine-api.open-meteo.com/v1/marine?latitude=${encodeURIComponent(latStr)}` +
          `&longitude=${encodeURIComponent(lngStr)}` +
          `&hourly=wave_height,sea_surface_temperature&timezone=auto&forecast_days=1`;
        const weatherUrl =
          `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(latStr)}` +
          `&longitude=${encodeURIComponent(lngStr)}` +
          `&current=wind_speed_10m,visibility&timezone=auto`;

        const [marineRes, weatherRes] = await Promise.all([
          fetch(marineUrl, { signal: ac.signal }),
          fetch(weatherUrl, { signal: ac.signal })
        ]);

        if (!marineRes.ok || !weatherRes.ok) return;

        const marine = (await marineRes.json()) as {
          hourly?: { time?: string[]; wave_height?: number[]; sea_surface_temperature?: number[] };
        };
        const weather = (await weatherRes.json()) as {
          current?: { wind_speed_10m?: number; visibility?: number };
        };

        const wave = marine.hourly?.wave_height?.[0];
        const sst = marine.hourly?.sea_surface_temperature?.[0];
        const windMsOrKmh = weather.current?.wind_speed_10m;
        const visibilityM = weather.current?.visibility;

        if (cancelled) return;

        setWaveHeightM(typeof wave === "number" ? wave : null);
        setSeaSurfaceTempC(typeof sst === "number" ? sst : null);
        setWindKmh(typeof windMsOrKmh === "number" ? windMsOrKmh : null);
        setVisibilityKm(typeof visibilityM === "number" ? visibilityM / 1000 : null);
      } catch {
        // Ignore (offline / blocked / timeout)
      } finally {
        clearTimeout(t);
      }
    }

    run();
    return () => {
      cancelled = true;
      clearTimeout(t);
      ac.abort();
    };
  }, [center?.lat, center?.lng]);

  const status = useMemo(
    () => computeStatus(waveHeightM, windKmh, visibilityKm),
    [waveHeightM, windKmh, visibilityKm]
  );

  return { waveHeightM, windKmh, visibilityKm, seaSurfaceTempC, status };
}

