"use client";

import React, { useState, useEffect } from "react";
import { 
  Bell, AlertTriangle, AlertCircle, MapPin, Calendar, Clock, 
  CloudRain, ShieldAlert, Compass, ShieldAlert as WindIcon, Loader2, RefreshCw
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function WatchPage() {
  const { language, alerts, refreshAlerts } = useApp();
  const [activeTab, setActiveTab] = useState<string>("all");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const t = {
    en: {
      header: "Nexora Watch",
      tagline: "Live weather, security alerts, and unsafe route intelligence feed.",
      all: "All Alerts",
      weather: "Weather Alerts",
      safety: "Security Warnings",
      navigation: "Route Delays",
      severityHigh: "CRITICAL ACTION REQUIRED",
      severityMed: "HIGH ALERT ADVISORY",
      severityLow: "STANDARD WARNING",
      refreshBtn: "Refresh Feed",
      empty: "No Active Advisories",
      emptyDesc: "Your sector is currently marked clear. Continue monitoring for local status updates."
    },
    te: {
      header: "నెక్సోరా వాచ్",
      tagline: "వాతావరణ హెచ్చరికలు, భద్రతా సూచనలు మరియు వీధి భద్రత ఫీడ్.",
      all: "అన్ని హెచ్చరికలు",
      weather: "వాతావరణ సూచనలు",
      safety: "భద్రతా హెచ్చరికలు",
      navigation: "రవాణా ఆటంకాలు",
      severityHigh: "అత్యవసర చర్య అవసరం",
      severityMed: "అధిక అప్రమత్తత అవసరం",
      severityLow: "సాధారణ హెచ్చరిక",
      refreshBtn: "అప్‌డేట్ చేయండి",
      empty: "యాక్టివ్ హెచ్చరికలు లేవు",
      emptyDesc: "ప్రస్తుతం మీ ప్రాంతంలో ఎటువంటి ప్రమాదాలు నమోదు కాలేదు."
    }
  }[language];

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refreshAlerts();
    setTimeout(() => setIsRefreshing(false), 800);
  };

  const getAlertIcon = (category: string) => {
    switch (category) {
      case "weather": return CloudRain;
      case "safety": return ShieldAlert;
      case "navigation": return Compass;
      default: return AlertCircle;
    }
  };

  const getAlertColors = (severity: string) => {
    switch (severity) {
      case "critical":
      case "high":
        return {
          bg: "bg-red-500/10 border-red-500/35",
          badge: "bg-red-500/20 text-red-400 border-red-500/30",
          text: "text-red-400",
          iconColor: "text-red-500"
        };
      case "medium":
        return {
          bg: "bg-amber-500/10 border-amber-500/25",
          badge: "bg-amber-500/20 text-amber-400 border-amber-500/20",
          text: "text-amber-400",
          iconColor: "text-amber-500"
        };
      default:
        return {
          bg: "bg-indigo-500/5 border-indigo-500/20",
          badge: "bg-indigo-500/15 text-indigo-400 border-indigo-500/10",
          text: "text-indigo-400",
          iconColor: "text-indigo-400"
        };
    }
  };

  const filteredAlerts = activeTab === "all" 
    ? alerts 
    : alerts.filter(alert => alert.category === activeTab);

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Bell className="h-6 w-6 text-indigo-400" />
            {t.header}
          </h1>
          <p className="text-xs text-slate-400 leading-normal">{t.tagline}</p>
        </div>

        {/* Refresh Feed button */}
        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="self-start sm:self-center flex items-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 px-4 py-2.5 text-xs font-bold text-slate-300 border border-white/5 transition cursor-pointer"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin text-indigo-400" : ""}`} />
          {t.refreshBtn}
        </button>
      </section>

      {/* Category Selection Tabs */}
      <div className="flex gap-2 border-b border-white/5 pb-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab("all")}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
            activeTab === "all" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          {t.all}
        </button>
        <button
          onClick={() => setActiveTab("weather")}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
            activeTab === "weather" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          {t.weather}
        </button>
        <button
          onClick={() => setActiveTab("safety")}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
            activeTab === "safety" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          {t.safety}
        </button>
        <button
          onClick={() => setActiveTab("navigation")}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
            activeTab === "navigation" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          {t.navigation}
        </button>
      </div>

      {/* List items */}
      <div className="flex flex-col gap-4 max-w-2xl">
        {filteredAlerts.length === 0 ? (
          <div className="text-center py-20 rounded-2xl border border-white/5 bg-slate-950/20 p-6 flex flex-col items-center">
            <AlertCircle className="h-10 w-10 text-slate-600 mb-3 animate-bounce" />
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-widest">{t.empty}</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm leading-normal">{t.emptyDesc}</p>
          </div>
        ) : (
          filteredAlerts.map((alert) => {
            const Icon = getAlertIcon(alert.category);
            const theme = getAlertColors(alert.severity);
            const timeString = new Date(alert.timestamp).toLocaleTimeString();
            const dateString = new Date(alert.timestamp).toLocaleDateString();

            return (
              <div 
                key={alert.id || alert._id} 
                className={`rounded-2xl border p-5 flex gap-4 items-start bg-slate-950/45 hover:bg-slate-950/70 transition duration-300 ${theme.bg}`}
              >
                {/* Emotive alert Icon */}
                <div className={`rounded-xl border p-2.5 mt-0.5 shrink-0 ${theme.badge}`}>
                  <Icon className="h-5 w-5" />
                </div>

                {/* Text block */}
                <div className="flex-1 overflow-hidden">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${theme.badge}`}>
                      {alert.severity === "high" || alert.severity === "critical" 
                        ? t.severityHigh 
                        : alert.severity === "medium" 
                          ? t.severityMed 
                          : t.severityLow}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      {alert.category}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-white mt-2 leading-tight">{alert.title}</h3>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">{alert.message}</p>

                  <div className="flex flex-wrap gap-4 mt-4 pt-3 border-t border-white/5 text-[10px] text-slate-400">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-slate-500" />
                      {dateString} • {timeString}
                    </div>
                    
                    {alert.coordinates && (
                      <div className="flex items-center gap-1 font-mono">
                        <MapPin className="h-3.5 w-3.5 text-slate-500" />
                        {alert.coordinates.lat.toFixed(4)}, {alert.coordinates.lng.toFixed(4)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
