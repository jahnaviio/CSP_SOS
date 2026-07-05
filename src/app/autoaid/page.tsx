"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { 
  Car, Fuel, Settings, Phone, AlertCircle, Wrench, ShieldAlert,
  MapPin, CheckCircle, Navigation, Play, Loader2
} from "lucide-react";
import { useApp } from "@/context/AppContext";

const CinematicMap = dynamic(() => import("@/components/CinematicMap"), { ssr: false });

export default function AutoAidPage() {
  const { userLocation, language, offlineMode } = useApp();
  const [selectedIssue, setSelectedIssue] = useState<string>("breakdown");
  const [phone, setPhone] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  
  // Assistance state
  const [activeRequest, setActiveRequest] = useState<any | null>(null);
  const [nearbyBunks, setNearbyBunks] = useState<any[]>([]);

  // Load nearby fuel/mechanic services
  useEffect(() => {
    const loadBunks = async () => {
      try {
        const res = await fetch(`/api/nearby-services?lat=${userLocation.lat}&lng=${userLocation.lng}&category=fuel`);
        const data = await res.json();
        if (data.success) {
          setNearbyBunks(data.data);
        }
      } catch (err) {
        console.error("Failed to load AutoAid service providers", err);
      }
    };
    loadBunks();
  }, [userLocation]);

  const t = {
    en: {
      header: "Nexora AutoAid",
      tagline: "Instant roadside rescue, breakdown help, and petrol bunk navigation.",
      selectIssue: "Select Breakdown Category",
      fuel: "Fuel Shortage",
      puncture: "Tyre Flat / Puncture",
      tow: "Breakdown / Towing",
      mechanical: "Engine / Electrical",
      phonePlaceholder: "Your contact phone number",
      msgPlaceholder: "Brief details (e.g. Red Hyundai Hatchback on flyover)",
      requestBtn: "Request Roadside Rescue",
      offlineNotice: "You are offline. Sending request will generate an SMS fallback template.",
      activeHeader: "Roadside Rescue Dispatched",
      eta: "ETA to Location",
      distance: "Service Distance",
      assigned: "Rescue Provider",
      callProvider: "Call Mechanic Now",
      cancelRequest: "Cancel Request",
      nearbyTitle: "Nearby Mechanic & Fuel Hubs",
      mechanicText: "HP Fuel & Towing",
      call: "Call",
      directions: "Navigate"
    },
    te: {
      header: "నెక్సోరా ఆటోఎయిడ్",
      tagline: "రోడ్డు పక్కన తక్షణ సహాయం, వాహనం దెబ్బతినడం మరియు పెట్రోల్ బంక్ నావిగేషన్.",
      selectIssue: "సమస్య రకాన్ని ఎంచుకోండి",
      fuel: "ఇంధన కొరత (పెట్రోల్/డీజిల్)",
      puncture: "టైర్ పంచర్",
      tow: "టోయింగ్ సహాయం",
      mechanical: "ఇంజన్ / వైరింగ్ సమస్య",
      phonePlaceholder: "మీ మొబైల్ నంబర్",
      msgPlaceholder: "చిరునామా మరియు సమస్య వివరాలు",
      requestBtn: "సహాయం కోసం అభ్యర్థించండి",
      offlineNotice: "మీరు ఆఫ్‌లైన్‌లో ఉన్నారు. SMS టెంప్లేట్ జనరేట్ అవుతుంది.",
      activeHeader: "రెస్క్యూ బృందం బయలుదేరింది",
      eta: "చేరుకునే సమయం",
      distance: "సేవా దూరం",
      assigned: "రెస్క్యూ ప్రొవైడర్",
      callProvider: "మెకానిక్‌కు కాల్ చేయండి",
      cancelRequest: "అభ్యర్థనను రద్దు చేయండి",
      nearbyTitle: "సమీప పెట్రోల్ బంకులు & మెకానిక్స్",
      mechanicText: "హెచ్‌పి ఫ్యూయల్ & టోయింగ్",
      call: "కాల్",
      directions: "నావిగేట్"
    }
  }[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const payload = {
      coordinates: userLocation,
      category: selectedIssue,
      message: message || `Roadside breakdown support requested for ${selectedIssue}`,
      phone: phone || "+91 99988 87766",
      severity: "high"
    };

    if (offlineMode) {
      // SMS template fallback generator
      const smsBody = `NEXORA ROAD RESCUE: Need ${selectedIssue.toUpperCase()} assistance. Contact: ${payload.phone}. Coords: ${userLocation.lat.toFixed(4)},${userLocation.lng.toFixed(4)}`;
      window.open(`sms:+919110022200?body=${encodeURIComponent(smsBody)}`, "_blank");
      
      const offlineMock = {
        category: selectedIssue,
        message: payload.message,
        phone: payload.phone,
        eta: "18 mins",
        distanceText: "2.4 km",
        assignedProvider: "Local Nexora Fleet (Offline Match)",
        providerPhone: "+91 91100 22200"
      };
      
      setActiveRequest(offlineMock);
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/vehicle-help", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setActiveRequest(data.data);
      }
    } catch (err) {
      console.error("AutoAid request failed", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Page Header */}
      <section className="flex flex-col gap-2 border-b border-white/5 pb-4">
        <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
          <Car className="h-6 w-6 text-indigo-400" />
          {t.header}
        </h1>
        <p className="text-xs text-slate-400 leading-normal">{t.tagline}</p>
      </section>

      {/* Main Grid: Form/Status vs Map */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: Request Form or Active Tracker */}
        <div className="flex flex-col gap-4">
          {activeRequest ? (
            /* Active Assist Ticket Details */
            <div className="rounded-2xl glass-panel p-6 border-indigo-500/20 bg-slate-950/80">
              <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-4">
                <div className="rounded-full bg-emerald-500/10 p-2 text-emerald-400 animate-pulse">
                  <CheckCircle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">{t.activeHeader}</h3>
                  <p className="text-[10px] text-slate-400 font-medium">Ticket ID: NEX-M{Math.floor(1000 + Math.random()*9000)}</p>
                </div>
              </div>

              {/* Dynamic distance/ETA Cards */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-slate-900 border border-white/5 p-3.5 rounded-xl">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{t.eta}</span>
                  <p className="text-base font-extrabold text-white mt-1">{activeRequest.eta}</p>
                </div>
                <div className="bg-slate-900 border border-white/5 p-3.5 rounded-xl">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{t.distance}</span>
                  <p className="text-base font-extrabold text-white mt-1">{activeRequest.distanceText}</p>
                </div>
              </div>

              {/* Assigned mechanic details */}
              <div className="rounded-xl bg-slate-900/60 border border-white/5 p-4 flex flex-col gap-2 mb-4">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{t.assigned}</span>
                  <p className="text-sm font-bold text-slate-200 mt-0.5">{activeRequest.assignedProvider}</p>
                </div>
                {activeRequest.providerPhone && (
                  <a
                    href={`tel:${activeRequest.providerPhone}`}
                    className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 py-3 text-xs font-bold text-white transition"
                  >
                    <Phone className="h-4 w-4" />
                    {t.callProvider}
                  </a>
                )}
              </div>

              <button
                onClick={() => setActiveRequest(null)}
                className="w-full flex items-center justify-center rounded-xl bg-slate-900 hover:bg-white/5 py-2.5 text-xs font-bold text-slate-400 border border-transparent hover:border-white/5 transition"
              >
                {t.cancelRequest}
              </button>
            </div>
          ) : (
            /* Request Form */
            <form onSubmit={handleSubmit} className="rounded-2xl glass-panel p-6 flex flex-col gap-4">
              <h2 className="text-sm font-bold text-slate-300 uppercase tracking-widest border-b border-white/5 pb-2">
                {t.selectIssue}
              </h2>

              {offlineMode && (
                <div className="bg-amber-600/10 border border-amber-500/20 text-amber-400 p-3 rounded-lg text-xs leading-normal flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{t.offlineNotice}</span>
                </div>
              )}

              {/* Issue grid */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedIssue("fuel")}
                  className={`flex flex-col items-center gap-2 p-3.5 rounded-xl border transition text-center cursor-pointer ${
                    selectedIssue === "fuel" 
                      ? "bg-indigo-500/10 border-indigo-500 text-indigo-400" 
                      : "bg-white/5 border-transparent hover:bg-white/10 text-slate-300"
                  }`}
                >
                  <Fuel className="h-6 w-6" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">{t.fuel}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedIssue("puncture")}
                  className={`flex flex-col items-center gap-2 p-3.5 rounded-xl border transition text-center cursor-pointer ${
                    selectedIssue === "puncture" 
                      ? "bg-indigo-500/10 border-indigo-500 text-indigo-400" 
                      : "bg-white/5 border-transparent hover:bg-white/10 text-slate-300"
                  }`}
                >
                  <Wrench className="h-6 w-6" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">{t.puncture}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedIssue("towing")}
                  className={`flex flex-col items-center gap-2 p-3.5 rounded-xl border transition text-center cursor-pointer ${
                    selectedIssue === "towing" 
                      ? "bg-indigo-500/10 border-indigo-500 text-indigo-400" 
                      : "bg-white/5 border-transparent hover:bg-white/10 text-slate-300"
                  }`}
                >
                  <Car className="h-6 w-6" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">{t.tow}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedIssue("breakdown")}
                  className={`flex flex-col items-center gap-2 p-3.5 rounded-xl border transition text-center cursor-pointer ${
                    selectedIssue === "breakdown" 
                      ? "bg-indigo-500/10 border-indigo-500 text-indigo-400" 
                      : "bg-white/5 border-transparent hover:bg-white/10 text-slate-300"
                  }`}
                >
                  <Settings className="h-6 w-6" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">{t.mechanical}</span>
                </button>
              </div>

              {/* Form fields */}
              <div className="flex flex-col gap-1 mt-2">
                <input
                  type="tel"
                  required
                  placeholder={t.phonePlaceholder}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="rounded-lg bg-slate-900 border border-white/5 px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
                />
              </div>

              <div className="flex flex-col gap-1">
                <textarea
                  placeholder={t.msgPlaceholder}
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="rounded-lg bg-slate-900 border border-white/5 px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 text-xs transition cursor-pointer shadow-lg shadow-indigo-500/15"
              >
                {isLoading ? (
                  <Loader2 className="h-4.5 w-4.5 animate-spin" />
                ) : (
                  <Play className="h-4.5 w-4.5" />
                )}
                {t.requestBtn}
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Dynamic Cinematic Map Grid */}
        <div className="flex flex-col gap-4">
          <div className="h-[300px]">
            <CinematicMap services={nearbyBunks} />
          </div>

          {/* List of nearby service points */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mt-2">
              <MapPin className="h-4 w-4 text-indigo-400" />
              {t.nearbyTitle}
            </h3>

            <div className="flex flex-col gap-2 max-h-[160px] overflow-y-auto no-scrollbar">
              {nearbyBunks.map((bunk) => (
                <div key={bunk.id || bunk._id} className="flex items-center justify-between p-3 rounded-xl bg-slate-950/40 border border-white/5">
                  <div>
                    <h4 className="text-xs font-bold text-slate-200">{bunk.name}</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">{bunk.address} • {bunk.distance} km away</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${bunk.phone}`}
                      className="rounded bg-slate-800 hover:bg-slate-700 px-3 py-1.5 text-[10px] font-bold text-white flex items-center gap-1 transition"
                    >
                      <Phone className="h-3 w-3" />
                      {t.call}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
