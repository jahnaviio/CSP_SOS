"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface Coordinates {
  lat: number;
  lng: number;
}

export type Language = "en" | "te";
export type Theme = "dark" | "contrast" | "light";
export type SosType = "medical" | "safety" | "accident" | null;

interface AppContextType {
  userLocation: Coordinates;
  locationError: string | null;
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  activeSos: SosType;
  triggerSos: (type: SosType, customMessage?: string) => Promise<any>;
  cancelSos: () => void;
  sosDetails: any | null;
  offlineMode: boolean;
  setOfflineMode: (offline: boolean) => void;
  alerts: any[];
  refreshAlerts: () => Promise<void>;
  isLoadingLocation: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Default center coordinates (Hyderabad, India)
const DEFAULT_COORDS: Coordinates = { lat: 17.3850, lng: 78.4867 };

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userLocation, setUserLocation] = useState<Coordinates>(DEFAULT_COORDS);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isLoadingLocation, setIsLoadingLocation] = useState<boolean>(true);
  const [language, setLanguage] = useState<Language>("en");
  const [theme, setTheme] = useState<Theme>("dark");
  const [activeSos, setActiveSos] = useState<SosType>(null);
  const [sosDetails, setSosDetails] = useState<any | null>(null);
  const [offlineMode, setOfflineMode] = useState<boolean>(false);
  const [alerts, setAlerts] = useState<any[]>([]);

  // Monitor online/offline status
  useEffect(() => {
    setOfflineMode(!navigator.onLine);
    const handleOnline = () => setOfflineMode(false);
    const handleOffline = () => setOfflineMode(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Fetch Weather and Safety alerts
  const refreshAlerts = async () => {
    if (navigator.onLine && !offlineMode) {
      try {
        const res = await fetch("/api/alerts");
        const data = await res.json();
        if (data.success) {
          setAlerts(data.data);
          // Cache alerts locally in localStorage for offline-first capabilities
          localStorage.setItem("nexora_alerts", JSON.stringify(data.data));
        }
      } catch (err) {
        console.error("Failed to fetch alerts, loading from cache", err);
        loadAlertsFromCache();
      }
    } else {
      loadAlertsFromCache();
    }
  };

  const loadAlertsFromCache = () => {
    const cached = localStorage.getItem("nexora_alerts");
    if (cached) {
      setAlerts(JSON.parse(cached));
    }
  };

  // Run alert fetch on load
  useEffect(() => {
    refreshAlerts();
  }, [offlineMode]);

  // GPS Location tracking
  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser");
      setIsLoadingLocation(false);
      return;
    }

    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    };

    const success = (position: GeolocationPosition) => {
      const coords = {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      };
      setUserLocation(coords);
      setLocationError(null);
      setIsLoadingLocation(false);

      // Store in localStorage for offline access
      localStorage.setItem("nexora_last_coords", JSON.stringify(coords));

      // Post coordinate updates to telemetry backend if online
      if (navigator.onLine && !offlineMode) {
        fetch("/api/user-location", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            coordinates: coords,
            userId: "nexora-client-user",
          }),
        }).catch((err) => console.error("Telemetry sync failed", err));
      }
    };

    const error = (err: GeolocationPositionError) => {
      console.warn("Geolocation watch error:", err.message);
      setLocationError(err.message);
      setIsLoadingLocation(false);

      // Try loading cached coords
      const cachedCoords = localStorage.getItem("nexora_last_coords");
      if (cachedCoords) {
        setUserLocation(JSON.parse(cachedCoords));
      }
    };

    const watchId = navigator.geolocation.watchPosition(success, error, options);

    return () => navigator.geolocation.clearWatch(watchId);
  }, [offlineMode]);

  // Sync queued offline actions when online returns
  useEffect(() => {
    if (!offlineMode && navigator.onLine) {
      const queue = localStorage.getItem("nexora_sync_queue");
      if (queue) {
        const items = JSON.parse(queue);
        if (items.length > 0) {
          console.log(`Connection returned. Syncing ${items.length} offline events...`);
          // Sync items in background
          items.forEach(async (item: any) => {
            try {
              await fetch(item.endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(item.body),
              });
            } catch (err) {
              console.error("Failed to sync offline item", err);
            }
          });
          localStorage.setItem("nexora_sync_queue", JSON.stringify([]));
        }
      }
    }
  }, [offlineMode]);

  // Trigger SOS Active Mode
  const triggerSos = async (type: SosType, customMessage?: string) => {
    setActiveSos(type);
    
    const emergencyMsg = customMessage || `${type?.toUpperCase()} EMERGENCY triggered via Nexora. Live GPS location attached. Dispatching assistance immediately.`;
    
    const payload = {
      coordinates: userLocation,
      category: type || "unknown",
      message: emergencyMsg,
      severity: "critical",
      phoneFallback: "+91 91100 22200" // Standard Nexora emergency hotline
    };

    if (offlineMode || !navigator.onLine) {
      // Offline fallback: save locally and add to sync queue
      const offlineAlert = {
        ...payload,
        id: "offline-" + Math.random().toString(36).substring(2, 9),
        timestamp: new Date().toISOString(),
        isOfflineCreated: true
      };
      setSosDetails(offlineAlert);

      // Save to sync queue
      const queue = JSON.parse(localStorage.getItem("nexora_sync_queue") || "[]");
      queue.push({ endpoint: "/api/sos-alert", body: payload });
      localStorage.setItem("nexora_sync_queue", JSON.stringify(queue));

      return offlineAlert;
    }

    try {
      const res = await fetch("/api/sos-alert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        setSosDetails(data.data);
        return data.data;
      }
    } catch (err) {
      console.error("SOS api call failed, falling back to local simulation", err);
      setSosDetails(payload);
    }
  };

  // Cancel SOS Mode
  const cancelSos = () => {
    setActiveSos(null);
    setSosDetails(null);
  };

  return (
    <AppContext.Provider
      value={{
        userLocation,
        locationError,
        language,
        setLanguage,
        theme,
        setTheme,
        activeSos,
        triggerSos,
        cancelSos,
        sosDetails,
        offlineMode,
        setOfflineMode,
        alerts,
        refreshAlerts,
        isLoadingLocation
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
