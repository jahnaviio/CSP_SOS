"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { 
  HeartPulse, Car, Shield, Compass, FileText, Bell, AlertTriangle, 
  MapPin, Phone, CheckCircle2, ChevronRight, Settings, Radio
} from "lucide-react";
import { useApp } from "@/context/AppContext";

// Load CinematicMap dynamically to prevent SSR failures
const CinematicMap = dynamic(() => import("@/components/CinematicMap"), { ssr: false });

export default function HomeDashboard() {
  const router = useRouter();
  const { language, userLocation, alerts, triggerSos, activeSos } = useApp();
  const [nearbyServices, setNearbyServices] = useState<any[]>([]);
  const [selectedService, setSelectedService] = useState<any | null>(null);

  // Load nearby services centered around user GPS coordinates
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch(`/api/nearby-services?lat=${userLocation.lat}&lng=${userLocation.lng}`);
        const data = await res.json();
        if (data.success) {
          setNearbyServices(data.data);
        }
      } catch (err) {
        console.error("Failed to load map services for dashboard", err);
      }
    };
    fetchServices();
  }, [userLocation]);

  const t = {
    en: {
      heroHeading: "Where urgency meets action.",
      heroSubheading: "Nexora connects you instantly to emergency response teams, safe zones, vehicle support, and civic authorities.",
      sosBtn: "Activate Emergency SOS",
      sosTriggered: "SOS Emergency Activated",
      autoAidTitle: "AutoAid Rescue",
      autoAidDesc: "Short of fuel, flat tyre, or mechanical breakdown? Call nearby help.",
      shieldTitle: "Personal Shield",
      shieldDesc: "Harassment tracking, night safety zones, and police coordination.",
      civicTitle: "CivicLink",
      civicDesc: "File public issues, road damages, and street safety complaints.",
      mapHeading: "Live Safety Map Grid",
      mapSubheading: "Showing verified safe zones, police stations, 24/7 pharmacies, and emergency services closest to you.",
      listTab: "Essential Directory",
      mapTab: "Interactive Map",
      alertFeed: "Active Watch Feed",
      alertViewAll: "View All Warnings",
      callSupport: "Call Helpline",
      distance: "away"
    },
    te: {
      heroHeading: "అత్యవసర సమయంలో అండగా.",
      heroSubheading: "నెక్సోరా మిమ్మల్ని అత్యవసర బృందాలు, సురక్షిత ప్రాంతాలు, వాహన సహాయం మరియు మున్సిపల్ అధికారులతో తక్షణమే కనెక్ట్ చేస్తుంది.",
      sosBtn: "అత్యవసర SOS ని యాక్టివేట్ చేయండి",
      sosTriggered: "SOS అత్యవసర సక్రియం చేయబడింది",
      autoAidTitle: "ఆటోఎయిడ్ రెస్క్యూ",
      autoAidDesc: "ఇంధనం కొరత, ఫ్లాట్ టైర్ లేదా మెకానికల్ సహాయం? వెంటనే కనెక్ట్ అవ్వండి.",
      shieldTitle: "పర్సనల్ షీల్డ్",
      shieldDesc: "భద్రతా రక్షణ, రాత్రిపూట సురక్షిత జోన్లు మరియు పోలీస్ సమన్వయం.",
      civicTitle: "సివిక్ లింక్",
      civicDesc: "రోడ్ల నష్టం, వ్యర్థాల సమస్యలు మరియు వీధి భద్రతపై ఫిర్యాదులు.",
      mapHeading: "లైవ్ సేఫ్టీ మ్యాప్ గ్రిడ్",
      mapSubheading: "మీకు అత్యంత సమీపంలో ఉన్న సురక్షిత ప్రాంతాలు, పోలీస్ స్టేషన్లు, మరియు 24/7 సేవలు ఇక్కడ చూడండి.",
      listTab: "ముఖ్యమైన డైరెక్టరీ",
      mapTab: "ఇంటరాక్టివ్ మ్యాప్",
      alertFeed: "యాక్టివ్ వాచ్ ఫీడ్",
      alertViewAll: "అన్ని హెచ్చరికలు",
      callSupport: "హెల్ప్‌లైన్ కాల్",
      distance: "దూరంలో"
    }
  }[language];

  // Quick Action cards
  const quickActions = [
    {
      title: t.autoAidTitle,
      desc: t.autoAidDesc,
      icon: Car,
      color: "from-indigo-600 to-blue-700",
      accent: "indigo",
      path: "/autoaid"
    },
    {
      title: t.shieldTitle,
      desc: t.shieldDesc,
      icon: Shield,
      color: "from-cyan-600 to-teal-700",
      accent: "cyan",
      path: "/shield"
    },
    {
      title: t.civicTitle,
      desc: t.civicDesc,
      icon: FileText,
      color: "from-emerald-600 to-green-700",
      accent: "emerald",
      path: "/civiclink"
    }
  ];

  return (
    <div className="flex flex-col gap-10">
      {/* 1. Hero First Section (Cinematic Design) */}
      <section className="relative overflow-hidden rounded-2xl glass-panel p-8 sm:p-12 shadow-2xl flex flex-col items-center text-center">
        {/* Subtle Ambient Background lights */}
        <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-red-500/10 blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-indigo-500/10 blur-[80px] pointer-events-none" />

        <div className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-1.5 text-xs font-bold text-slate-300 tracking-wide mb-6">
          <span className="flex h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
          NEXORA SAFETY CONNECT ACTIVE
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white max-w-2xl leading-[1.1] mb-4">
          {t.heroHeading}
        </h1>
        <p className="text-sm sm:text-base text-slate-400 max-w-xl leading-relaxed mb-8">
          {t.heroSubheading}
        </p>

        {/* Cinematic Primary SOS trigger */}
        <div className="relative group z-10">
          <div className="absolute inset-0 bg-red-600 rounded-full blur-xl opacity-40 group-hover:opacity-60 transition duration-300 animate-pulse" />
          <button
            onClick={() => triggerSos("medical").then(() => router.push("/sos-active"))}
            className="relative flex items-center gap-3 rounded-full bg-red-600 px-8 py-4 text-sm font-bold text-white shadow-xl cursor-pointer hover:bg-red-500 transition duration-300 transform active:scale-95 border border-red-500/30"
          >
            <HeartPulse className="h-5 w-5 animate-pulse" />
            {activeSos ? t.sosTriggered : t.sosBtn}
          </button>
        </div>
      </section>

      {/* 2. Live Alerts Strip (Nexora Watch Feed) */}
      {alerts.length > 0 && (
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
              <Bell className="h-3.5 w-3.5 text-indigo-400" />
              {t.alertFeed}
            </h2>
            <button 
              onClick={() => router.push("/watch")} 
              className="text-[11px] font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-0.5 cursor-pointer"
            >
              {t.alertViewAll}
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {alerts.slice(0, 2).map((alert) => (
              <div 
                key={alert.id || alert._id}
                onClick={() => router.push("/watch")}
                className="flex items-start gap-3 rounded-xl glass-card p-4 cursor-pointer"
              >
                <div className={`rounded-lg p-2 mt-0.5 shrink-0 ${
                  alert.severity === "high" || alert.severity === "critical"
                    ? "bg-red-500/10 text-red-400 border border-red-500/20"
                    : "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                }`}>
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div className="overflow-hidden">
                  <h3 className="text-xs font-bold text-slate-200 truncate">{alert.title}</h3>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-1 leading-normal">{alert.message}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Quick Action Modules (Story-Driven panels, not a grid) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quickActions.map((action, idx) => (
          <div 
            key={idx}
            onClick={() => router.push(action.path)}
            className="group relative overflow-hidden rounded-2xl glass-panel p-6 shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer flex flex-col justify-between"
          >
            {/* Hover subtle glow */}
            <div className={`absolute -right-10 -bottom-10 h-28 w-28 rounded-full bg-${action.accent}-500/5 group-hover:bg-${action.accent}-500/10 blur-xl transition`} />

            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 border border-white/5 text-slate-200 group-hover:scale-110 transition duration-300">
                <action.icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-white mt-4 flex items-center gap-1">
                {action.title}
                <ChevronRight className="h-4 w-4 text-slate-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition duration-300" />
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mt-2">{action.desc}</p>
            </div>
            
            <div className="mt-6 flex items-center text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              Access Module
            </div>
          </div>
        ))}
      </section>

      {/* 4. Live Map Grid Section (Cinematic Full-Width with Side Directory) */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight">{t.mapHeading}</h2>
          <p className="text-xs text-slate-400 mt-1 leading-normal">{t.mapSubheading}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[450px]">
          {/* Map Frame */}
          <div className="lg:col-span-2 h-full">
            <CinematicMap 
              services={nearbyServices} 
              onSelectService={(service) => setSelectedService(service)}
            />
          </div>

          {/* Map Sidebar: Services Directory */}
          <div className="bg-slate-950/40 rounded-xl border border-white/5 overflow-hidden flex flex-col h-full">
            <div className="p-4 border-b border-white/5 font-semibold text-xs text-slate-300 uppercase tracking-widest bg-slate-900/30 flex items-center gap-2">
              <MapPin className="h-4 w-4 text-red-500" />
              {t.listTab}
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-2 flex flex-col gap-2">
              {nearbyServices.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full p-4 text-center text-slate-500">
                  <Settings className="h-8 w-8 animate-spin text-slate-600 mb-2" />
                  <p className="text-xs">Locating safe zones...</p>
                </div>
              ) : (
                nearbyServices.slice(0, 5).map((service) => {
                  const isSelected = selectedService?.id === service.id;
                  return (
                    <div 
                      key={service.id || service._id}
                      onClick={() => setSelectedService(service)}
                      className={`p-3 rounded-lg border cursor-pointer transition ${
                        isSelected 
                          ? "bg-red-500/10 border-red-500/35" 
                          : "bg-white/5 border-transparent hover:bg-white/10"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-bold text-slate-200 leading-tight">{service.name}</h4>
                        <span className="text-[10px] font-bold text-indigo-400 shrink-0 whitespace-nowrap">
                          {service.distance} km {t.distance}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1 line-clamp-1 leading-normal">{service.address}</p>
                      
                      <div className="flex items-center justify-between mt-2.5">
                        <span className="text-[10px] font-medium text-emerald-400">{service.status}</span>
                        {service.phone && (
                          <a 
                            href={`tel:${service.phone}`}
                            onClick={(e) => e.stopPropagation()}
                            className="rounded bg-slate-800 hover:bg-slate-700 px-2 py-1 text-[9px] font-bold text-white flex items-center gap-1 transition"
                          >
                            <Phone className="h-2.5 w-2.5" />
                            {t.callSupport}
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
