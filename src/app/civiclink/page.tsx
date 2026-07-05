"use client";

import React, { useState } from "react";
import { 
  FileText, AlertTriangle, MapPin, Camera, Mail, Send, 
  CheckCircle2, Share2, Clipboard, MessageSquare, Loader2
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function CivicLinkPage() {
  const { userLocation, language } = useApp();
  const [category, setCategory] = useState("road_damage");
  const [description, setDescription] = useState("");
  const [mockImageName, setMockImageName] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [createdComplaint, setCreatedComplaint] = useState<any | null>(null);

  const t = {
    en: {
      header: "CivicLink Reporting",
      tagline: "Instantly report road hazards, waste dumping, or civic issues. Auto-generates structured memos.",
      selectCat: "Select Complaint Category",
      road: "Road Damage / Pothole",
      garbage: "Garbage Overflow / Waste",
      animal: "Dead Animal Disposal",
      light: "Street Light Failure",
      descPlaceholder: "Provide details (e.g. Deep pothole causing skids at the Abids corner outside SBI)...",
      uploadPhoto: "Upload Incident Image",
      uploadActive: "Selected photo:",
      dragDrop: "Drag photo or tap camera to capture",
      submitBtn: "File Municipal Complaint",
      successHeader: "Complaint Lodged Successfully",
      shareHeading: "Share & Escalate Complaint",
      shareWhatsApp: "Forward via WhatsApp",
      shareEmail: "Email Municipal Desk",
      copyBtn: "Copy Structured Memo",
      copied: "Memo copied to clipboard",
      newReport: "File Another Report"
    },
    te: {
      header: "నెక్సోరా సివిక్ లింక్",
      tagline: "రోడ్ల పాడవుట, వ్యర్థాల సమస్యలపై మున్సిపల్ అధికారులకు ఫిర్యాదు చేయండి.",
      selectCat: "ఫిర్యాదు రకాన్ని ఎంచుకోండి",
      road: "రోడ్ల దెబ్బతినడం / గోతులు",
      garbage: "చెత్త కుప్పలు / వ్యర్థాలు",
      animal: "చనిపోయిన జంతువుల తొలగింపు",
      light: "వీధి దీపాల వైఫల్యం",
      descPlaceholder: "సమస్య వివరాలను ఇక్కడ రాయండి...",
      uploadPhoto: "చిత్రాన్ని అప్‌లోడ్ చేయండి",
      uploadActive: "ఎంచుకున్న చిత్రం:",
      dragDrop: "ఫోటోను డ్రాగ్ చేయండి లేదా కెమెరా ఉపయోగించండి",
      submitBtn: "ఫిర్యాదును సబ్మిట్ చేయండి",
      successHeader: "ఫిర్యాదు విజయవంతంగా నమోదైంది",
      shareHeading: "ఫిర్యాదును షేర్ చేయండి",
      shareWhatsApp: "వాట్సాప్ ద్వారా పంపండి",
      shareEmail: "మున్సిపల్ డెస్క్‌కు ఈమెయిల్ చేయండి",
      copyBtn: "మెమోను కాపీ చేయండి",
      copied: "మెమో కాపీ చేయబడింది",
      newReport: "మరో ఫిర్యాదు చేయండి"
    }
  }[language];

  const handleMockUpload = () => {
    // Generate a simulated file upload name
    const mockFiles = [
      "road_cracks_abids.jpg",
      "garbage_dump_nampally.jpg",
      "street_darkness.jpg",
      "road_hazard.jpg"
    ];
    const randomFile = mockFiles[Math.floor(Math.random() * mockFiles.length)];
    setMockImageName(randomFile);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const payload = {
      coordinates: userLocation,
      category,
      description,
      imageUrl: mockImageName ? `/uploads/${mockImageName}` : "/placeholder-image.jpg",
      emailFallback: email || "municipal-support@nexora.gov"
    };

    try {
      const res = await fetch("/api/report-issue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setCreatedComplaint(data.data);
      }
    } catch (err) {
      console.error("CivicLink submission failed", err);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!createdComplaint) return;
    navigator.clipboard.writeText(createdComplaint.complaintFormat);
    alert(t.copied);
  };

  const getWhatsAppLink = () => {
    if (!createdComplaint) return "";
    return `https://api.whatsapp.com/send?text=${encodeURIComponent(createdComplaint.complaintFormat)}`;
  };

  const getEmailLink = () => {
    if (!createdComplaint) return "";
    const subject = `CIVIC COMPLAINT SUBMISSION - ${category.toUpperCase()}`;
    return `mailto:${createdComplaint.emailFallback}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(createdComplaint.complaintFormat)}`;
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Page Header */}
      <section className="flex flex-col gap-2 border-b border-white/5 pb-4">
        <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
          <FileText className="h-6 w-6 text-emerald-400" />
          {t.header}
        </h1>
        <p className="text-xs text-slate-400 leading-normal">{t.tagline}</p>
      </section>

      {/* Main Grid container */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        
        {/* Left Form Column / Success Memo */}
        <div className="flex flex-col gap-4 w-full">
          {createdComplaint ? (
            /* Structured Memo Output */
            <div className="rounded-2xl glass-panel p-6 border-emerald-500/25 bg-slate-950/95 flex flex-col gap-4">
              <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-2">
                <div className="rounded-full bg-emerald-500/10 p-2 text-emerald-400">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">{t.successHeader}</h3>
                  <p className="text-[10px] text-slate-400">Telemetry logged & structured complaint auto-generated.</p>
                </div>
              </div>

              {/* Memo Box */}
              <div className="rounded-xl bg-slate-900 border border-white/5 p-4 relative">
                <pre className="text-[10px] font-mono text-emerald-300 leading-relaxed overflow-x-auto whitespace-pre-wrap">
                  {createdComplaint.complaintFormat}
                </pre>
                <button
                  onClick={copyToClipboard}
                  title={t.copyBtn}
                  className="absolute top-3 right-3 rounded-lg bg-white/5 hover:bg-white/10 p-2 text-slate-300 border border-white/5 cursor-pointer transition"
                >
                  <Clipboard className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Share & Escalate Actions */}
              <div className="flex flex-col gap-3">
                <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-2">{t.shareHeading}</h4>
                
                <button
                  onClick={() => window.open(getWhatsAppLink(), "_blank")}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-green-600 hover:bg-green-500 py-3 text-xs font-bold text-white transition shadow-lg shadow-green-500/10"
                >
                  <MessageSquare className="h-4.5 w-4.5" />
                  {t.shareWhatsApp}
                </button>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={getEmailLink()}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 py-3 text-xs font-bold text-slate-200 border border-white/5 text-center transition"
                  >
                    <Mail className="h-4 w-4" />
                    {t.shareEmail}
                  </a>
                  <button
                    onClick={() => setCreatedComplaint(null)}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-indigo-950/20 border border-indigo-500/20 text-indigo-300 hover:bg-indigo-950/40 py-3 text-xs font-bold text-center cursor-pointer transition"
                  >
                    {t.newReport}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Incident Filing Form */
            <form onSubmit={handleSubmit} className="rounded-2xl glass-panel p-6 flex flex-col gap-4 bg-slate-950/70 border-white/5">
              <h2 className="text-sm font-bold text-slate-300 uppercase tracking-widest border-b border-white/5 pb-2">
                {t.selectCat}
              </h2>

              {/* Category buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setCategory("road_damage")}
                  className={`p-3 rounded-xl border transition text-[10px] font-bold uppercase tracking-wider text-center cursor-pointer ${
                    category === "road_damage" 
                      ? "bg-emerald-500/10 border-emerald-500 text-emerald-400" 
                      : "bg-white/5 border-transparent hover:bg-white/10 text-slate-300"
                  }`}
                >
                  {t.road}
                </button>

                <button
                  type="button"
                  onClick={() => setCategory("garbage_issue")}
                  className={`p-3 rounded-xl border transition text-[10px] font-bold uppercase tracking-wider text-center cursor-pointer ${
                    category === "garbage_issue" 
                      ? "bg-emerald-500/10 border-emerald-500 text-emerald-400" 
                      : "bg-white/5 border-transparent hover:bg-white/10 text-slate-300"
                  }`}
                >
                  {t.garbage}
                </button>

                <button
                  type="button"
                  onClick={() => setCategory("dead_animal")}
                  className={`p-3 rounded-xl border transition text-[10px] font-bold uppercase tracking-wider text-center cursor-pointer ${
                    category === "dead_animal" 
                      ? "bg-emerald-500/10 border-emerald-500 text-emerald-400" 
                      : "bg-white/5 border-transparent hover:bg-white/10 text-slate-300"
                  }`}
                >
                  {t.animal}
                </button>

                <button
                  type="button"
                  onClick={() => setCategory("street_light")}
                  className={`p-3 rounded-xl border transition text-[10px] font-bold uppercase tracking-wider text-center cursor-pointer ${
                    category === "street_light" 
                      ? "bg-emerald-500/10 border-emerald-500 text-emerald-400" 
                      : "bg-white/5 border-transparent hover:bg-white/10 text-slate-300"
                  }`}
                >
                  {t.light}
                </button>
              </div>

              {/* Form text fields */}
              <div className="flex flex-col gap-1 mt-2">
                <textarea
                  required
                  placeholder={t.descPlaceholder}
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="rounded-lg bg-slate-900 border border-white/5 px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition resize-none"
                />
              </div>

              {/* Image Uploader Mock */}
              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">{t.uploadPhoto}</label>
                <div 
                  onClick={handleMockUpload}
                  className="border border-dashed border-white/10 hover:border-emerald-500/40 rounded-xl bg-slate-900/60 p-5 flex flex-col items-center justify-center gap-2 cursor-pointer transition text-slate-400 hover:text-slate-200"
                >
                  <Camera className="h-6 w-6 text-slate-500" />
                  <span className="text-[10px] font-bold text-center leading-normal">
                    {mockImageName ? `${t.uploadActive} ${mockImageName}` : t.dragDrop}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 text-xs transition cursor-pointer shadow-lg shadow-emerald-500/15"
              >
                {isLoading ? (
                  <Loader2 className="h-4.5 w-4.5 animate-spin" />
                ) : (
                  <Send className="h-4.5 w-4.5" />
                )}
                {t.submitBtn}
              </button>
            </form>
          )}
        </div>

        {/* Right Info Column */}
        <div className="flex flex-col gap-4 w-full">
          <div className="rounded-2xl glass-panel p-6 border-white/5 bg-slate-950/40 flex flex-col gap-4 text-xs text-slate-400">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2 border-b border-white/5 pb-2">
              <AlertTriangle className="h-4.5 w-4.5 text-emerald-400" />
              Civic Telemetry Validation
            </h3>
            <p className="leading-relaxed">
              Nexora automatically embeds verified GPS coordinates inside your filed report to prevent municipal delay. 
              Memos generated represent a formal compliance checklist compatible with WhatsApp Municipal Broadcast Groups.
            </p>
            
            <div className="rounded-xl bg-slate-900 border border-white/5 p-4 flex flex-col gap-2">
              <div>
                <span className="text-[9px] uppercase font-bold tracking-wider text-slate-500">Embedded Location</span>
                <p className="font-mono text-slate-300 mt-0.5">Latitude: {userLocation.lat.toFixed(5)}</p>
                <p className="font-mono text-slate-300">Longitude: {userLocation.lng.toFixed(5)}</p>
              </div>
              <div className="border-t border-white/5 pt-2 mt-1">
                <span className="text-[9px] uppercase font-bold tracking-wider text-slate-500">Target Dispatch Desk</span>
                <p className="text-slate-300 mt-0.5">municipal-dispatch-hyd@nexora.gov</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
