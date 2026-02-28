import { useMemo, useState } from "react";
import { type TabKey } from "./components/BottomNav";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { MapScreen } from "./screens/MapScreen/MapScreen";
import { WeatherScreen } from "./screens/WeatherScreen/WeatherScreen";
import { SosScreen } from "./screens/SosScreen/SosScreen";
import styles from "./App.module.css";

export function App() {
  const [tab, setTab] = useState<TabKey>("map");

  const title = useMemo(() => {
    switch (tab) {
      case "map":
        return "Map Overview";
      case "weather":
        return "Weather";
      case "sos":
        return "SOS";
    }
  }, [tab]);

  const content = useMemo(() => {
    switch (tab) {
      case "map":
        return <MapScreen />;
      case "weather":
        return <WeatherScreen />;
      case "sos":
        return <SosScreen />;
    }
  }, [tab]);

  return (
    <div className={styles.appRoot}>
      <Sidebar value={tab} onChange={setTab} />
      <div className={styles.main}>
        <TopBar title={title} />
        <main className={styles.content}>{content}</main>
      </div>
    </div>
  );
}

