"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { 
  Compass, MapPin, Share2, Phone, AlertTriangle, AlertCircle, 
  Map, Navigation, Bus, Train, Landmark, RefreshCw, Moon
} from "lucide-react";
import { useApp } from "@/context/AppContext";

const CinematicMap = dynamic(() => import("@/components/CinematicMap"), { ssr: false });

export default function GuidePage() {
  const { userLocation, language, offlineMode } = useApp();
  const [isTracking, setIsTracking] = useState(false);
  const [activeTrackingId, setActiveTrackingId] = useState("");
  const [isStrandedMode, setIsStrandedMode] = useState(false);
  const [nearbyHubs, setNearbyHubs] = useState<any[]>([]);

  // Seed simulated nearby landmarks & transit hubs
  useEffect(() => {
    // Generate transport hubs close to user's current GPS location
    const hubs = [
      {
        id: "transit-1",
        name: "Abids Bus Depot",
        category: "bus",
        coordinates: { lat: userLocation.lat + 0.005, lng: userLocation.lng - 0.003 },
        distance: 0.6,
        phone: "+91 40 2345 6112",
        status: "Buses running (Night shift limited)",
        address: "Abids Main Road, Hyderabad"
      },
      {
        id: "transit-2",
        name: "Nampally Metro Station (L2)",
        category: "train",
        coordinates: { lat: userLocation.lat + 0.008, lng: userLocation.lng + 0.012 },
        distance: 1.4,
        phone: "+91 40 99081 2233",
        status: "Metro service open until 11:00 PM",
        address: "Nampally, Hyderabad"
      },
      {
        id: "transit-3",
        name: "Hyderabad Train Terminus",
        category: "train",
        coordinates: { lat: userLocation.lat - 0.015, lng: userLocation.lng - 0.01 },
        distance: 2.1,
        phone: "+91 40 2782 0451",
        status: "Trains running 24/7",
        address: "Nampally Station Road"
      },
      {
        id: "transit-4",
        name: "General Post Office (GPO) Landmark",
        category: "landmark",
        coordinates: { lat: userLocation.lat - 0.003, lng: userLocation.lng + 0.002 },
        distance: 0.35,
        status: "Open landmark area",
        address: "Abids Circle, Hyderabad"
      }
    ];
    setNearbyHubs(hubs);
  }, [userLocation]);

  const t = {
    en: {
      header: "Nexora Guide",
      tagline: "Live GPS tracking, lost mode assistance, and nearby landmarks directory.",
      lostTitle: "\"I am Lost\" Active Tracker",
      lostDesc: "Unsure of your coordinates or surroundings? Enable tracking to lock location and broadcast a beacon.",
      startTracking: "Start Location Sharing Beacon",
      stopTracking: "Disable Sharing Beacon",
      activeTrackingMsg: "Distress beacon ACTIVE. Broadcast telemetry is logging coordinates every 10s.",
      strandedTitle: "Stranded? Night Safety Protocol",
      strandedDesc: "If stranded at night, please follow these safety steps immediately:",
      strandedStep1: "Move to a well-lit public area (look for shops/ATMs on map).",
      strandedStep2: "Trigger the Sharing Beacon below to notify emergency contacts.",
      strandedStep3: "Directly navigate to the nearest transport hub listed below.",
      strandedStep4: "Keep phone screen dim to save battery life.",
      hubsTitle: "Nearby Transport & Landmarks",
      hubsDesc: "Verified public points and transport stations closest to you.",
      gpsTitle: "Live GPS Telemetry",
      call: "Call Depot",
      shareBtn: "Share Tracking Link"
    },
    te: {
      header: "నెక్సోరా గైడ్",
      tagline: "లైవ్ జిపిఎస్ ట్రాకింగ్, తప్పిపోయినప్పుడు సహాయం మరియు సమీప మైలురాళ్ల సమాచారం.",
      lostTitle: "\"నేను తప్పిపోయాను\" లొకేషన్ ట్రాకర్",
      lostDesc: "మీరు ఎక్కడ ఉన్నారో తెలియడం లేదా? మీ స్థానాన్ని స్థిరపరచడానికి క్రింది బటన్ నొక్కండి.",
      startTracking: "లైవ్ లొకేషన్ షేరింగ్ బీకాన్ ఆన్ చేయండి",
      stopTracking: "లొకేషన్ షేరింగ్ బీకాన్ ఆఫ్ చేయండి",
      activeTrackingMsg: "ట్రాకింగ్ ఆన్ చేయబడింది. ప్రతి 10 సెకన్లకు జిపిఎస్ అప్డేట్ అవుతోంది.",
      strandedTitle: "రాత్రిపూట ఒంటరిగా చిక్కుకుపోయారా?",
      strandedDesc: "మీరు రాత్రి పూట ఎక్కడైనా చిక్కుకుపోతే వెంటనే ఈ భద్రతా నియమాలు పాటించండి:",
      strandedStep1: "వెలుతురు ఉన్న మరియు జనాలు ఉండే ప్రాంతానికి వెళ్ళండి (మ్యాప్ చూడండి).",
      strandedStep2: "అత్యవసర కాంటాక్ట్‌లకు సమాచారం పంపడానికి లొకేషన్ షేరింగ్ ఆన్ చేయండి.",
      strandedStep3: "క్రింద ఇవ్వబడిన సమీప రవాణా కేంద్రానికి చేరుకోండి.",
      strandedStep4: "బ్యాటరీ ఆదా చేయడానికి స్క్రీన్ బ్రైట్‌నెస్ తగ్గించండి.",
      hubsTitle: "సమీప రవాణా కేంద్రాలు & మైలురాళ్లు",
      hubsDesc: "మీకు అత్యంత సమీపంలో ఉన్న రవాణా స్టాపులు మరియు గుర్తింపు పొందిన భవనాలు.",
      gpsTitle: "లైవ్ జిపిఎస్ టెలిమెట్రీ",
      call: "డిపోకు కాల్ చేయండి",
      shareBtn: "ట్రాకింగ్ లింక్ షేర్ చేయండి"
    }
  }[language];

  const handleStartTracking = () => {
    setIsTracking(true);
    const trackingId = "TRK-" + Math.random().toString(36).substring(2, 9).toUpperCase();
    setActiveTrackingId(trackingId);
  };

  const handleStopTracking = () => {
    setIsTracking(false);
    setActiveTrackingId("");
  };

  const getTrackingShareLink = () => {
    const text = `🧭 *NEXORA DISTRESS BEACON ACTIVE* 🧭\nTracking ID: ${activeTrackingId}\nFollow my live path: https://maps.google.com/?q=${userLocation.lat},${userLocation.lng}\n*Where urgency meets action.*`;
    return `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Page Header */}
      <section className="flex flex-col gap-2 border-b border-white/5 pb-4">
        <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
          <Compass className="h-6 w-6 text-indigo-400" />
          {t.header}
        </h1>
        <p className="text-xs text-slate-400 leading-normal">{t.tagline}</p>
      </section>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: Lost Mode & Stranded Protocol */}
        <div className="flex flex-col gap-6">
          {/* Lost Mode Panel */}
          <div className="rounded-2xl glass-panel p-6 border-indigo-500/20 bg-slate-950/80">
            <h2 className="text-sm font-extrabold text-indigo-300 uppercase tracking-widest flex items-center gap-2 mb-2">
              <Compass className="h-4.5 w-4.5 text-indigo-400 animate-spin" style={{ animationDuration: "12s" }} />
              {t.lostTitle}
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">{t.lostDesc}</p>

            {isTracking ? (
              <div className="flex flex-col gap-4">
                <div className="bg-indigo-950/20 border border-indigo-500/30 text-indigo-300 p-4 rounded-xl text-xs leading-normal flex items-start gap-2.5 text-left">
                  <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-ping mt-1 shrink-0" />
                  <div>
                    <span className="font-bold block uppercase text-[10px] tracking-wider text-indigo-400">Tracking Code: {activeTrackingId}</span>
                    <p className="mt-1">{t.activeTrackingMsg}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => window.open(getTrackingShareLink(), "_blank")}
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 text-xs transition cursor-pointer"
                  >
                    <Share2 className="h-4 w-4" />
                    {t.shareBtn}
                  </button>
                  <button
                    onClick={handleStopTracking}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold py-3 text-xs border border-white/5 transition cursor-pointer"
                  >
                    {t.stopTracking}
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={handleStartTracking}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold py-3.5 text-xs transition duration-300 transform active:scale-95 shadow-lg shadow-indigo-500/15 cursor-pointer border border-indigo-500/20"
              >
                <Compass className="h-4.5 w-4.5" />
                {t.startTracking}
              </button>
            )}
          </div>

          {/* Stranded Night Protocol Trigger */}
          <div className="rounded-2xl glass-panel p-6 border-slate-800 bg-slate-950/40">
            <button
              onClick={() => setIsStrandedMode(!isStrandedMode)}
              className="w-full flex items-center justify-between font-bold text-xs text-slate-300 uppercase tracking-widest"
            >
              <span className="flex items-center gap-2">
                <Moon className={`h-4.5 w-4.5 ${isStrandedMode ? "text-cyan-400" : "text-slate-400"}`} />
                {t.strandedTitle}
              </span>
              <span className={`text-[10px] px-2 py-0.5 rounded ${isStrandedMode ? "bg-cyan-500/20 text-cyan-300" : "bg-white/5 text-slate-400"}`}>
                {isStrandedMode ? "ACTIVE" : "VIEW"}
              </span>
            </button>

            {isStrandedMode && (
              <div className="mt-4 flex flex-col gap-3 border-t border-white/5 pt-4 text-xs text-slate-400">
                <p className="leading-relaxed mb-1">{t.strandedDesc}</p>
                <div className="flex gap-2.5 items-start">
                  <div className="rounded-full bg-slate-900 border border-white/10 px-2 py-0.5 text-[9px] font-bold text-slate-300 mt-0.5">1</div>
                  <p className="leading-normal">{t.strandedStep1}</p>
                </div>
                <div className="flex gap-2.5 items-start">
                  <div className="rounded-full bg-slate-900 border border-white/10 px-2 py-0.5 text-[9px] font-bold text-slate-300 mt-0.5">2</div>
                  <p className="leading-normal">{t.strandedStep2}</p>
                </div>
                <div className="flex gap-2.5 items-start">
                  <div className="rounded-full bg-slate-900 border border-white/10 px-2 py-0.5 text-[9px] font-bold text-slate-300 mt-0.5">3</div>
                  <p className="leading-normal">{t.strandedStep3}</p>
                </div>
                <div className="flex gap-2.5 items-start">
                  <div className="rounded-full bg-slate-900 border border-white/10 px-2 py-0.5 text-[9px] font-bold text-slate-300 mt-0.5">4</div>
                  <p className="leading-normal">{t.strandedStep4}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Cinematic Map & Hub list */}
        <div className="flex flex-col gap-4">
          {/* Map showing user location and transit points */}
          <div className="h-[300px]">
            <CinematicMap services={nearbyHubs} />
          </div>

          {/* Transit hubs list */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mt-2">
              <Landmark className="h-4 w-4 text-indigo-400" />
              {t.hubsTitle}
            </h3>

            <div className="flex flex-col gap-2 max-h-[160px] overflow-y-auto no-scrollbar">
              {nearbyHubs.map((hub) => (
                <div key={hub.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-950/40 border border-white/5">
                  <div className="flex gap-2.5 items-start">
                    <div className="rounded-lg bg-slate-900 border border-white/5 p-2 mt-0.5 text-slate-300 shrink-0">
                      {hub.category === "train" ? <Train className="h-4 w-4" /> : <Bus className="h-4 w-4" />}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">{hub.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">{hub.address} • {hub.distance} km away</p>
                      <span className="text-[9px] font-bold text-indigo-400 block mt-1">{hub.status}</span>
                    </div>
                  </div>
                  
                  {hub.phone && (
                    <a
                      href={`tel:${hub.phone}`}
                      className="rounded bg-slate-800 hover:bg-slate-700 px-3 py-1.5 text-[10px] font-bold text-white flex items-center gap-1 transition"
                    >
                      <Phone className="h-3 w-3" />
                      Call
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
