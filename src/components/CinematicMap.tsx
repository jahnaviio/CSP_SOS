"use client";

import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useApp } from "@/context/AppContext";

// Fix for Leaflet default icon issues in Webpack/NextJS
const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Custom animated marker for user's live position
const createUserIcon = () => L.divIcon({
  className: "custom-leaflet-user-icon",
  html: `<div class="relative flex h-6 w-6">
    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
    <span class="relative inline-flex rounded-full h-6 w-6 bg-red-600 border border-white flex items-center justify-center shadow-lg">
      <div class="h-2.5 w-2.5 rounded-full bg-white animate-pulse"></div>
    </span>
  </div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12]
});

// Custom markers for safety facilities
const createFacilityIcon = (colorClass: string) => L.divIcon({
  className: "custom-leaflet-facility-icon",
  html: `<div class="flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 border-2 border-${colorClass} shadow-md">
    <div class="h-2 w-2 rounded-full bg-${colorClass}"></div>
  </div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10]
});

// Helper component to center map when coordinates change
const MapRecenter: React.FC<{ center: [number, number] }> = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
};

interface CinematicMapProps {
  center?: [number, number];
  zoom?: number;
  services?: any[];
  onSelectService?: (service: any) => void;
  showUser?: boolean;
}

export const CinematicMap: React.FC<CinematicMapProps> = ({
  center,
  zoom = 14,
  services = [],
  onSelectService,
  showUser = true
}) => {
  const { userLocation } = useApp();
  const mapCenter: [number, number] = center || [userLocation.lat, userLocation.lng];

  // Map category colors
  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case "hospital": return "red-500";
      case "police": return "cyan-400";
      case "fuel": return "indigo-400";
      case "pharmacy": return "emerald-400";
      case "atm": return "amber-400";
      default: return "slate-400";
    }
  };

  return (
    <div className="h-full w-full overflow-hidden rounded-xl border border-white/5 shadow-2xl relative">
      <MapContainer 
        center={mapCenter} 
        zoom={zoom} 
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        {/* CartoDB Dark Matter tiles (Cinematic Dark theme) */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {/* Dynamic Map Recenter */}
        <MapRecenter center={mapCenter} />

        {/* User live location marker */}
        {showUser && (
          <>
            <Marker position={[userLocation.lat, userLocation.lng]} icon={createUserIcon()}>
              <Popup>
                <div className="text-xs p-1 text-slate-200">
                  <p className="font-bold text-red-400">Your Current Position</p>
                  <p className="text-[10px] text-slate-400 mt-1">Lat: {userLocation.lat.toFixed(4)}, Lng: {userLocation.lng.toFixed(4)}</p>
                </div>
              </Popup>
            </Marker>
            <Circle 
              center={[userLocation.lat, userLocation.lng]} 
              radius={400} 
              pathOptions={{ fillColor: "#ef4444", fillOpacity: 0.05, color: "#ef4444", weight: 1, dashArray: "4, 4" }} 
            />
          </>
        )}

        {/* Nearby Services Markers */}
        {services.map((service) => {
          const lat = service.coordinates?.lat;
          const lng = service.coordinates?.lng;
          if (!lat || !lng) return null;

          const colorClass = getCategoryColor(service.category);
          
          return (
            <Marker 
              key={service.id || service._id} 
              position={[lat, lng]} 
              icon={createFacilityIcon(colorClass)}
              eventHandlers={{
                click: () => onSelectService && onSelectService(service)
              }}
            >
              <Popup>
                <div className="text-xs p-1 text-slate-200">
                  <div className="flex items-center gap-1.5 font-bold text-slate-100">
                    <span className={`h-2 w-2 rounded-full bg-${colorClass}`} />
                    {service.name}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1 capitalize">Category: {service.category}</p>
                  <p className="text-[10px] text-slate-300 mt-0.5">{service.address}</p>
                  <p className="text-[10px] font-semibold text-emerald-400 mt-1">{service.status}</p>
                  {service.phone && (
                    <a 
                      href={`tel:${service.phone}`} 
                      className="mt-2 block text-center rounded bg-slate-800 hover:bg-slate-700 py-1 text-[10px] font-bold text-white transition"
                    >
                      Call Service
                    </a>
                  )}
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};
export default CinematicMap;
