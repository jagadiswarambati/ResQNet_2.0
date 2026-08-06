"use client";

import { useEffect, useState } from "react";
import type { GeoLocation } from "@/types/volunteer-ops";

export interface MapMarker {
  id: string;
  position: GeoLocation;
  label: string;
  description?: string;
  tone?: "critical" | "high" | "medium" | "low" | "neutral";
}

// react-leaflet touches `window` at import time, so it must never be part of
// the SSR bundle. We load it lazily on the client only.
export function MapView({ markers, height = 360 }: { markers: MapMarker[]; height?: number }) {
  const [Leaflet, setLeaflet] = useState<null | {
    MapContainer: any;
    TileLayer: any;
    Marker: any;
    Popup: any;
    CircleMarker: any;
  }>(null);

  useEffect(() => {
    let mounted = true;
    Promise.all([import("react-leaflet"), import("leaflet/dist/leaflet.css")]).then(([mod]) => {
      if (!mounted) return;
      setLeaflet({
        MapContainer: mod.MapContainer,
        TileLayer: mod.TileLayer,
        Marker: mod.Marker,
        Popup: mod.Popup,
        CircleMarker: mod.CircleMarker,
      });
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (!Leaflet || markers.length === 0) {
    return (
      <div
        style={{ height }}
        className="flex items-center justify-center rounded-lg border bg-muted/30 text-sm text-muted-foreground"
      >
        {markers.length === 0 ? "No locations to display" : "Loading map…"}
      </div>
    );
  }

  const { MapContainer, TileLayer, CircleMarker, Popup } = Leaflet;
  const center: [number, number] = [markers[0].position.lat, markers[0].position.lng];

  const toneColor: Record<NonNullable<MapMarker["tone"]>, string> = {
    critical: "#dc2626",
    high: "#ea580c",
    medium: "#d97706",
    low: "#2563eb",
    neutral: "#64748b",
  };

  return (
    <div style={{ height }} className="overflow-hidden rounded-lg border">
      <MapContainer center={center} zoom={11} scrollWheelZoom={false} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markers.map((marker) => (
          <CircleMarker
            key={marker.id}
            center={[marker.position.lat, marker.position.lng]}
            radius={9}
            pathOptions={{ color: toneColor[marker.tone ?? "neutral"], fillOpacity: 0.8 }}
          >
            <Popup>
              <p className="font-medium">{marker.label}</p>
              {marker.description && <p className="text-sm text-muted-foreground">{marker.description}</p>}
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}
