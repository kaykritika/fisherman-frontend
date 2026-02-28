import styles from "./WeatherBanner.module.css";

export type WeatherStatus = "safe" | "warning" | "danger" | "unknown";

function formatWave(waveHeightM: number | null) {
  if (waveHeightM == null || Number.isNaN(waveHeightM)) return "—";
  return `${waveHeightM.toFixed(1)}m`;
}

function formatWind(windKmh: number | null) {
  if (windKmh == null || Number.isNaN(windKmh)) return "—";
  return `${Math.round(windKmh)} km/h`;
}

function statusLabel(status: WeatherStatus) {
  switch (status) {
    case "safe":
      return "SAFE";
    case "warning":
      return "WARNING";
    case "danger":
      return "DANGER";
    case "unknown":
      return "—";
  }
}

export function WeatherBanner({
  waveHeightM,
  windKmh,
  status
}: {
  waveHeightM: number | null;
  windKmh: number | null;
  status: WeatherStatus;
}) {
  return (
    <section className={styles.banner} aria-label="Weather">
      <div className={styles.row}>
        <div className={styles.item} aria-label="Wave height">
          <div className={styles.value}>{formatWave(waveHeightM)}</div>
          <div className={styles.key}>Waves</div>
        </div>
        <div className={styles.item} aria-label="Wind speed">
          <div className={styles.value}>{formatWind(windKmh)}</div>
          <div className={styles.key}>Wind</div>
        </div>
        <div className={styles.item} aria-label="Safety status">
          <div className={`${styles.badge} ${styles[`badge_${status}`]}`}>{statusLabel(status)}</div>
          <div className={styles.key}>Status</div>
        </div>
      </div>
    </section>
  );
}

