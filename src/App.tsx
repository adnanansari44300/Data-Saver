/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Plane, 
  WifiOff, 
  Wifi, 
  TrendingUp, 
  Coins, 
  ShieldAlert, 
  Languages, 
  RefreshCw, 
  Briefcase, 
  Laptop, 
  Smartphone, 
  Sparkles, 
  ShieldCheck, 
  AlertCircle, 
  DollarSign, 
  CheckCircle, 
  PiggyBank, 
  FileText,
  Lock,
  Download,
  Flame,
  Clock,
  Map,
  Sliders
} from "lucide-react";
import CurrencyConverter from "./components/CurrencyConverter";
import SosDirectory from "./components/SosDirectory";
import TranslationDictionary from "./components/TranslationDictionary";
import UnitSizeConverter from "./components/UnitSizeConverter";
import TravelPrepList from "./components/TravelPrepList";
import OfflineMaps from "./components/OfflineMaps";
import { motion, AnimatePresence } from "motion/react";

type ActiveTab = "currency" | "sos" | "maps" | "dictionary" | "tools";

export default function App() {
  // Simulator frame settings
  const [simulatorView, setSimulatorView] = useState<"smartphone" | "fullscreen">("smartphone");
  const [activeTab, setActiveTab] = useState<ActiveTab>("currency");
  const [toolsSubTab, setToolsSubTab] = useState<"units" | "prep">("units");
  
  // Simulated offline telemetry
  const [offlineMode, setOfflineMode] = useState<boolean>(true);
  const [dataSavedKb, setDataSavedKb] = useState<number>(1420); // starts pre-loaded to look lively
  const [trackersBlocked, setTrackersBlocked] = useState<number>(128);
  const [currentTime, setCurrentTime] = useState<string>("12:00");

  // Keep phone time synced
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      setCurrentTime(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  const addDataSaved = (kb: number) => {
    setDataSavedKb(prev => {
      const next = prev + kb;
      // Also slightly increase blocked trackers occasionally as they browse offline
      if (Math.random() > 0.6) {
        setTrackersBlocked(b => b + 1);
      }
      return parseFloat(next.toFixed(2));
    });
  };

  // Convert KB saved to MB
  const dataSavedMb = (dataSavedKb / 1024).toFixed(2);
  // Fictional standard roaming charge in remote zones: $15 per MB
  const dollarsSaved = (parseFloat(dataSavedMb) * 15.0).toFixed(2);

  const renderActiveTool = () => {
    switch (activeTab) {
      case "currency":
        return <CurrencyConverter onAddDataSaved={addDataSaved} />;
      case "sos":
        return <SosDirectory onAddDataSaved={addDataSaved} />;
      case "maps":
        return <OfflineMaps onAddDataSaved={addDataSaved} />;
      case "dictionary":
        return <TranslationDictionary onAddDataSaved={addDataSaved} />;
      case "tools":
        return (
          <div className="h-full flex flex-col min-h-0 bg-slate-50">
            <div className="bg-white border-b border-slate-100 p-2 shrink-0 flex justify-center space-x-1.5 shadow-2xs">
              <button
                onClick={() => setToolsSubTab("units")}
                className={`flex-1 max-w-[150px] py-1 px-3 rounded-lg text-[10px] font-bold transition-all flex items-center justify-center space-x-1 border ${
                  toolsSubTab === "units"
                    ? "bg-slate-900 text-white border-slate-950"
                    : "bg-white text-slate-500 border-slate-100 hover:text-slate-800"
                }`}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Sizes & Units</span>
              </button>
              <button
                onClick={() => setToolsSubTab("prep")}
                className={`flex-1 max-w-[150px] py-1 px-3 rounded-lg text-[10px] font-bold transition-all flex items-center justify-center space-x-1 border ${
                  toolsSubTab === "prep"
                    ? "bg-slate-900 text-white border-slate-950"
                    : "bg-white text-slate-500 border-slate-100 hover:text-slate-800"
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                <span>Pre-Trip Checklist</span>
              </button>
            </div>
            <div className="flex-1 overflow-hidden relative min-h-0">
              {toolsSubTab === "units" ? (
                <UnitSizeConverter onAddDataSaved={addDataSaved} />
              ) : (
                <TravelPrepList onAddDataSaved={addDataSaved} />
              )}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans flex flex-col antialiased" id="main-app-container">
      {/* Top Banner Dashboard Header */}
      <header className="bg-slate-950 border-b border-slate-800 shrink-0 px-4 py-3" id="app-header">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
              <Plane className="w-5 h-5 text-emerald-400 rotate-45" id="plane-header-icon" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-base font-extrabold tracking-tight text-white">DATA SAVER</h1>
                <span className="text-[10px] bg-slate-800 text-emerald-400 border border-slate-700/60 font-mono font-bold px-2 py-0.5 rounded-full">
                  v1.2 PRO
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">The Offline-First Nomad Companion</p>
            </div>
          </div>

          {/* Core Controls */}
          <div className="flex items-center space-x-3 shrink-0">
            {/* View switcher */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-1 flex items-center space-x-1">
              <button
                onClick={() => {
                  setSimulatorView("smartphone");
                  addDataSaved(0.05);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                  simulatorView === "smartphone" 
                    ? "bg-slate-800 text-white shadow-xs" 
                    : "text-slate-400 hover:text-slate-200"
                }`}
                id="btn-view-smartphone"
                title="Phone View"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Phone Frame</span>
              </button>
              
              <button
                onClick={() => {
                  setSimulatorView("fullscreen");
                  addDataSaved(0.05);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                  simulatorView === "fullscreen" 
                    ? "bg-slate-800 text-white shadow-xs" 
                    : "text-slate-400 hover:text-slate-200"
                }`}
                id="btn-view-fullscreen"
                title="Expanded View"
              >
                <Laptop className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Expanded</span>
              </button>
            </div>

            {/* Simulated Disconnect Mode Button */}
            <button
              onClick={() => {
                setOfflineMode(!offlineMode);
                addDataSaved(0.5);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all border ${
                offlineMode 
                  ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/25" 
                  : "bg-amber-500/15 border-amber-500/30 text-amber-400 hover:bg-amber-500/25"
              }`}
              id="btn-toggle-offline-simulation"
              title="Toggle network status simulator"
            >
              {offlineMode ? (
                <>
                  <WifiOff className="w-3.5 h-3.5" />
                  <span>Offline Mode: ACTIVE</span>
                </>
              ) : (
                <>
                  <Wifi className="w-3.5 h-3.5" />
                  <span>Roaming Active ($$$)</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 flex flex-col lg:flex-row gap-6 min-h-0" id="main-content-layout">
        
        {/* LEFT PANEL: Telemetry and Nomad Info Desk */}
        <section className="w-full lg:w-80 shrink-0 space-y-4 flex flex-col justify-between" id="left-telemetry-desk">
          <div className="space-y-4">
            {/* 1. Dynamic Telemetry Widget */}
            <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-4 shadow-xl space-y-4" id="telemetry-widget">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Telemetry & Data Savings</h3>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              </div>

              {/* Data & Money counters */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-900/60 border border-slate-800 p-3 rounded-xl">
                  <div className="flex items-center space-x-1 text-[10px] font-bold text-slate-400 uppercase mb-1">
                    <PiggyBank className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Cost Saved</span>
                  </div>
                  <div className="text-lg font-black text-white" id="money-saved-val">
                    ${dollarsSaved}
                  </div>
                  <span className="text-[9px] text-slate-500 font-medium">Est. @ $15/MB Roaming</span>
                </div>

                <div className="bg-slate-900/60 border border-slate-800 p-3 rounded-xl">
                  <div className="flex items-center space-x-1 text-[10px] font-bold text-slate-400 uppercase mb-1">
                    <Download className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Data Saved</span>
                  </div>
                  <div className="text-lg font-black text-emerald-400" id="data-saved-val">
                    {dataSavedMb} <span className="text-xs font-semibold">MB</span>
                  </div>
                  <span className="text-[9px] text-slate-500 font-mono">{dataSavedKb.toFixed(0)} KB total</span>
                </div>
              </div>

              {/* Sub telemetry details */}
              <div className="space-y-2 pt-2 border-t border-slate-800/60 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span className="flex items-center space-x-1">
                    <Lock className="w-3 h-3 text-slate-500" />
                    <span>Trackers Blocked</span>
                  </span>
                  <span className="font-mono text-white font-bold">{trackersBlocked}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span className="flex items-center space-x-1">
                    <CheckCircle className="w-3 h-3 text-emerald-500" />
                    <span>Local Database Check</span>
                  </span>
                  <span className="text-emerald-400 font-semibold text-[11px]">100% Cached</span>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="bg-slate-900/80 p-3 rounded-xl text-[10px] text-slate-400 leading-normal border border-slate-800 flex items-start space-x-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                <span>
                  All calculations are run in your browser. This application never reaches out to external servers while offline, saving precious roaming bytes!
                </span>
              </div>
            </div>

            {/* 2. Commercial / Product Presentation Block */}
            <div className="bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-800/80 rounded-2xl p-4 shadow-xl space-y-3" id="gumroad-block">
              <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Gumroad Commercial Potential</span>
              </h3>
              
              <div className="space-y-2.5 text-xs text-slate-300">
                <p className="leading-relaxed">
                  Why travelers, backpackers, and digital nomads buy <strong className="text-white font-semibold">Data Saver Pro</strong> on Gumroad before trips:
                </p>
                <ul className="space-y-2 pl-1">
                  <li className="flex items-start space-x-2">
                    <span className="text-amber-400 font-bold shrink-0">•</span>
                    <span><strong>100% Zero Roaming Costs:</strong> Eliminates loading delays or expensive carrier data fees in remote zones.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-amber-400 font-bold shrink-0">•</span>
                    <span><strong>Tactile Emergency Desk:</strong> Complete SOS dial codes & power plug configurations cached instantly.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-amber-400 font-bold shrink-0">•</span>
                    <span><strong>Survival Vocab:</strong> Built-in text pronunciation & large flashcard modes for talking to sellers and drivers.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* App footer branding */}
          <div className="text-[10px] text-slate-500 text-center lg:text-left pt-2">
            <p>© 2026 Data Saver Companion</p>
            <p>Designed for immediate travel backup</p>
          </div>
        </section>

        {/* RIGHT PANEL: Simulator Viewport / Large Active Component */}
        <section className="flex-1 flex flex-col items-center justify-center min-h-0" id="main-interactive-desk">
          {simulatorView === "smartphone" ? (
            /* ==================== SMARTPHONE FRAME VIEW ==================== */
            <div className="relative w-full max-w-[390px] h-[720px] bg-slate-950 rounded-[48px] p-3.5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] border-[6px] border-slate-800 flex flex-col shrink-0" id="android-device">
              {/* Camera Notch / Island */}
              <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-4.5 bg-slate-950 rounded-full z-30 flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-slate-900 rounded-full border border-slate-800/80 mr-12" />
                <div className="w-1.5 h-1.5 bg-indigo-950/80 rounded-full" />
              </div>

              {/* Volume/Power Buttons decoration on outer side of phone */}
              <div className="absolute -left-2 top-32 w-1.5 h-12 bg-slate-700 rounded-r-lg" />
              <div className="absolute -right-2 top-32 w-1.5 h-12 bg-slate-700 rounded-l-lg" />
              <div className="absolute -right-2 top-48 w-1.5 h-8 bg-slate-700 rounded-l-lg" />

              {/* Phone Internal Screen Canvas */}
              <div className="flex-1 rounded-[36px] overflow-hidden bg-slate-50 flex flex-col relative z-10 border border-slate-900" id="android-screen">
                
                {/* 1. Android Native-style Status Bar */}
                <div className="bg-white px-5 pt-5 pb-1.5 flex justify-between items-center select-none text-[10px] font-bold text-slate-800 shrink-0 z-20">
                  <span id="android-status-bar-time">{currentTime}</span>
                  <div className="flex items-center space-x-1.5">
                    {/* Signal status icon based on offline mode state */}
                    {offlineMode ? (
                      <span className="text-[9px] bg-emerald-100 text-emerald-800 px-1 py-0.2 rounded font-mono font-bold tracking-tight uppercase flex items-center space-x-0.5">
                        <WifiOff className="w-2 h-2 text-emerald-600 shrink-0" />
                        <span>Offline</span>
                      </span>
                    ) : (
                      <span className="text-[9px] bg-amber-100 text-amber-800 px-1 py-0.2 rounded font-mono font-bold tracking-tight uppercase flex items-center space-x-0.5">
                        <Wifi className="w-2 h-2 text-amber-600 shrink-0" />
                        <span>LTE</span>
                      </span>
                    )}
                    
                    {/* Simulated Battery (88%) */}
                    <div className="flex items-center space-x-0.5 bg-slate-100 px-1 py-0.2 rounded">
                      <span className="text-[9px] font-mono">88%</span>
                      <div className="w-3.5 h-2 bg-slate-800 rounded-2xs relative overflow-hidden">
                        <div className="bg-emerald-500 h-full w-[88%]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. Active Screen Content Viewport */}
                <div className="flex-1 overflow-hidden relative">
                  {renderActiveTool()}
                </div>

                {/* 3. Android Material Bottom Navigation Bar */}
                <nav className="bg-white border-t border-slate-100 px-2 py-2 flex justify-around items-center shrink-0 select-none z-20" id="android-nav-bar">
                  
                  {/* Exchange Tab Button */}
                  <button
                    onClick={() => {
                      setActiveTab("currency");
                      addDataSaved(0.05);
                    }}
                    className={`flex flex-col items-center space-y-1 py-1 px-2 rounded-xl transition-all ${
                      activeTab === "currency" 
                        ? "text-amber-600 font-bold bg-amber-50" 
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                    id="nav-btn-currency"
                  >
                    <Coins className="w-4 h-4 shrink-0" />
                    <span className="text-[9px] tracking-tight">Exchange</span>
                  </button>

                  {/* SOS Tab Button */}
                  <button
                    onClick={() => {
                      setActiveTab("sos");
                      addDataSaved(0.05);
                    }}
                    className={`flex flex-col items-center space-y-1 py-1 px-2 rounded-xl transition-all ${
                      activeTab === "sos" 
                        ? "text-rose-600 font-bold bg-rose-50" 
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                    id="nav-btn-sos"
                  >
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span className="text-[9px] tracking-tight">SOS Lines</span>
                  </button>

                  {/* Maps Tab Button */}
                  <button
                    onClick={() => {
                      setActiveTab("maps");
                      addDataSaved(0.05);
                    }}
                    className={`flex flex-col items-center space-y-1 py-1 px-2 rounded-xl transition-all ${
                      activeTab === "maps" 
                        ? "text-indigo-600 font-bold bg-indigo-50" 
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                    id="nav-btn-maps"
                  >
                    <Map className="w-4 h-4 shrink-0" />
                    <span className="text-[9px] tracking-tight">Maps</span>
                  </button>

                  {/* Translation Tab Button */}
                  <button
                    onClick={() => {
                      setActiveTab("dictionary");
                      addDataSaved(0.05);
                    }}
                    className={`flex flex-col items-center space-y-1 py-1 px-2 rounded-xl transition-all ${
                      activeTab === "dictionary" 
                        ? "text-indigo-600 font-bold bg-indigo-50" 
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                    id="nav-btn-dictionary"
                  >
                    <Languages className="w-4 h-4 shrink-0" />
                    <span className="text-[9px] tracking-tight">Vocab</span>
                  </button>

                  {/* Tools Tab Button */}
                  <button
                    onClick={() => {
                      setActiveTab("tools");
                      addDataSaved(0.05);
                    }}
                    className={`flex flex-col items-center space-y-1 py-1 px-2 rounded-xl transition-all ${
                      activeTab === "tools" 
                        ? "text-emerald-600 font-bold bg-emerald-50" 
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                    id="nav-btn-tools"
                  >
                    <Sliders className="w-4 h-4 shrink-0" />
                    <span className="text-[9px] tracking-tight">Tools</span>
                  </button>
                </nav>

                {/* 4. Android Home Navigation Bar Line */}
                <div className="bg-white pb-1.5 flex justify-center items-center shrink-0 z-20">
                  <div className="w-24 h-1 bg-slate-300 rounded-full" />
                </div>

              </div>
            </div>
          ) : (
            /* ==================== EXPANDED DESKTOP VIEW ==================== */
            <div className="w-full h-full bg-white rounded-3xl overflow-hidden flex flex-col shadow-2xl border border-slate-200 text-slate-800 max-h-[720px]" id="expanded-desktop-view">
              
              {/* Horizontal sub header tab controls */}
              <div className="bg-slate-100 border-b border-slate-200 px-4 py-2 flex items-center space-x-2 select-none justify-between shrink-0">
                <div className="flex space-x-1.5 overflow-x-auto pb-0.5">
                  <button
                    onClick={() => {
                      setActiveTab("currency");
                      addDataSaved(0.05);
                    }}
                    className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center space-x-1.5 ${
                      activeTab === "currency" ? "bg-white text-amber-600 shadow-sm" : "text-slate-600 hover:bg-slate-200"
                    }`}
                    id="desktop-tab-currency"
                  >
                    <Coins className="w-4 h-4" />
                    <span>Currency Converter</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab("sos");
                      addDataSaved(0.05);
                    }}
                    className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center space-x-1.5 ${
                      activeTab === "sos" ? "bg-white text-rose-600 shadow-sm" : "text-slate-600 hover:bg-slate-200"
                    }`}
                    id="desktop-tab-sos"
                  >
                    <ShieldAlert className="w-4 h-4" />
                    <span>Survival SOS</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab("maps");
                      addDataSaved(0.05);
                    }}
                    className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center space-x-1.5 ${
                      activeTab === "maps" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-600 hover:bg-slate-200"
                    }`}
                    id="desktop-tab-maps"
                  >
                    <Map className="w-4 h-4" />
                    <span>Offline Maps</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab("dictionary");
                      addDataSaved(0.05);
                    }}
                    className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center space-x-1.5 ${
                      activeTab === "dictionary" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-600 hover:bg-slate-200"
                    }`}
                    id="desktop-tab-dictionary"
                  >
                    <Languages className="w-4 h-4" />
                    <span>Local Dictionary</span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab("tools");
                      addDataSaved(0.05);
                    }}
                    className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center space-x-1.5 ${
                      activeTab === "tools" ? "bg-white text-emerald-600 shadow-sm" : "text-slate-600 hover:bg-slate-200"
                    }`}
                    id="desktop-tab-tools"
                  >
                    <Sliders className="w-4 h-4" />
                    <span>Prep Tools</span>
                  </button>
                </div>

                <div className="text-[11px] font-semibold text-slate-400 shrink-0 bg-slate-200/50 px-2.5 py-1 rounded-lg">
                  Expanded Mode
                </div>
              </div>

              {/* Active Sub-module Container */}
              <div className="flex-1 overflow-hidden min-h-0 relative">
                {renderActiveTool()}
              </div>
            </div>
          )}
        </section>

      </main>
    </div>
  );
}
