/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Search, 
  ShieldAlert, 
  Phone, 
  Plug, 
  Compass, 
  BookOpen, 
  Info,
  Flag,
  Globe,
  MapPin,
  ExternalLink
} from "lucide-react";
import { SOS_CONTACTS } from "../data/sosData";
import { SosContact } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface Props {
  onAddDataSaved: (kb: number) => void;
}

export default function SosDirectory({ onAddDataSaved }: Props) {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCountry, setSelectedCountry] = useState<SosContact>(SOS_CONTACTS[0]);
  
  // Embassy search simulation (totally offline)
  const [homeCountry, setHomeCountry] = useState<string>("United States");
  const [embassyPhone, setEmbassyPhone] = useState<string>("+1 (555) 019-2831");
  const [embassyAddress, setEmbassyAddress] = useState<string>("Consulate Section, Plot 12, Capital District Area");

  const handleCountrySearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    onAddDataSaved(0.2); // Simulating local lookup instead of querying a heavy maps API
  };

  const selectCountry = (country: SosContact) => {
    setSelectedCountry(country);
    // Generate simulated offline embassy info
    const randomFictionalPhones = [
      "+1 (555) 012-9831",
      "+44 20 7930 1800",
      "+33 1 43 12 22 22",
      "+61 2 6270 5000",
      "+1 (555) 438-9283"
    ];
    const phone = randomFictionalPhones[Math.floor(Math.abs(country.country.charCodeAt(0) - homeCountry.charCodeAt(0)) % randomFictionalPhones.length)];
    setEmbassyPhone(phone);
    setEmbassyAddress(`Embassy district, Sector 4, ${country.country === "United States" ? "Washington D.C." : "Capital Plaza 1A"}`);
    onAddDataSaved(0.4);
  };

  const filteredContacts = SOS_CONTACTS.filter(contact =>
    contact.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-800" id="sos-directory">
      {/* Tool Header */}
      <div className="bg-white p-4 border-b border-slate-100 flex justify-between items-center shrink-0">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-rose-50 rounded-xl text-rose-600 animate-pulse">
            <ShieldAlert className="w-5 h-5" id="sos-icon" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900 leading-tight">SOS Directory</h2>
            <p className="text-xs text-slate-500">Universal Emergency Lines</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
        {/* Left Side: Country Search and List */}
        <div className="w-full md:w-80 bg-white border-r border-slate-100 flex flex-col shrink-0 h-1/2 md:h-full">
          <div className="p-3 border-b border-slate-50">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search country or code..."
                value={searchQuery}
                onChange={handleCountrySearch}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-rose-500 focus:bg-white"
                id="sos-country-search"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-50 p-2 space-y-1">
            {filteredContacts.map((c) => {
              const isSelected = selectedCountry.country === c.country;
              return (
                <button
                  key={c.country}
                  onClick={() => selectCountry(c)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-center justify-between ${
                    isSelected 
                      ? "bg-rose-50 text-rose-900 font-semibold" 
                      : "hover:bg-slate-50 text-slate-700"
                  }`}
                  id={`btn-select-country-${c.code.toLowerCase()}`}
                >
                  <div className="flex items-center space-x-2 min-w-0">
                    <span className="text-xs font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-500 group-hover:bg-slate-200 uppercase">{c.code}</span>
                    <span className="text-xs truncate font-medium">{c.country}</span>
                  </div>
                  <Flag className={`w-3.5 h-3.5 shrink-0 ${isSelected ? "text-rose-500" : "text-slate-300"}`} />
                </button>
              );
            })}
            {filteredContacts.length === 0 && (
              <p className="text-xs text-slate-400 text-center py-8">No countries found offline</p>
            )}
          </div>
        </div>

        {/* Right Side: Emergency Details Panel */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Main Card */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4" id="sos-details-card">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-500 uppercase">{selectedCountry.code}</span>
                <h3 className="text-lg font-bold text-slate-900 mt-1">{selectedCountry.country} Emergency Services</h3>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-semibold text-slate-400 uppercase">Drive Side</span>
                <div className="text-xs font-bold text-slate-700 flex items-center justify-end space-x-1 mt-0.5">
                  <Compass className="w-3.5 h-3.5 text-slate-400" />
                  <span>{selectedCountry.drivingSide}</span>
                </div>
              </div>
            </div>

            {/* Quick-Dial Grid */}
            <div className="grid grid-cols-3 gap-2.5" id="sos-numbers-grid">
              {/* Police */}
              <div className="bg-slate-50 hover:bg-slate-100/80 p-3 rounded-xl border border-slate-100 flex flex-col items-center justify-center text-center space-y-1 transition-all">
                <span className="text-[10px] font-semibold text-slate-400 uppercase">Police</span>
                <div className="text-sm font-bold text-rose-600 tracking-tight">{selectedCountry.police}</div>
                <a 
                  href={`tel:${selectedCountry.police}`}
                  onClick={() => onAddDataSaved(0.1)}
                  className="p-1 bg-white hover:bg-rose-50 rounded-full border border-slate-100 text-rose-500 mt-1 transition-colors"
                  id={`call-police-${selectedCountry.code}`}
                >
                  <Phone className="w-3 h-3 fill-current" />
                </a>
              </div>

              {/* Ambulance */}
              <div className="bg-slate-50 hover:bg-slate-100/80 p-3 rounded-xl border border-slate-100 flex flex-col items-center justify-center text-center space-y-1 transition-all">
                <span className="text-[10px] font-semibold text-slate-400 uppercase">Ambulance</span>
                <div className="text-sm font-bold text-rose-600 tracking-tight">{selectedCountry.ambulance}</div>
                <a 
                  href={`tel:${selectedCountry.ambulance}`}
                  onClick={() => onAddDataSaved(0.1)}
                  className="p-1 bg-white hover:bg-rose-50 rounded-full border border-slate-100 text-rose-500 mt-1 transition-colors"
                  id={`call-ambulance-${selectedCountry.code}`}
                >
                  <Phone className="w-3 h-3 fill-current" />
                </a>
              </div>

              {/* Fire */}
              <div className="bg-slate-50 hover:bg-slate-100/80 p-3 rounded-xl border border-slate-100 flex flex-col items-center justify-center text-center space-y-1 transition-all">
                <span className="text-[10px] font-semibold text-slate-400 uppercase">Fire</span>
                <div className="text-sm font-bold text-rose-600 tracking-tight">{selectedCountry.fire}</div>
                <a 
                  href={`tel:${selectedCountry.fire}`}
                  onClick={() => onAddDataSaved(0.1)}
                  className="p-1 bg-white hover:bg-rose-50 rounded-full border border-slate-100 text-rose-500 mt-1 transition-colors"
                  id={`call-fire-${selectedCountry.code}`}
                >
                  <Phone className="w-3 h-3 fill-current" />
                </a>
              </div>
            </div>

            {/* Utility Grid */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1.5">
                <div className="flex items-center space-x-1.5 text-xs font-semibold text-slate-500">
                  <Plug className="w-3.5 h-3.5 text-slate-400" />
                  <span>Outlets & Plugs</span>
                </div>
                <div className="text-xs font-bold text-slate-800 flex items-baseline space-x-1">
                  <span>Plugs:</span>
                  <div className="flex space-x-1">
                    {selectedCountry.plugType.map(t => (
                      <span key={t} className="bg-slate-200/80 text-slate-700 px-1.5 py-0.2 rounded font-mono text-[10px] tracking-tight uppercase">
                        Type {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-[10px] text-slate-400">
                  Runs on {selectedCountry.voltage} @ {selectedCountry.frequency}
                </div>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1.5">
                <div className="flex items-center space-x-1.5 text-xs font-semibold text-slate-500">
                  <Globe className="w-3.5 h-3.5 text-slate-400" />
                  <span>Navigation Rule</span>
                </div>
                <div className="text-xs font-bold text-slate-800">
                  Drive on {selectedCountry.drivingSide} Side
                </div>
                <div className="text-[10px] text-slate-400">
                  Important when renting scooters or crossing roads.
                </div>
              </div>
            </div>
          </div>

          {/* Survival tip box */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
            <h4 className="text-xs font-bold text-rose-700 flex items-center space-x-1.5">
              <BookOpen className="w-4 h-4 text-rose-600" />
              <span>Safety & Survival Brief</span>
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-xl border-l-4 border-rose-400">
              {selectedCountry.safetyTip}
            </p>
          </div>

          {/* Offline Consulate Assistant */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-bold text-slate-800 flex items-center space-x-1.5">
                <MapPin className="w-4 h-4 text-slate-500" />
                <span>Offline Embassy Quick-Lookup</span>
              </h4>
              <span className="text-[9px] bg-emerald-50 text-emerald-700 font-semibold px-2 py-0.5 rounded-full border border-emerald-100">
                Offline Search Active
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase">My Home Country</label>
                <select
                  value={homeCountry}
                  onChange={(e) => {
                    setHomeCountry(e.target.value);
                    onAddDataSaved(0.3);
                  }}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-xs font-medium text-slate-700 focus:outline-none"
                  id="select-home-country"
                >
                  <option value="United States">🇺🇸 United States</option>
                  <option value="United Kingdom">🇬🇧 United Kingdom</option>
                  <option value="Canada">🇨🇦 Canada</option>
                  <option value="Australia">🇦🇺 Australia</option>
                  <option value="Germany">🇩🇪 Germany</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-400 uppercase">Visiting Country</label>
                <div className="px-2.5 py-1.5 bg-slate-100/80 rounded-lg text-xs font-semibold text-slate-600 select-none">
                  {selectedCountry.country}
                </div>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {homeCountry === selectedCountry.country ? (
                <div className="bg-amber-50 p-3 rounded-xl text-amber-800 text-[11px] leading-normal font-medium">
                  You are in your home country! Normal emergency telephone lines are active. No foreign consulate necessary.
                </div>
              ) : (
                <motion.div
                  key={`${homeCountry}-${selectedCountry.country}`}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 space-y-2 text-xs"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-800">Embassy of {homeCountry}</span>
                    <a 
                      href={`tel:${embassyPhone}`}
                      className="text-xs text-rose-600 hover:text-rose-700 font-bold flex items-center space-x-0.5"
                      id="call-embassy-link"
                    >
                      <span>Call Support</span>
                    </a>
                  </div>
                  <div className="space-y-1 text-[11px] text-slate-500">
                    <p className="flex items-center space-x-1.5">
                      <span className="font-medium text-slate-700">Tel:</span>
                      <span className="font-mono">{embassyPhone}</span>
                    </p>
                    <p className="flex items-start space-x-1.5">
                      <span className="font-medium text-slate-700">Addr:</span>
                      <span>{embassyAddress}</span>
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
