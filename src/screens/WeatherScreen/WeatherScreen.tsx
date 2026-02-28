import { useMemo } from "react";
import styles from "./WeatherScreen.module.css";
import { useUserLocation } from "../../hooks/useUserLocation";
import { chooseNearestCoastalRegion } from "../MapScreen/utils/regions";
import { useWeather } from "../MapScreen/utils/useWeather";
import { findNearestHarbor } from "../../data/harbors";

function fmtNum(value: number | null, unit: string, digits = 0) {
  if (value == null || Number.isNaN(value)) return "—";
  const v = digits === 0 ? Math.round(value) : Number(value.toFixed(digits));
  return `${v} ${unit}`.trim();
}

function fmtTemp(value: number | null) {
  if (value == null || Number.isNaN(value)) return "—";
  return `${value.toFixed(1)} °C`;
}

function fmtDistKm(value: number | null) {
  if (value == null || Number.isNaN(value)) return "—";
  if (value < 10) return `${value.toFixed(1)} km`;
  return `${Math.round(value)} km`;
}

function statusHeadline(status: ReturnType<typeof useWeather>["status"]) {
  if (status === "safe") return "Safe to Sail";
  if (status === "unknown") return "Check Conditions";
  return "Return to Port";
}

function statusTone(status: ReturnType<typeof useWeather>["status"]) {
  return status === "safe" ? "good" : "bad";
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 22s7-4.6 7-12a7 7 0 1 0-14 0c0 7.4 7 12 7 12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function WeatherScreen() {
  const geo = useUserLocation();
  const nearestCoast = useMemo(() => chooseNearestCoastalRegion(geo), [geo]);
  const center = nearestCoast?.center ?? { lat: 13.0827, lng: 80.2707 };

  const weather = useWeather(center);
  const nearestHarbor = useMemo(() => findNearestHarbor(geo ?? center), [geo, center.lat, center.lng]);

  return (
    <div className={styles.root} role="main">
      <section
        className={`${styles.statusBanner} ${styles[`statusBanner_${statusTone(weather.status)}`]}`}
        aria-label="Sailing status"
      >
        <div className={styles.statusTitle}>{statusHeadline(weather.status)}</div>
        <div className={styles.statusSub}>
          Wind {fmtNum(weather.windKmh, "km/h")} • Waves {fmtNum(weather.waveHeightM, "m", 1)} • Visibility{" "}
          {fmtNum(weather.visibilityKm, "km", 1)}
        </div>
      </section>

      <section className={styles.grid} aria-label="Weather details">
        <div className={styles.card}>
          <div className={styles.cardKey}>Wind Speed</div>
          <div className={styles.cardVal}>{fmtNum(weather.windKmh, "km/h")}</div>
        </div>
        <div className={styles.card}>
          <div className={styles.cardKey}>Wave Height</div>
          <div className={styles.cardVal}>{fmtNum(weather.waveHeightM, "m", 1)}</div>
        </div>
        <div className={styles.card}>
          <div className={styles.cardKey}>Visibility</div>
          <div className={styles.cardVal}>{fmtNum(weather.visibilityKm, "km", 1)}</div>
        </div>
        <div className={styles.card}>
          <div className={styles.cardKey}>Sea Surface Temp</div>
          <div className={styles.cardVal}>{fmtTemp(weather.seaSurfaceTempC)}</div>
        </div>
      </section>

      <section className={styles.harborCard} aria-label="Nearest safe harbor">
        <div className={styles.harborRow}>
          <div className={styles.harborIcon} aria-hidden>
            <PinIcon />
          </div>
          <div className={styles.harborMain}>
            <div className={styles.harborKey}>Nearest Safe Harbor</div>
            <div className={styles.harborName}>{nearestHarbor?.harbor.name ?? "—"}</div>
          </div>
          <div className={styles.harborDist}>{fmtDistKm(nearestHarbor?.distKm ?? null)}</div>
        </div>
        <div className={styles.harborMeta}>
          {nearestCoast?.name ? `Based on: ${nearestCoast.name}` : "Based on nearest coast"}{" "}
          {geo ? "• GPS" : "• No GPS"}
        </div>
      </section>
    </div>
  );
}

