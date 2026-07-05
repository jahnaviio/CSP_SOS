"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, PhoneCall, X, Flame, HeartPulse, Car, Share2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useRouter } from "next/navigation";

export const SosButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { activeSos, triggerSos, cancelSos, language, userLocation } = useApp();
  const router = useRouter();

  const t = {
    en: {
      sos: "SOS",
      cancel: "Cancel Emergency",
      header: "Nexora Emergency Center",
      tagline: "Select emergency type for immediate dispatch and telemetry tracking.",
      medical: "Medical SOS",
      medicalDesc: "Heart attack, injuries, medical distress",
      safety: "Safety SOS",
      safetyDesc: "Harassment, danger, threat to life",
      accident: "Accident SOS",
      accidentDesc: "Crash, breakdown, road collision",
      dispatched: "Emergency Services Dispatched",
      telemetry: "Live Telemetry Transmitting",
      share: "Share Distress Beacon",
      call: "Direct Hotline",
      whatsapp: "Share via WhatsApp"
    },
    te: {
      sos: "ఎస్.ఓ.ఎస్",
      cancel: "అత్యవసర పరిస్థితి రద్దు",
      header: "నెక్సోరా అత్యవసర కేంద్రం",
      tagline: "తక్షణ సహాయం మరియు ట్రాకింగ్ కోసం అత్యవసర రకాన్ని ఎంచుకోండి.",
      medical: "వైద్య అత్యవసర",
      medicalDesc: "గుండెపోటు, గాయాలు, తీవ్ర అనారోగ్యం",
      safety: "భద్రతా అత్యవసర",
      safetyDesc: "వేధింపులు, ప్రమాదం, ప్రాణాపాయం",
      accident: "ప్రమాద అత్యవసర",
      accidentDesc: "రోడ్డు ప్రమాదం, వాహనం దెబ్బతినడం",
      dispatched: "అత్యవసర సేవలు పంపబడ్డాయి",
      telemetry: "లైవ్ లొకేషన్ పంపబడుతోంది",
      share: "సమాచారాన్ని షేర్ చేయండి",
      call: "నేరుగా కాల్ చేయండి",
      whatsapp: "వాట్సాప్ ద్వారా షేర్ చేయండి"
    }
  }[language];

  const handleTrigger = async (type: "medical" | "safety" | "accident") => {
    await triggerSos(type);
    setIsOpen(false);
    router.push("/sos-active");
  };

  const getWhatsAppLink = (type: string) => {
    const text = `🚨 *NEXORA EMERGENCY DISPATCH* 🚨\nType: ${type.toUpperCase()}\nLocation: https://maps.google.com/?q=${userLocation.lat},${userLocation.lng}\nTime: ${new Date().toLocaleTimeString()}\n*Urgency Meets Action.*`;
    return `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
  };

  const getSmsLink = (type: string) => {
    const text = `NEXORA EMERGENCY: ${type.toUpperCase()}. Coords: ${userLocation.lat},${userLocation.lng}. Need help immediately.`;
    return `sms:+919110022200?body=${encodeURIComponent(text)}`;
  };

  return (
    <>
      {/* Floating Action Button (FAB) */}
      <AnimatePresence>
        {!activeSos && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-24 right-6 z-40 flex h-18 w-18 items-center justify-center rounded-full bg-red-600 text-white shadow-2xl animate-sos-pulse cursor-pointer border border-red-500/30"
          >
            <ShieldAlert className="h-9 w-9 text-white" />
            <span className="absolute -bottom-1 rounded bg-black/80 px-2 py-0.5 text-[10px] font-bold tracking-widest text-red-400 border border-red-500/20">
              {t.sos}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Fullscreen Overlay Selection Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Soft Blur Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative w-full max-w-md overflow-hidden rounded-2xl glass-panel-heavy p-6 shadow-2xl z-10"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                    <ShieldAlert className="h-5 w-5 text-red-500 animate-pulse" />
                    {t.header}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">{t.tagline}</p>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="rounded-full bg-white/5 p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Emergency Modes */}
              <div className="flex flex-col gap-4">
                {/* Medical Mode */}
                <button
                  onClick={() => handleTrigger("medical")}
                  className="flex w-full items-center gap-4 rounded-xl border border-red-500/25 bg-red-950/20 p-4 text-left hover:bg-red-950/45 hover:border-red-500/50 transition duration-300 group cursor-pointer"
                >
                  <div className="rounded-lg bg-red-500/20 p-2.5 text-red-500 group-hover:scale-110 transition">
                    <HeartPulse className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-red-200">{t.medical}</h3>
                    <p className="text-xs text-red-400/80 mt-0.5">{t.medicalDesc}</p>
                  </div>
                </button>

                {/* Safety Mode */}
                <button
                  onClick={() => handleTrigger("safety")}
                  className="flex w-full items-center gap-4 rounded-xl border border-cyan-500/25 bg-cyan-950/20 p-4 text-left hover:bg-cyan-950/45 hover:border-cyan-500/50 transition duration-300 group cursor-pointer"
                >
                  <div className="rounded-lg bg-cyan-500/20 p-2.5 text-cyan-500 group-hover:scale-110 transition">
                    <Flame className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-cyan-200">{t.safety}</h3>
                    <p className="text-xs text-cyan-400/80 mt-0.5">{t.safetyDesc}</p>
                  </div>
                </button>

                {/* Accident Mode */}
                <button
                  onClick={() => handleTrigger("accident")}
                  className="flex w-full items-center gap-4 rounded-xl border border-orange-500/25 bg-orange-950/20 p-4 text-left hover:bg-orange-950/45 hover:border-orange-500/50 transition duration-300 group cursor-pointer"
                >
                  <div className="rounded-lg bg-orange-500/20 p-2.5 text-orange-500 group-hover:scale-110 transition">
                    <Car className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-orange-200">{t.accident}</h3>
                    <p className="text-xs text-orange-400/80 mt-0.5">{t.accidentDesc}</p>
                  </div>
                </button>
              </div>

              {/* Direct Fallback Call button */}
              <div className="mt-6 border-t border-white/10 pt-4 flex gap-3">
                <a
                  href="tel:+919110022200"
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-slate-800 text-xs font-semibold text-white py-3 hover:bg-slate-700 transition"
                >
                  <PhoneCall className="h-4 w-4" />
                  {t.call}
                </a>
                <button
                  onClick={() => window.open(getWhatsAppLink("sos"), "_blank")}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-green-900/30 border border-green-500/30 text-xs font-semibold text-green-300 py-3 hover:bg-green-900/55 transition cursor-pointer"
                >
                  <Share2 className="h-4 w-4" />
                  {t.share}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
