"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { 
  Shield, Eye, ShieldAlert, Phone, ShieldCheck, MapPin, EyeOff,
  Moon, Sun, Info, Heart, ArrowRight, Loader2, Star
} from "lucide-react";
import { useApp } from "@/context/AppContext";

const CinematicMap = dynamic(() => import("@/components/CinematicMap"), { ssr: false });

export default function ShieldPage() {
  const { userLocation, language, triggerSos, activeSos, theme, setTheme } = useApp();
  const [reportText, setReportText] = useState("");
  const [isEscalating, setIsEscalating] = useState(false);
  const [nearbySafeZones, setNearbySafeZones] = useState<any[]>([]);
  const [selectedSafeZone, setSelectedSafeZone] = useState<any | null>(null);

  // Load safe zones (police, hospital, shops) sorted by distance
  useEffect(() => {
    const fetchSafeZones = async () => {
      try {
        const res = await fetch(`/api/nearby-services?lat=${userLocation.lat}&lng=${userLocation.lng}`);
        const data = await res.json();
        if (data.success) {
          // Filter to include police, hospital, and shops which act as safe zones
          const zones = data.data.filter((item: any) => 
            item.category === "police" || item.category === "hospital" || item.category === "shop"
          );
          setNearbySafeZones(zones);
        }
      } catch (err) {
        console.error("Failed to load Shield safe zones", err);
      }
    };
    fetchSafeZones();
  }, [userLocation]);

  const t = {
    en: {
      header: "Nexora Shield",
      tagline: "Harassment tracking, instant police dispatch, and verified safe zones lookup.",
      escalateHeader: "Instant Escalation SOS",
      escalateDesc: "Feeling unsafe or followed? Tap below to broadcast a Safety SOS distress beacon immediately.",
      escalateBtn: "Trigger Escalation SOS",
      contrastToggle: "High Contrast Night Safety UI",
      safeZonesHeader: "Nearby Police & Safe Zones",
      safeZonesDesc: "Verified locations open 24/7 with active security, shelter, and emergency power.",
      reportHeader: "Discreet Harassment / Safety Report",
      reportDesc: "Report danger discreetly. Data is securely logged and forwarded to municipal patrols.",
      reportPlaceholder: "Enter location details and descriptions (e.g. Unlit stretch of road near Abids, group of loiterers)...",
      reportBtn: "File Discreet Report",
      reportSuccess: "Discreet Safety Incident Logged",
      call: "Call",
      features: "Safe Zone Facilities"
    },
    te: {
      header: "నెక్సోరా షీల్డ్",
      tagline: "వేధింపుల నిరోధం, పోలీస్ సమన్వయం మరియు సురక్షిత ప్రాంతాల సమాచారం.",
      escalateHeader: "తక్షణ అత్యవసర ప్రసారం (Escalation SOS)",
      escalateDesc: "అభద్రతా భావం కలిగితే, తక్షణ రక్షణ కోసం క్రింది బటన్ నొక్కండి.",
      escalateBtn: "ఎస్కలేషన్ SOS ని యాక్టివేట్ చేయండి",
      contrastToggle: "నైట్ సేఫ్టీ హై-కాంట్రాస్ట్ డిస్ప్లే",
      safeZonesHeader: "సమీప పోలీస్ స్టేషన్లు & రక్షిత జోన్లు",
      safeZonesDesc: "24/7 తెరిచి ఉండే మరియు భద్రత కలిగిన సురక్షిత ప్రాంతాలు.",
      reportHeader: "రహస్య భద్రతా ఫిర్యాదు",
      reportDesc: "రహస్యంగా ఫిర్యాదు చేయండి. మీ వివరాలు గుప్తంగా ఉంచబడతాయి.",
      reportPlaceholder: "సమస్య వివరాలు మరియు లొకేషన్ వివరాలు ఇక్కడ రాయండి...",
      reportBtn: "రహస్య ఫిర్యాదును సబ్మిట్ చేయండి",
      reportSuccess: "రహస్య ఫిర్యాదు నమోదు చేయబడింది",
      call: "కాల్",
      features: "సురక్షిత వసతులు"
    }
  }[language];

  const handleEscalation = async () => {
    setIsEscalating(true);
    await triggerSos("safety", "SHIELD SAFETY ESCALATION triggered. User reports active harassment / threat.");
    setIsEscalating(false);
  };

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportText.trim()) return;

    setIsEscalating(true);
    try {
      await fetch("/api/sos-alert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          coordinates: userLocation,
          category: "safety_harassment_report",
          message: reportText,
          severity: "high"
        })
      });
      alert(t.reportSuccess);
      setReportText("");
    } catch (err) {
      console.error("Discreet report failed", err);
    } finally {
      setIsEscalating(false);
    }
  };

  const toggleContrast = () => {
    setTheme(theme === "contrast" ? "dark" : "contrast");
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Header and Toggle */}
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Shield className="h-6 w-6 text-cyan-400" />
            {t.header}
          </h1>
          <p className="text-xs text-slate-400 leading-normal">{t.tagline}</p>
        </div>

        {/* High Contrast Night Toggle */}
        <button
          onClick={toggleContrast}
          className="self-start sm:self-center flex items-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 px-4 py-2.5 text-xs font-bold text-slate-300 border border-white/5 transition cursor-pointer"
        >
          {theme === "contrast" ? (
            <>
              <Sun className="h-4 w-4 text-amber-400" />
              Standard UI
            </>
          ) : (
            <>
              <Moon className="h-4 w-4 text-cyan-400" />
              {t.contrastToggle}
            </>
          )}
        </button>
      </section>

      {/* Grid: SOS / Form vs Map / safe zones */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: Direct Safety Trigger & Form */}
        <div className="flex flex-col gap-6">
          {/* Escalation SOS Panel */}
          <div className="rounded-2xl glass-panel p-6 border-cyan-500/20 bg-slate-950/80 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-28 w-28 rounded-full bg-cyan-500/5 blur-xl pointer-events-none" />
            
            <h2 className="text-sm font-extrabold text-cyan-300 uppercase tracking-widest flex items-center gap-2 mb-2">
              <ShieldAlert className="h-4.5 w-4.5 text-cyan-400 animate-pulse" />
              {t.escalateHeader}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">{t.escalateDesc}</p>

            <button
              onClick={handleEscalation}
              disabled={isEscalating || activeSos === "safety"}
              className="w-full flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 text-white font-extrabold py-4 text-xs transition duration-300 transform active:scale-95 shadow-lg shadow-cyan-500/15 cursor-pointer border border-cyan-500/20"
            >
              {isEscalating ? (
                <Loader2 className="h-4.5 w-4.5 animate-spin" />
              ) : (
                <ShieldAlert className="h-4.5 w-4.5 animate-pulse" />
              )}
              {activeSos === "safety" ? "Safety SOS Active" : t.escalateBtn}
            </button>
          </div>

          {/* Discreet Incident Reporter */}
          <form onSubmit={handleReportSubmit} className="rounded-2xl glass-panel p-6 flex flex-col gap-4">
            <h2 className="text-sm font-bold text-slate-300 uppercase tracking-widest border-b border-white/5 pb-2">
              {t.reportHeader}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">{t.reportDesc}</p>

            <div className="flex flex-col gap-1 mt-2">
              <textarea
                required
                placeholder={t.reportPlaceholder}
                rows={4}
                value={reportText}
                onChange={(e) => setReportText(e.target.value)}
                className="rounded-lg bg-slate-900 border border-white/5 px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isEscalating}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-3 text-xs border border-white/5 transition cursor-pointer"
            >
              <EyeOff className="h-4.5 w-4.5" />
              {t.reportBtn}
            </button>
          </form>
        </div>

        {/* Right Column: Safe Zones Map & Info Card */}
        <div className="flex flex-col gap-4">
          <div className="h-[300px]">
            <CinematicMap 
              services={nearbySafeZones} 
              onSelectService={(zone) => setSelectedSafeZone(zone)}
            />
          </div>

          {/* List of nearby Police & Safe Zones */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mt-2">
              <ShieldCheck className="h-4 w-4 text-cyan-400" />
              {t.safeZonesHeader}
            </h3>

            <div className="flex flex-col gap-2 max-h-[160px] overflow-y-auto no-scrollbar">
              {nearbySafeZones.map((zone) => {
                const isSelected = selectedSafeZone?.id === zone.id;
                return (
                  <div 
                    key={zone.id || zone._id}
                    onClick={() => setSelectedSafeZone(zone)}
                    className={`flex items-center justify-between p-3 rounded-xl border transition cursor-pointer ${
                      isSelected 
                        ? "bg-cyan-500/10 border-cyan-500/35" 
                        : "bg-slate-950/40 border-white/5 hover:bg-slate-950/60"
                    }`}
                  >
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">{zone.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">{zone.address} • {zone.distance} km away</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={`tel:${zone.phone}`}
                        onClick={(e) => e.stopPropagation()}
                        className="rounded bg-slate-800 hover:bg-slate-700 px-3 py-1.5 text-[10px] font-bold text-white flex items-center gap-1 transition"
                      >
                        <Phone className="h-3 w-3" />
                        {t.call}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
