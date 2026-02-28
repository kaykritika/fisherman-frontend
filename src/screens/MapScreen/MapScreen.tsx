import { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, GeoJSON, Marker, useMap } from "react-leaflet";
import L, { type DivIcon } from "leaflet";
import styles from "./MapScreen.module.css";
import { FPZ_GEOJSON, MPA_GEOJSON, type FeatureCollection } from "./sampleLayers";
import { chooseNearestCoastalRegion, type LatLng } from "./utils/regions";
import { useUserLocation } from "../../hooks/useUserLocation";

function SetViewOnChange({ center, zoom }: { center: LatLng; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom, { animate: true });
  }, [center, zoom, map]);
  return null;
}

function doNotEnterIcon(): DivIcon {
  const html = `
    <div style="
      width: 34px;height: 34px;border-radius: 50%;
      background: rgba(255, 40, 70, 0.95);
      border: 2px solid rgba(255,255,255,0.9);
      display:flex;align-items:center;justify-content:center;
      box-shadow: 0 6px 18px rgba(0,0,0,0.35);
    ">
      <div style="
        width: 18px;height: 18px;border-radius: 50%;
        border: 3px solid rgba(255,255,255,0.95);
        position: relative;
      ">
        <div style="
          position:absolute;left:50%;top:50%;
          width: 22px;height: 3px;background: rgba(255,255,255,0.95);
          transform: translate(-50%,-50%) rotate(-25deg);
          border-radius: 2px;
        "></div>
      </div>
    </div>
  `;

  return L.divIcon({
    className: "",
    html,
    iconSize: [34, 34],
    iconAnchor: [17, 17]
  });
}

function polygonCentroid(feature: GeoJSON.Feature): LatLng | null {
  if (!feature.geometry) return null;
  if (feature.geometry.type === "Polygon") {
    const ring = feature.geometry.coordinates?.[0];
    if (!ring || ring.length === 0) return null;
    const pts = ring.map((c) => ({ lng: c[0], lat: c[1] }));
    const avg = pts.reduce(
      (acc, p) => ({ lat: acc.lat + p.lat, lng: acc.lng + p.lng }),
      { lat: 0, lng: 0 }
    );
    return { lat: avg.lat / pts.length, lng: avg.lng / pts.length };
  }
  if (feature.geometry.type === "MultiPolygon") {
    const ring = feature.geometry.coordinates?.[0]?.[0];
    if (!ring || ring.length === 0) return null;
    const pts = ring.map((c) => ({ lng: c[0], lat: c[1] }));
    const avg = pts.reduce(
      (acc, p) => ({ lat: acc.lat + p.lat, lng: acc.lng + p.lng }),
      { lat: 0, lng: 0 }
    );
    return { lat: avg.lat / pts.length, lng: avg.lng / pts.length };
  }
  return null;
}

function centroidMarkersFor(fc: FeatureCollection): { key: string; pos: LatLng }[] {
  return (fc.features ?? [])
    .map((f, idx) => {
      const pos = polygonCentroid(f);
      if (!pos) return null;
      return { key: String(f.id ?? f.properties?.id ?? idx), pos };
    })
    .filter((x): x is { key: string; pos: LatLng } => Boolean(x));
}

export function MapScreen() {
  const geo = useUserLocation();
  const nearestCoast = useMemo(() => chooseNearestCoastalRegion(geo), [geo]);

  const fpzStyle = useMemo(
    () => ({
      color: "rgba(0, 210, 160, 1)",
      weight: 1,
      fillColor: "rgba(0, 210, 160, 0.55)",
      fillOpacity: 0.55
    }),
    []
  );

  const mpaStyle = useMemo(
    () => ({
      color: "rgba(255, 40, 70, 1)",
      weight: 1,
      fillColor: "rgba(255, 40, 70, 0.45)",
      fillOpacity: 0.45
    }),
    []
  );

  const mpaMarkers = useMemo(() => centroidMarkersFor(MPA_GEOJSON), []);
  const mapCenter = nearestCoast?.center ?? { lat: 13.0827, lng: 80.2707 };

  return (
    <div className={styles.root}>
      <div className={styles.mapWrap}>
        <MapContainer
          center={mapCenter}
          zoom={nearestCoast?.zoom ?? 6}
          zoomControl={false}
          attributionControl={false}
          preferCanvas
        >
          <SetViewOnChange center={mapCenter} zoom={nearestCoast?.zoom ?? 6} />

          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />

          <GeoJSON data={FPZ_GEOJSON as unknown as GeoJSON.GeoJsonObject} style={() => fpzStyle} />
          <GeoJSON data={MPA_GEOJSON as unknown as GeoJSON.GeoJsonObject} style={() => mpaStyle} />

          {mpaMarkers.map((m) => (
            <Marker key={m.key} position={m.pos} icon={doNotEnterIcon()} interactive={false} />
          ))}
        </MapContainer>
      </div>

      <div className={styles.mapHint} aria-hidden>
        {nearestCoast?.name ? `Centered: ${nearestCoast.name}` : "Centered on coast"}
      </div>
    </div>
  );
}

