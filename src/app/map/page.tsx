"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { 
  Map, List, HeartPulse, Shield, Fuel, DollarSign, ShoppingBag, 
  MapPin, Phone, Clock, Compass, Grid, Loader2
} from "lucide-react";
import { useApp } from "@/context/AppContext";

const CinematicMap = dynamic(() => import("@/components/CinematicMap"), { ssr: false });

export default function MapGridPage() {
  const { userLocation, language } = useApp();
  const [viewMode, setViewMode] = useState<"map" | "list">("map");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [services, setServices] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedService, setSelectedService] = useState<any | null>(null);

  // Load nearby services dynamically based on category
  useEffect(() => {
    const fetchServices = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/nearby-services?lat=${userLocation.lat}&lng=${userLocation.lng}&category=${activeCategory}`);
        const data = await res.json();
        if (data.success) {
          setServices(data.data);
        }
      } catch (err) {
        console.error("Failed to load map grid services", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchServices();
  }, [userLocation, activeCategory]);

  const t = {
    en: {
      header: "Nearby Essentials",
      tagline: "Sort and navigate verified emergency and civic services close to your position.",
      all: "All Services",
      hospital: "Hospitals",
      police: "Police Stations",
      fuel: "Fuel & Mechanics",
      pharmacy: "24/7 Pharmacies",
      atm: "Secure ATMs",
      shop: "24/7 Safe Shops",
      mapView: "Map View",
      listView: "List View",
      distance: "away",
      call: "Call",
      open: "Open Now",
      closed: "Closed",
      features: "Features"
    },
    te: {
      header: "సమీప అవసరాలు",
      tagline: "మీ స్థానానికి సమీపంలో ఉన్న రక్షణ మరియు వైద్య సేవలను కనుగొనండి.",
      all: "అన్ని సేవలు",
      hospital: "ఆస్పత్రులు",
      police: "పోలీస్ స్టేషన్లు",
      fuel: "పెట్రోల్ & మెకానిక్స్",
      pharmacy: "24/7 ఫార్మసీలు",
      atm: "సేఫ్ ఎటిఎంలు",
      shop: "24/7 సేఫ్ షాపులు",
      mapView: "మ్యాప్ వీక్షణ",
      listView: "లిస్ట్ వీక్షణ",
      distance: "దూరంలో",
      call: "కాల్",
      open: "తెరిచి ఉంది",
      closed: "మూసివేయబడింది",
      features: "సౌకర్యాలు"
    }
  }[language];

  // Helper icons for categories
  const categoryFilters = [
    { id: "all", label: t.all, icon: Grid },
    { id: "hospital", label: t.hospital, icon: HeartPulse },
    { id: "police", label: t.police, icon: Shield },
    { id: "fuel", label: t.fuel, icon: Fuel },
    { id: "pharmacy", label: t.pharmacy, icon: HeartPulse },
    { id: "atm", label: t.atm, icon: DollarSign },
    { id: "shop", label: t.shop, icon: ShoppingBag }
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header and View Mode Toggle */}
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Map className="h-6 w-6 text-red-500" />
            {t.header}
          </h1>
          <p className="text-xs text-slate-400 leading-normal">{t.tagline}</p>
        </div>

        {/* List / Map Toggle Button */}
        <div className="self-start sm:self-center flex rounded-xl bg-slate-900 border border-white/5 p-1">
          <button
            onClick={() => setViewMode("map")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              viewMode === "map" 
                ? "bg-red-600 text-white shadow-md" 
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Map className="h-3.5 w-3.5" />
            {t.mapView}
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              viewMode === "list" 
                ? "bg-red-600 text-white shadow-md" 
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <List className="h-3.5 w-3.5" />
            {t.listView}
          </button>
        </div>
      </section>

      {/* Category Horizontal Filter Scroller */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar border-b border-white/5 select-none">
        {categoryFilters.map((filter) => {
          const isActive = activeCategory === filter.id;
          return (
            <button
              key={filter.id}
              onClick={() => setActiveCategory(filter.id)}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold tracking-wide whitespace-nowrap border transition cursor-pointer ${
                isActive 
                  ? "bg-red-600 border-red-500 text-white shadow-lg shadow-red-500/10" 
                  : "bg-white/5 border-transparent text-slate-400 hover:bg-white/10 hover:text-slate-200"
              }`}
            >
              <filter.icon className="h-3.5 w-3.5" />
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Core Dynamic Content frame */}
      {viewMode === "map" ? (
        /* Cinematic Map View */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[480px]">
          <div className="lg:col-span-2 h-full">
            <CinematicMap 
              services={services} 
              onSelectService={(service) => setSelectedService(service)}
            />
          </div>
          
          {/* Detail Side Panel */}
          <div className="rounded-xl border border-white/5 bg-slate-950/40 p-4 flex flex-col justify-between overflow-y-auto no-scrollbar">
            {selectedService ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-widest bg-slate-900/40 p-2.5 rounded-lg border border-white/5">
                  <MapPin className="h-4 w-4 text-red-500" />
                  {selectedService.category}
                </div>
                
                <div>
                  <h3 className="text-base font-extrabold text-white leading-tight">{selectedService.name}</h3>
                  <p className="text-xs text-slate-400 mt-2">{selectedService.address}</p>
                </div>

                <div className="flex items-center gap-2 mt-1">
                  <Clock className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs font-bold text-emerald-400">{selectedService.status}</span>
                </div>

                {selectedService.features && selectedService.features.length > 0 && (
                  <div className="border-t border-white/5 pt-3">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">{t.features}</span>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {selectedService.features.map((feat: string, i: number) => (
                        <span key={i} className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-slate-300">
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedService.phone && (
                  <a
                    href={`tel:${selectedService.phone}`}
                    className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-red-600 hover:bg-red-500 py-3 text-xs font-bold text-white transition shadow-lg shadow-red-500/15"
                  >
                    <Phone className="h-4 w-4" />
                    {t.call} {selectedService.name}
                  </a>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 p-4">
                <MapPin className="h-10 w-10 text-slate-600 mb-3 animate-bounce" />
                <p className="text-xs font-bold uppercase tracking-wider">Select a Marker</p>
                <p className="text-[11px] text-slate-500 mt-1">Tap any safety point on the map to display hours, helpline numbers, and coordinates.</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Structured List View Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {isLoading ? (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-500">
              <Loader2 className="h-8 w-8 animate-spin mb-2 text-red-500" />
              <p className="text-xs">Querying nearby directory...</p>
            </div>
          ) : services.length === 0 ? (
            <div className="col-span-full text-center py-20 text-slate-500">
              <Compass className="h-10 w-10 mx-auto mb-3 text-slate-600" />
              <p className="text-xs font-bold uppercase tracking-wider">No Safe Zones Found</p>
              <p className="text-[11px] text-slate-500 mt-1">Try changing category filters or zooming out.</p>
            </div>
          ) : (
            services.map((service) => (
              <div 
                key={service.id || service._id} 
                className="rounded-2xl glass-panel p-5 flex flex-col justify-between border-white/5 hover:border-white/10 transition"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 border-b border-white/5 pb-2 mb-3">
                    <span className="text-[9px] uppercase font-bold tracking-widest text-red-400 bg-red-950/20 px-2 py-0.5 rounded border border-red-500/10">
                      {service.category}
                    </span>
                    <span className="text-[10px] font-bold text-indigo-400">
                      {service.distance} km {t.distance}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-white leading-tight">{service.name}</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-normal">{service.address}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-emerald-400 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {service.isOpen ? t.open : t.closed}
                  </span>
                  
                  {service.phone && (
                    <a
                      href={`tel:${service.phone}`}
                      className="rounded bg-slate-900 border border-white/5 hover:bg-white/10 px-3 py-1.5 text-[10px] font-bold text-slate-300 transition"
                    >
                      {t.call}
                    </a>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
