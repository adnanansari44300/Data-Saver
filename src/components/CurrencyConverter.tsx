/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Coins, 
  ArrowUpDown, 
  Edit3, 
  Save, 
  RotateCcw, 
  Search, 
  Info,
  Check,
  TrendingUp
} from "lucide-react";
import { Currency } from "../types";
import { 
  loadCachedCurrencies, 
  saveCachedCurrencies, 
  getRatesLastSyncDate, 
  updateRatesSyncDate,
  DEFAULT_CURRENCIES 
} from "../data/currencyData";
import { motion, AnimatePresence } from "motion/react";

interface Props {
  onAddDataSaved: (kb: number) => void;
}

export default function CurrencyConverter({ onAddDataSaved }: Props) {
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [amount, setAmount] = useState<string>("100");
  const [baseCode, setBaseCode] = useState<string>("USD");
  const [targetCode, setTargetCode] = useState<string>("EUR");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [lastSync, setLastSync] = useState<string>("");
  
  // Custom rate editing state
  const [isEditingRates, setIsEditingRates] = useState<boolean>(false);
  const [editingRates, setEditingRates] = useState<Record<string, string>>({});
  const [editSuccessMsg, setEditSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    const loaded = loadCachedCurrencies();
    setCurrencies(loaded);
    setLastSync(getRatesLastSyncDate());
  }, []);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setAmount(value);
      // Simulate saving 0.1KB of roaming data for every conversion calculated locally!
      onAddDataSaved(0.1);
    }
  };

  const handleSwap = () => {
    setBaseCode(targetCode);
    setTargetCode(baseCode);
    onAddDataSaved(0.05);
  };

  const getCurrency = (code: string) => currencies.find(c => c.code === code);

  const calculateConversion = () => {
    const base = getCurrency(baseCode);
    const target = getCurrency(targetCode);
    const numAmount = parseFloat(amount) || 0;

    if (!base || !target) return "0.00";

    // Standard base -> USD -> Target
    // rateToUSD means: 1 Currency = X USD.
    // e.g., 1 EUR = 1.08 USD, 1 JPY = 0.0064 USD
    const amountInUSD = numAmount * base.rateToUSD;
    const converted = amountInUSD / target.rateToUSD;

    return converted.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 4
    });
  };

  // Pre-load rates for manual editing
  const startEditingRates = () => {
    const initialRates: Record<string, string> = {};
    currencies.forEach(c => {
      // Rates are relative to USD
      initialRates[c.code] = c.rateToUSD.toString();
    });
    setEditingRates(initialRates);
    setIsEditingRates(true);
    onAddDataSaved(0.2);
  };

  const handleEditRateChange = (code: string, value: string) => {
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setEditingRates(prev => ({ ...prev, [code]: value }));
    }
  };

  const saveEditedRates = () => {
    const updatedCurrencies = currencies.map(c => {
      const rawRate = editingRates[c.code];
      const newRate = parseFloat(rawRate);
      if (!isNaN(newRate) && newRate > 0) {
        return { ...c, rateToUSD: newRate };
      }
      return c;
    });

    setCurrencies(updatedCurrencies);
    saveCachedCurrencies(updatedCurrencies);
    const newSyncDate = updateRatesSyncDate();
    setLastSync(newSyncDate);
    setIsEditingRates(false);
    
    setEditSuccessMsg("Rates updated successfully!");
    setTimeout(() => setEditSuccessMsg(null), 3000);
    onAddDataSaved(0.5); // Saved loading online currency database!
  };

  const resetToDefaultRates = () => {
    if (window.confirm("Reset all rates to factory default cached rates?")) {
      setCurrencies(DEFAULT_CURRENCIES);
      saveCachedCurrencies(DEFAULT_CURRENCIES);
      const newSyncDate = updateRatesSyncDate();
      setLastSync(newSyncDate);
      setIsEditingRates(false);
      
      setEditSuccessMsg("Reset to default cached rates!");
      setTimeout(() => setEditSuccessMsg(null), 3000);
      onAddDataSaved(0.3);
    }
  };

  const handleSimulatedOnlineSync = () => {
    // Simulate updating from an internet source, but works instantly offline with slightly modified live fluctuation rates
    const fluctuations = [0.98, 0.99, 1.0, 1.01, 1.02];
    const updated = currencies.map(c => {
      if (c.code === "USD") return c;
      const randomFluctuation = fluctuations[Math.floor(Math.random() * fluctuations.length)];
      return { ...c, rateToUSD: parseFloat((c.rateToUSD * randomFluctuation).toFixed(6)) };
    });

    setCurrencies(updated);
    saveCachedCurrencies(updated);
    const newSyncDate = updateRatesSyncDate();
    setLastSync(newSyncDate);
    
    setEditSuccessMsg("Offline Sync Complete! Rates fluctuated safely.");
    setTimeout(() => setEditSuccessMsg(null), 3000);
    onAddDataSaved(1.2); // Saved full database fetch
  };

  const filteredCurrencies = currencies.filter(c =>
    c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const baseCurrency = getCurrency(baseCode);
  const targetCurrency = getCurrency(targetCode);

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-800" id="currency-converter">
      {/* Tool Header */}
      <div className="bg-white p-4 border-b border-slate-100 flex justify-between items-center shrink-0">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-amber-50 rounded-xl text-amber-600">
            <Coins className="w-5 h-5" id="currency-icon" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-900 leading-tight">Currency Converter</h2>
            <p className="text-xs text-slate-500">Fully local lookup & edit</p>
          </div>
        </div>
        
        <div className="flex space-x-1">
          <button
            onClick={isEditingRates ? () => setIsEditingRates(false) : startEditingRates}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center space-x-1 ${
              isEditingRates 
                ? "bg-slate-100 text-slate-600 hover:bg-slate-200" 
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
            id="btn-edit-rates"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{isEditingRates ? "Cancel" : "Edit Rates"}</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Toast Notification */}
        <AnimatePresence>
          {editSuccessMsg && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs py-2.5 px-3 rounded-xl flex items-center space-x-2 shadow-sm"
              id="currency-success-toast"
            >
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="font-medium">{editSuccessMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Editing Rates Panel */}
        {isEditingRates ? (
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-3" id="rates-editor-panel">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">Configure Offline Rates</h3>
                <p className="text-[11px] text-slate-500">Value of 1 Unit of Currency in USD ($)</p>
              </div>
              <button 
                onClick={resetToDefaultRates}
                className="text-[11px] text-amber-600 hover:text-amber-700 flex items-center space-x-1 font-medium"
                id="btn-reset-defaults"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Defaults</span>
              </button>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search currency code or name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-amber-500 focus:bg-white"
                id="edit-rates-search"
              />
            </div>

            <div className="max-h-60 overflow-y-auto space-y-2 pr-1 divide-y divide-slate-50">
              {filteredCurrencies.map((c) => (
                <div key={c.code} className="flex items-center justify-between pt-2 first:pt-0">
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-slate-800">{c.code} <span className="font-normal text-slate-400">({c.symbol})</span></span>
                    <span className="text-[10px] text-slate-400 truncate max-w-[120px]">{c.name}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <span className="text-xs text-slate-400">=</span>
                    <input
                      type="text"
                      value={editingRates[c.code] || ""}
                      onChange={(e) => handleEditRateChange(c.code, e.target.value)}
                      disabled={c.code === "USD"}
                      className={`w-24 text-right px-2 py-1 bg-slate-50 border border-slate-100 rounded-lg text-xs font-medium focus:outline-none focus:ring-1 focus:ring-amber-500 focus:bg-white ${c.code === "USD" ? "opacity-50" : ""}`}
                    />
                    <span className="text-xs text-slate-400 font-medium">USD</span>
                  </div>
                </div>
              ))}
              {filteredCurrencies.length === 0 && (
                <p className="text-xs text-slate-400 text-center py-4">No currencies found</p>
              )}
            </div>

            <button
              onClick={saveEditedRates}
              className="w-full mt-2 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-medium py-2 rounded-xl text-xs flex items-center justify-center space-x-1.5 transition-all shadow-sm shadow-amber-500/10"
              id="btn-save-rates"
            >
              <Save className="w-4 h-4" />
              <span>Save Custom Offline Rates</span>
            </button>
          </div>
        ) : (
          /* Main Converter View */
          <div className="space-y-4">
            {/* Rates Cache Indicator */}
            <div className="bg-amber-50/50 border border-amber-100/50 p-3 rounded-xl flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-amber-600 shrink-0" />
                <div className="text-[11px] text-slate-600">
                  <span className="font-medium text-slate-700">Offline cached rates:</span> {new Date(lastSync).toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'short' })}
                </div>
              </div>
              <button 
                onClick={handleSimulatedOnlineSync}
                className="text-[10px] font-semibold text-amber-700 hover:text-amber-800 bg-amber-100 hover:bg-amber-200/80 transition-colors py-1 px-2.5 rounded-lg"
                id="btn-simulate-sync"
              >
                Sync (Offline)
              </button>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              {/* Input Amount */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Amount to Convert</label>
                <div className="relative">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={amount}
                    onChange={handleAmountChange}
                    className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-100 rounded-xl text-base font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 focus:bg-white transition-all"
                    placeholder="Enter amount..."
                    id="input-currency-amount"
                  />
                  <span className="absolute right-4 top-3.5 text-xs font-semibold text-slate-400">{baseCode}</span>
                </div>
              </div>

              {/* Selectors Row */}
              <div className="flex items-center justify-between space-x-2">
                {/* Source Currency */}
                <div className="flex-1 space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase">From</label>
                  <select
                    value={baseCode}
                    onChange={(e) => {
                      setBaseCode(e.target.value);
                      onAddDataSaved(0.05);
                    }}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-100 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    id="select-base-currency"
                  >
                    {currencies.map(c => (
                      <option key={c.code} value={c.code}>
                        {c.code} - {c.symbol}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Swap Button */}
                <div className="pt-4 shrink-0">
                  <button
                    onClick={handleSwap}
                    className="p-2.5 bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-600 rounded-full transition-colors"
                    id="btn-swap-currency"
                    title="Swap Currencies"
                  >
                    <ArrowUpDown className="w-4 h-4" />
                  </button>
                </div>

                {/* Target Currency */}
                <div className="flex-1 space-y-1">
                  <label className="text-[10px] font-semibold text-slate-400 uppercase">To</label>
                  <select
                    value={targetCode}
                    onChange={(e) => {
                      setTargetCode(e.target.value);
                      onAddDataSaved(0.05);
                    }}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-100 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    id="select-target-currency"
                  >
                    {currencies.map(c => (
                      <option key={c.code} value={c.code}>
                        {c.code} - {c.symbol}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Conversion Result Display */}
              <div className="bg-slate-50 p-4 rounded-xl border border-dashed border-slate-100 text-center space-y-1">
                <span className="text-xs text-slate-400 font-medium">Converted Value</span>
                <div className="text-2xl font-bold text-slate-900 tracking-tight" id="currency-result-val">
                  {targetCurrency?.symbol} {calculateConversion()}
                </div>
                <div className="text-[10px] text-slate-400 font-medium">
                  1 {baseCode} ≈ {baseCurrency && targetCurrency ? (baseCurrency.rateToUSD / targetCurrency.rateToUSD).toFixed(5) : "0"} {targetCode}
                </div>
              </div>
            </div>

            {/* Offline Exchange Fact Card */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-2">
              <h4 className="text-xs font-semibold text-slate-800 flex items-center space-x-1">
                <Info className="w-3.5 h-3.5 text-amber-500" />
                <span>Nomad Tip: Multi-Tier Rates</span>
              </h4>
              <p className="text-[11px] text-slate-500 leading-normal">
                Some countries like Argentina, Egypt, or Venezuela have dynamic parallel street rates ("Blue dollar", etc.) that are much better than the bank rate. 
                Use the <strong className="text-amber-600 font-semibold">Edit Rates</strong> tool on the top-right to override our default cached rate to match your real street-exchange rate!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
