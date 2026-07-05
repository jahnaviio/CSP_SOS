"use client";

import React, { useState } from "react";
import Link from "next/navigation";
import { usePathname, useRouter } from "next/navigation";
import { 
  Home, Shield, Car, Compass, Map, Bell, 
  Settings, Radio, WifiOff, AlertTriangle, AlertCircle, FileText
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { language, theme, offlineMode, alerts, activeSos } = useApp();

  const isLinkActive = (path: string) => pathname === path;

  // Language mappings
  const t = {
    en: {
      brand: "NEXORA",
      tagline: "Where urgency meets action.",
      navHome: "Home",
      navAuto: "AutoAid",
      navShield: "Shield",
      navGuide: "Guide",
      navMap: "Map Grid",
      navCivic: "CivicLink",
      navWatch: "Watch",
      navSettings: "Settings",
      offline: "Offline Mode Enabled - Templates Active",
      emergencyAlert: "Nexora Distress Beacon Triggered!"
    },
    te: {
      brand: "నెక్సోరా",
      tagline: "తక్షణ సహాయం మరియు రక్షణ.",
      navHome: "హోమ్",
      navAuto: "ఆటోఎయిడ్",
      navShield: "షీల్డ్",
      navGuide: "గైడ్",
      navMap: "మ్యాప్ గ్రిడ్",
      navCivic: "సివిక్ లింక్",
      navWatch: "వాచ్",
      navSettings: "సెట్టింగ్స్",
      offline: "ఆఫ్‌లైన్ మోడ్ - టెంప్లేట్లు సిద్ధంగా ఉన్నాయి",
      emergencyAlert: "నెక్సోరా అత్యవసర బీకాన్ యాక్టివేట్ చేయబడింది!"
    }
  }[language];

  // Primary bottom navigation items (mobile-first dock)
  const mainNavItems = [
    { label: t.navHome, path: "/", icon: Home },
    { label: t.navAuto, path: "/autoaid", icon: Car },
    { label: t.navShield, path: "/shield", icon: Shield },
    { label: t.navGuide, path: "/guide", icon: Compass },
    { label: t.navMap, path: "/map", icon: Map }
  ];

  // Secondary header-bar navigation items (for quick switching)
  const secNavItems = [
    { label: t.navCivic, path: "/civiclink", icon: FileText },
    { label: t.navWatch, path: "/watch", icon: Bell },
    { label: t.navSettings, path: "/settings", icon: Settings }
  ];

  // Active top banner alerts (from Nexora Watch)
  const activeAlert = alerts.find(a => a.severity === "high" || a.severity === "critical");

  return (
    <div className={`min-h-screen flex flex-col bg-[#07080b] text-slate-100 ${theme === "contrast" ? "contrast-125" : ""}`}>
      {/* Decorative Blur Background Blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-red-950/10 blur-[120px] animate-ambient-blob" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-950/10 blur-[120px] animate-ambient-blob" style={{ animationDelay: "-5s" }} />
      </div>

      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-slate-950/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl h-16 items-center justify-between px-4 sm:px-6">
          {/* Brand Logo & Tagline */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => router.push("/")}>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-indigo-600 shadow-md shadow-red-500/20">
              <Radio className="h-5 w-5 text-white animate-pulse" />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-widest text-white flex items-center gap-1.5 leading-none">
                {t.brand}
                {offlineMode && (
                  <span className="inline-flex items-center rounded-md bg-amber-500/10 px-1.5 py-0.5 text-[9px] font-medium text-amber-400 border border-amber-500/20">
                    OFFLINE
                  </span>
                )}
              </h1>
              <p className="text-[10px] text-slate-400 font-medium tracking-wide mt-0.5">{t.tagline}</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-5">
            {mainNavItems.map(item => (
              <button
                key={item.path}
                onClick={() => router.push(item.path)}
                className={`text-xs font-semibold tracking-wide transition py-2 px-1 border-b-2 cursor-pointer ${
                  isLinkActive(item.path) 
                    ? "text-red-500 border-red-500" 
                    : "text-slate-300 border-transparent hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Utility icons (Civic, Alerts, Settings) */}
          <div className="flex items-center gap-2">
            {secNavItems.map(item => (
              <button
                key={item.path}
                onClick={() => router.push(item.path)}
                title={item.label}
                className={`relative rounded-xl p-2 cursor-pointer transition ${
                  isLinkActive(item.path)
                    ? "bg-red-500/10 text-red-400 border border-red-500/20"
                    : "bg-white/5 text-slate-400 border border-transparent hover:bg-white/10 hover:text-white"
                }`}
              >
                <item.icon className="h-4.5 w-4.5" />
                {item.path === "/watch" && alerts.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Global Urgent Warnings & Offline bar */}
        {offlineMode && (
          <div className="bg-amber-600/25 border-y border-amber-500/20 text-center py-1 text-[11px] font-semibold text-amber-300 flex items-center justify-center gap-1.5 px-4">
            <WifiOff className="h-3.5 w-3.5" />
            {t.offline}
          </div>
        )}

        {activeSos && pathname !== "/sos-active" && (
          <div 
            onClick={() => router.push("/sos-active")}
            className="bg-red-600/35 border-y border-red-500/30 text-center py-1.5 text-xs font-bold text-red-200 flex items-center justify-center gap-2 px-4 cursor-pointer hover:bg-red-600/45 transition"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            {t.emergencyAlert}
          </div>
        )}

        {!activeSos && activeAlert && (
          <div 
            onClick={() => router.push("/watch")}
            className="bg-indigo-950/40 border-y border-indigo-500/25 text-center py-1 text-[11px] font-semibold text-indigo-300 flex items-center justify-center gap-1.5 px-4 cursor-pointer hover:bg-indigo-950/60 transition"
          >
            <AlertCircle className="h-3.5 w-3.5 text-indigo-400 animate-bounce" />
            <span className="font-bold uppercase tracking-wider text-[9px] bg-indigo-500/20 px-1.5 py-0.5 rounded text-indigo-200">
              {activeAlert.category}
            </span>
            {activeAlert.title}
          </div>
        )}
      </header>

      {/* Main Workspace Container */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6 sm:px-6 pb-28 z-10">
        {children}
      </main>

      {/* Mobile Glassmorphic Bottom Navigation Dock */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/5 bg-slate-950/80 backdrop-blur-lg md:hidden">
        <div className="grid h-16 grid-cols-5 px-2">
          {mainNavItems.map(item => {
            const isActive = isLinkActive(item.path);
            return (
              <button
                key={item.path}
                onClick={() => router.push(item.path)}
                className={`flex flex-col items-center justify-center gap-1 cursor-pointer transition ${
                  isActive ? "text-red-500" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span className="text-[10px] font-bold tracking-tight">{item.label}</span>
              </button>
            );
          })}
        </div>
      </footer>
    </div>
  );
};
