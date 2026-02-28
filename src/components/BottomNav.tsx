import styles from "./BottomNav.module.css";
import { CloudSun, MapPinned, Siren } from "lucide-react";

export type TabKey = "map" | "weather" | "sos";

export function BottomNav({
  value,
  onChange
}: {
  value: TabKey;
  onChange: (v: TabKey) => void;
}) {
  return (
    <nav className={styles.nav} aria-label="Bottom navigation">
      <button
        type="button"
        className={value === "map" ? styles.active : styles.inactive}
        onClick={() => onChange("map")}
        aria-current={value === "map" ? "page" : undefined}
      >
        <span className={styles.icon} aria-hidden>
          <MapPinned size={24} />
        </span>
        <span className={styles.label}>Map</span>
      </button>
      <button
        type="button"
        className={value === "weather" ? styles.active : styles.inactive}
        onClick={() => onChange("weather")}
        aria-current={value === "weather" ? "page" : undefined}
      >
        <span className={styles.icon} aria-hidden>
          <CloudSun size={24} />
        </span>
        <span className={styles.label}>Weather</span>
      </button>
      <button
        type="button"
        className={value === "sos" ? styles.active : styles.inactive}
        onClick={() => onChange("sos")}
        aria-current={value === "sos" ? "page" : undefined}
      >
        <span className={styles.icon} aria-hidden>
          <Siren size={24} />
        </span>
        <span className={styles.label}>SOS</span>
      </button>
    </nav>
  );
}

