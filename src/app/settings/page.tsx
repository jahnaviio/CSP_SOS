"use client";

import React, { useState } from "react";
import { 
  Settings, Languages, Moon, Sun, Wifi, WifiOff, RefreshCw, 
  Trash2, Database, ShieldAlert, CheckCircle, Info
} from "lucide-react";
import { useApp, Language, Theme } from "@/context/AppContext";

export default function SettingsPage() {
  const { 
    language, setLanguage, theme, setTheme, offlineMode, setOfflineMode,
    userLocation
  } = useApp();

  const [dbStatus, setDbStatus] = useState<string | null>(null);

  const t = {
    en: {
      header: "Nexora Settings",
      tagline: "Manage theme settings, local databases, and multilingual options.",
      langHeader: "Language Selection",
      langDesc: "Choose your primary interface language. SOS templates will be formatted accordingly.",
      themeHeader: "Visual Themes",
      themeDesc: "Adjust themes for night operations or low visibility rescue tasks.",
      offlineHeader: "Network Sync Simulator",
      offlineDesc: "Simulate offline-state behavior. Active actions will be queued and synced when toggled back online.",
      offlineBtnOn: "Simulate Connection Loss (Offline)",
      offlineBtnOff: "Restore Online Connection",
      dbHeader: "Diagnostic & Local Storage Cache",
      dbDesc: "Clear local SOS triggers, cached alerts, and diagnostics database.",
      clearCache: "Clear Cache & Flush DB",
      seedDb: "Seed Mock Services",
      dbStatusSuccess: "Diagnostics Cache Cleared",
      dbStatusSeeded: "Default local mock databases loaded",
      gpsInfo: "Device GPS Status",
      lat: "Latitude",
      lng: "Longitude text",
      accuracy: "High Accuracy Lock"
    },
    te: {
      header: "నెక్సోరా సెట్టింగ్స్",
      tagline: "భాష, థీమ్, ఆఫ్‌లైన్ మరియు డేటాబేస్ సెట్టింగులను నిర్వహించండి.",
      langHeader: "భాష ఎంపిక (Language)",
      langDesc: "మీరు ఉపయోగించాలనుకుంటున్న భాషను ఎంచుకోండి. ఎస్.ఓ.ఎస్ టెంప్లేట్లు కూడా మారతాయి.",
      themeHeader: "డిస్ప్లే థీమ్స్",
      themeDesc: "రాత్రిపూట భద్రత మరియు స్పష్టత కొరకు థీమ్‌ను మార్చుకోండి.",
      offlineHeader: "నెట్‌వర్క్ సింక్ సిమ్యులేటర్",
      offlineDesc: "ఇంటర్నెట్ లేనట్లుగా సిమ్యులేట్ చేయండి. ఆఫ్‌లైన్ లో సబ్మిట్ చేసిన ఫిర్యాదులు నెట్‌వర్క్ రాగానే సింక్ అవుతాయి.",
      offlineBtnOn: "ఆఫ్‌లైన్ మోడ్ ఆన్ చేయండి",
      offlineBtnOff: "ఆన్‌లైన్ మోడ్ పునరుద్ధరించండి",
      dbHeader: "లోకల్ స్టోరేజ్ & కాష్ డయాగ్నస్టిక్స్",
      dbDesc: "లోకల్ లో స్టోర్ అయిన ఎస్.ఓ.ఎస్ మరియు సమాచారాన్ని ఇక్కడ డిలీట్ చేయవచ్చు.",
      clearCache: "కాష్ క్లియర్ చేయండి",
      seedDb: "డేటాను లోడ్ చేయండి",
      dbStatusSuccess: "కాష్ విజయవంతంగా క్లియర్ చేయబడింది",
      dbStatusSeeded: "డీఫాల్ట్ డేటా లోడ్ చేయబడింది",
      gpsInfo: "డివైస్ GPS సమాచారం",
      lat: "అక్షాంశం",
      lng: "రేఖాంశం",
      accuracy: "హై క్వాలిటీ సిగ్నల్ లాక్"
    }
  }[language];

  const handleClearCache = () => {
    localStorage.removeItem("nexora_last_coords");
    localStorage.removeItem("nexora_alerts");
    localStorage.removeItem("nexora_sync_queue");
    setDbStatus(t.dbStatusSuccess);
    setTimeout(() => setDbStatus(null), 3000);
  };

  const handleSeedDb = async () => {
    // Dispatch a dummy warning to test
    if (!offlineMode) {
      try {
        await fetch("/api/alerts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: "Simulated Safety Broadcast",
            message: "Emergency broadcast signal received. Civil defense forces active.",
            category: "safety",
            severity: "low",
            isGlobal: true
          })
        });
        setDbStatus(t.dbStatusSeeded);
        setTimeout(() => setDbStatus(null), 3000);
      } catch (e) {
        console.error(e);
      }
    } else {
      alert("Please restore online connection first to seed backend alerts.");
    }
  };

  return (
    <div className="flex flex-col gap-8 max-w-2xl">
      {/* Page Header */}
      <section className="flex flex-col gap-2 border-b border-white/5 pb-4">
        <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
          <Settings className="h-6 w-6 text-slate-300" />
          {t.header}
        </h1>
        <p className="text-xs text-slate-400 leading-normal">{t.tagline}</p>
      </section>

      {/* 1. Language Toggle */}
      <div className="rounded-2xl glass-panel p-6 border-white/5 flex flex-col gap-4">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Languages className="h-4.5 w-4.5 text-indigo-400" />
            {t.langHeader}
          </h3>
          <p className="text-xs text-slate-400 mt-1 leading-normal">{t.langDesc}</p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setLanguage("en")}
            className={`flex-1 rounded-xl py-3 text-xs font-bold transition cursor-pointer border ${
              language === "en" 
                ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/10" 
                : "bg-slate-900 border-transparent text-slate-400 hover:bg-slate-800"
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage("te")}
            className={`flex-1 rounded-xl py-3 text-xs font-bold transition cursor-pointer border ${
              language === "te" 
                ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/10" 
                : "bg-slate-900 border-transparent text-slate-400 hover:bg-slate-800"
            }`}
          >
            తెలుగు (Telugu)
          </button>
        </div>
      </div>

      {/* 2. Theme Toggle */}
      <div className="rounded-2xl glass-panel p-6 border-white/5 flex flex-col gap-4">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Moon className="h-4.5 w-4.5 text-indigo-400" />
            {t.themeHeader}
          </h3>
          <p className="text-xs text-slate-400 mt-1 leading-normal">{t.themeDesc}</p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setTheme("dark")}
            className={`flex-1 rounded-xl py-3 text-xs font-bold transition cursor-pointer border ${
              theme === "dark" 
                ? "bg-indigo-600 border-indigo-500 text-white shadow-lg" 
                : "bg-slate-900 border-transparent text-slate-400 hover:bg-slate-800"
            }`}
          >
            Sleek Dark Mode
          </button>
          <button
            onClick={() => setTheme("contrast")}
            className={`flex-1 rounded-xl py-3 text-xs font-bold transition cursor-pointer border ${
              theme === "contrast" 
                ? "bg-indigo-600 border-indigo-500 text-white shadow-lg" 
                : "bg-slate-900 border-transparent text-slate-400 hover:bg-slate-800"
            }`}
          >
            Night High-Contrast Mode
          </button>
        </div>
      </div>

      {/* 3. Offline Mode Simulator */}
      <div className="rounded-2xl glass-panel p-6 border-white/5 flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Wifi className="h-4.5 w-4.5 text-indigo-400" />
              {t.offlineHeader}
            </h3>
            <p className="text-xs text-slate-400 mt-1 leading-normal">{t.offlineDesc}</p>
          </div>
          <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded ${
            offlineMode ? "bg-amber-500/20 text-amber-300" : "bg-emerald-500/20 text-emerald-300"
          }`}>
            {offlineMode ? "Offline Active" : "Online Active"}
          </span>
        </div>

        <button
          onClick={() => setOfflineMode(!offlineMode)}
          className={`w-full flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-extrabold transition cursor-pointer border ${
            offlineMode 
              ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-400 hover:bg-emerald-950/40" 
              : "bg-amber-950/20 border-amber-500/40 text-amber-400 hover:bg-amber-950/40"
          }`}
        >
          {offlineMode ? <Wifi className="h-4.5 w-4.5" /> : <WifiOff className="h-4.5 w-4.5" />}
          {offlineMode ? t.offlineBtnOff : t.offlineBtnOn}
        </button>
      </div>

      {/* 4. GPS info card */}
      <div className="rounded-2xl glass-panel p-6 border-white/5 flex flex-col gap-3 text-xs text-slate-400">
        <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2 border-b border-white/5 pb-2">
          <Database className="h-4.5 w-4.5 text-indigo-400" />
          {t.gpsInfo}
        </h4>
        <div className="grid grid-cols-2 gap-2 mt-1">
          <div>
            <span className="text-[10px] text-slate-400">{t.lat}</span>
            <p className="font-mono text-slate-200 mt-0.5">{userLocation.lat.toFixed(5)}</p>
          </div>
          <div>
            <span className="text-[10px] text-slate-400">{t.lng}</span>
            <p className="font-mono text-slate-200 mt-0.5">{userLocation.lng.toFixed(5)}</p>
          </div>
          <div className="col-span-2 text-[10px] text-indigo-400 font-bold flex items-center gap-1.5 mt-2">
            <CheckCircle className="h-3.5 w-3.5" />
            {t.accuracy}
          </div>
        </div>
      </div>

      {/* 5. Diagnostics */}
      <div className="rounded-2xl glass-panel p-6 border-white/5 flex flex-col gap-4">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Database className="h-4.5 w-4.5 text-indigo-400" />
            {t.dbHeader}
          </h3>
          <p className="text-xs text-slate-400 mt-1 leading-normal">{t.dbDesc}</p>
        </div>

        {dbStatus && (
          <div className="bg-slate-900 border border-white/5 text-emerald-400 p-3 rounded-lg text-xs leading-normal flex items-center gap-2 font-medium">
            <CheckCircle className="h-4 w-4" />
            {dbStatus}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleClearCache}
            className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-slate-900 border border-white/5 hover:bg-slate-800 text-slate-300 font-bold py-3 text-xs transition cursor-pointer"
          >
            <Trash2 className="h-4 w-4 text-red-400" />
            {t.clearCache}
          </button>
          <button
            onClick={handleSeedDb}
            className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-indigo-950/20 border border-indigo-500/20 hover:bg-indigo-950/40 text-indigo-300 font-bold py-3 text-xs transition cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" />
            {t.seedDb}
          </button>
        </div>
      </div>
    </div>
  );
}
