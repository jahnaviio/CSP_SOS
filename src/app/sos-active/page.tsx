"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  HeartPulse, ShieldAlert, PhoneCall, Check, Share2, 
  MapPin, X, ArrowLeft, Send, MessageSquare 
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function SosActivePage() {
  const router = useRouter();
  const { activeSos, cancelSos, sosDetails, userLocation, language } = useApp();
  const [countdown, setCountdown] = useState(5);
  const [dispatcherEta, setDispatcherEta] = useState(12);

  // If SOS was cancelled or not active, redirect to home
  useEffect(() => {
    if (!activeSos) {
      router.push("/");
    }
  }, [activeSos, router]);

  // Countdown timer for automatic telemetry lock
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const t = {
    en: {
      alertTitle: "NEXORA EMERGENCY DISPATCH",
      activated: "Emergency Beacon Activated",
      autoLock: "Locking telemetry in",
      locked: "Telemetry Secured & Broadcasting",
      beaconActive: "Distress beacon actively transmitting location telemetry to regional dispatch centers.",
      location: "Your GPS Telemetry",
      type: "Emergency Type",
      phone: "Hotline",
      cancel: "Cancel distress beacon",
      whatsapp: "Share Beacon via WhatsApp",
      sms: "Share Beacon via SMS",
      call: "Direct SOS Call",
      dispatched: "Rescuers Dispatched",
      dispatchEta: "ETA to Location",
      minutes: "minutes"
    },
    te: {
      alertTitle: "నెక్సోరా ఎమర్జెన్సీ డిస్పాచ్",
      activated: "అత్యవసర బీకాన్ యాక్టివేట్ చేయబడింది",
      autoLock: "టెలిమెట్రీ లాక్ చేయబడుతోంది",
      locked: "టెలిమెట్రీ రక్షించబడింది & ప్రసారం చేయబడుతోంది",
      beaconActive: "స్థానిక అత్యవసర కేంద్రాలకు లైవ్ లొకేషన్ పంపబడుతోంది.",
      location: "మీ GPS టెలిమెట్రీ",
      type: "అత్యవసర రకం",
      phone: "హాట్‌లైన్",
      cancel: "అత్యవసర సేవను రద్దు చేయండి",
      whatsapp: "వాట్సాప్ ద్వారా షేర్ చేయండి",
      sms: "SMS ద్వారా షేర్ చేయండి",
      call: "నేరుగా SOS కాల్ చేయండి",
      dispatched: "రక్షకులు బయలుదేరారు",
      dispatchEta: "చేరుకునే సమయం",
      minutes: "నిమిషాలు"
    }
  }[language];

  if (!activeSos) return null;

  const getWhatsAppLink = () => {
    const text = `🚨 *NEXORA DISTRESS BEACON ACTIVE* 🚨\nType: ${activeSos.toUpperCase()}\nLocation: https://maps.google.com/?q=${userLocation.lat},${userLocation.lng}\nCoordinates: ${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}\n*Urgency Meets Action.*`;
    return `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
  };

  const getSmsLink = () => {
    const text = `NEXORA SOS: ${activeSos.toUpperCase()} triggered. My location: https://maps.google.com/?q=${userLocation.lat},${userLocation.lng}`;
    return `sms:+919110022200?body=${encodeURIComponent(text)}`;
  };

  return (
    <div className="relative min-h-[calc(100vh-140px)] flex flex-col items-center justify-center p-4">
      {/* Heavy Crimson Heartbeat Ambient Glow */}
      <div className="absolute inset-0 bg-red-950/20 backdrop-blur-sm z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[350px] w-[350px] rounded-full bg-red-600/10 blur-[100px] z-0 animate-pulse" />

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-lg rounded-2xl glass-panel-heavy p-6 sm:p-8 shadow-2xl text-center border-red-500/25 bg-slate-950/90">
        
        {/* Pulsating emergency radar */}
        <div className="flex justify-center mb-6">
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-red-950/30 border border-red-500/30 shadow-red-500/10 shadow-2xl animate-sos-pulse">
            <HeartPulse className="h-12 w-12 text-red-500 animate-pulse" />
          </div>
        </div>

        {/* Dispatch Title & Telemetry Countdown */}
        <h2 className="text-xs font-black uppercase tracking-widest text-red-400">{t.alertTitle}</h2>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">{t.activated}</h1>
        
        <p className="text-slate-400 text-xs mt-3 max-w-sm mx-auto leading-relaxed">
          {t.beaconActive}
        </p>

        {/* Lock indicator */}
        <div className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 border border-white/5 px-4 py-1 text-[11px] font-bold text-slate-300">
          <span className="h-2 w-2 rounded-full bg-red-500 animate-ping" />
          {countdown > 0 ? `${t.autoLock} ${countdown}s...` : t.locked}
        </div>

        {/* Dynamic Dispatcher ETA card */}
        <div className="mt-6 grid grid-cols-2 gap-3 bg-red-950/15 border border-red-500/10 rounded-xl p-4 text-left">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-red-400">{t.dispatched}</span>
            <p className="text-sm font-extrabold text-white mt-0.5">Rapid Rescue 1</p>
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-red-400">{t.dispatchEta}</span>
            <p className="text-sm font-extrabold text-white mt-0.5">{dispatcherEta} {t.minutes}</p>
          </div>
        </div>

        {/* Telemetry data box */}
        <div className="mt-4 rounded-xl bg-slate-900/60 border border-white/5 p-4 text-left">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5 mb-2.5">
            <MapPin className="h-3.5 w-3.5 text-red-500" />
            {t.location}
          </h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 font-medium">Latitude</span>
              <p className="font-mono text-slate-200 mt-0.5">{userLocation.lat.toFixed(5)}</p>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-medium">Longitude</span>
              <p className="font-mono text-slate-200 mt-0.5">{userLocation.lng.toFixed(5)}</p>
            </div>
            <div className="col-span-2 mt-2 pt-2 border-t border-white/5">
              <span className="text-[10px] text-slate-400 font-medium">{t.type}</span>
              <p className="text-slate-200 mt-0.5 font-bold uppercase tracking-wider flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                {activeSos} Mode
              </p>
            </div>
          </div>
        </div>

        {/* Distress sharing panel */}
        <div className="mt-6 flex flex-col gap-3">
          <button
            onClick={() => window.open(getWhatsAppLink(), "_blank")}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 hover:bg-green-500 py-3 text-xs font-extrabold text-white cursor-pointer transition"
          >
            <MessageSquare className="h-4.5 w-4.5" />
            {t.whatsapp}
          </button>
          
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => window.open(getSmsLink(), "_self")}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 py-3 text-xs font-bold text-slate-200 cursor-pointer border border-white/5 transition"
            >
              <Send className="h-4 w-4" />
              {t.sms}
            </button>
            <a
              href="tel:+919110022200"
              className="flex items-center justify-center gap-1.5 rounded-xl bg-indigo-900/30 hover:bg-indigo-900/50 py-3 text-xs font-bold text-indigo-300 border border-indigo-500/20 transition text-center"
            >
              <PhoneCall className="h-4 w-4" />
              {t.call}
            </a>
          </div>

          <button
            onClick={() => {
              cancelSos();
              router.push("/");
            }}
            className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 hover:bg-white/5 py-3 text-xs font-bold text-slate-400 cursor-pointer border border-transparent hover:border-white/5 transition"
          >
            <X className="h-4 w-4" />
            {t.cancel}
          </button>
        </div>

      </div>
    </div>
  );
}
