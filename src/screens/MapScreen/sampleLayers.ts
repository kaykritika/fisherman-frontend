export type FeatureCollection = GeoJSON.FeatureCollection<GeoJSON.Geometry, Record<string, unknown>>;

// Minimal sample polygons so the UI works end-to-end.
// Replace with real "today's FPZ" and official MPA boundaries when available.
export const FPZ_GEOJSON: FeatureCollection = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      id: "fpz_tn_1",
      properties: { name: "FPZ (sample)" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [80.10, 13.35],
            [80.55, 13.30],
            [80.70, 12.95],
            [80.25, 12.85],
            [80.10, 13.35]
          ]
        ]
      }
    },
    {
      type: "Feature",
      id: "fpz_kl_1",
      properties: { name: "FPZ (sample)" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [76.10, 10.55],
            [76.40, 10.55],
            [76.55, 10.25],
            [76.20, 10.15],
            [76.10, 10.55]
          ]
        ]
      }
    }
  ]
};

export const MPA_GEOJSON: FeatureCollection = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      id: "mpa_tn_1",
      properties: { name: "Marine Protected Area (sample)" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [80.30, 13.20],
            [80.46, 13.18],
            [80.50, 13.05],
            [80.34, 13.05],
            [80.30, 13.20]
          ]
        ]
      }
    },
    {
      type: "Feature",
      id: "mpa_wb_1",
      properties: { name: "Marine Protected Area (sample)" },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [88.20, 21.75],
            [88.55, 21.70],
            [88.58, 21.45],
            [88.25, 21.45],
            [88.20, 21.75]
          ]
        ]
      }
    }
  ]
};

