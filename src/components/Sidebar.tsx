import { CloudSun, MapPinned, Siren } from "lucide-react";
import { type TabKey } from "./BottomNav";
import styles from "./Sidebar.module.css";

export function Sidebar({
  value,
  onChange
}: {
  value: TabKey;
  onChange: (v: TabKey) => void;
}) {
  return (
    <aside className={styles.sidebar} aria-label="Sidebar">
      <div className={styles.brand} aria-label="App">
        <div className={styles.brandMark} aria-hidden />
        <div className={styles.brandText}>
          <div className={styles.brandTitle}>SamudraNet</div>
          <div className={styles.brandSub}>Fisher Man Dashboard</div>
        </div>
      </div>

      <nav className={styles.nav} aria-label="Primary navigation">
        <button
          type="button"
          className={`${styles.navItem} ${value === "map" ? styles.navItemActive : styles.navItemInactive}`}
          onClick={() => onChange("map")}
          aria-current={value === "map" ? "page" : undefined}
        >
          <span className={styles.icon} aria-hidden>
            <MapPinned size={20} />
          </span>
          <span className={styles.label}>Map</span>
        </button>

        <button
          type="button"
          className={`${styles.navItem} ${value === "weather" ? styles.navItemActive : styles.navItemInactive}`}
          onClick={() => onChange("weather")}
          aria-current={value === "weather" ? "page" : undefined}
        >
          <span className={styles.icon} aria-hidden>
            <CloudSun size={20} />
          </span>
          <span className={styles.label}>Weather</span>
        </button>

        <button
          type="button"
          className={`${styles.navItem} ${value === "sos" ? styles.navItemActive : styles.navItemInactive}`}
          onClick={() => onChange("sos")}
          aria-current={value === "sos" ? "page" : undefined}
        >
          <span className={styles.icon} aria-hidden>
            <Siren size={20} />
          </span>
          <span className={styles.label}>SOS</span>
        </button>
      </nav>
    </aside>
  );
}

