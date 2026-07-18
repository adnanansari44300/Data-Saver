/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  CheckSquare, 
  Square, 
  Plus, 
  Trash2, 
  Briefcase, 
  PlaneTakeoff,
  AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
  category: "survival" | "documents" | "gadgets" | "custom";
}

const DEFAULT_CHECKLIST: ChecklistItem[] = [
  { id: "1", text: "Download offline region in Google Maps", completed: false, category: "survival" },
  { id: "2", text: "Activate local eSIM or purchase physical international SIM", completed: false, category: "survival" },
  { id: "3", text: "Take photo of physical passport & save locally to phone photo album", completed: false, category: "documents" },
  { id: "4", text: "Verify local wall plug socket type & buy universal adapter", completed: false, category: "gadgets" },
  { id: "5", text: "Notify credit/debit card banks of international travel dates", completed: false, category: "documents" },
  { id: "6", text: "Save PDF of flight itinerary & hotel address completely offline", completed: false, category: "documents" },
  { id: "7", text: "Pack thermal underwear or layer garments for climate shock", completed: false, category: "custom" },
  { id: "8", text: "Charge all external power banks to 100% capacity", completed: false, category: "gadgets" }
];

const PRE_TRIP_KEY = "data_saver_travel_checklist";

interface Props {
  onAddDataSaved: (kb: number) => void;
}

export default function TravelPrepList({ onAddDataSaved }: Props) {
  const [items, setItems] = useState<ChecklistItem[]>([]);
  const [newItemText, setNewItemText] = useState<string>("");
  const [selectedCat, setSelectedCat] = useState<"all" | "survival" | "documents" | "gadgets">("all");

  useEffect(() => {
    const saved = localStorage.getItem(PRE_TRIP_KEY);
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse travel checklist, using default", e);
        setItems(DEFAULT_CHECKLIST);
      }
    } else {
      setItems(DEFAULT_CHECKLIST);
    }
  }, []);

  const saveItems = (newItems: ChecklistItem[]) => {
    setItems(newItems);
    localStorage.setItem(PRE_TRIP_KEY, JSON.stringify(newItems));
  };

  const toggleItem = (id: string) => {
    const updated = items.map(item => {
      if (item.id === id) {
        const nextState = !item.completed;
        // Simulate local credit
        onAddDataSaved(0.1);
        return { ...item, completed: nextState };
      }
      return item;
    });
    saveItems(updated);
  };

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemText.trim()) return;

    const newItem: ChecklistItem = {
      id: Date.now().toString(),
      text: newItemText.trim(),
      completed: false,
      category: "custom"
    };

    const updated = [...items, newItem];
    saveItems(updated);
    setNewItemText("");
    onAddDataSaved(0.15); // Saved loading complex task lists from cloud server!
  };

  const deleteItem = (id: string) => {
    const updated = items.filter(item => item.id !== id);
    saveItems(updated);
    onAddDataSaved(0.05);
  };

  const clearCompleted = () => {
    if (window.confirm("Clear all checked travel preparations?")) {
      const updated = items.filter(item => !item.completed);
      saveItems(updated);
      onAddDataSaved(0.2);
    }
  };

  const filteredItems = items.filter(item => {
    if (selectedCat === "all") return true;
    return item.category === selectedCat;
  });

  const completionRate = items.length > 0 
    ? Math.round((items.filter(i => i.completed).length / items.length) * 100)
    : 0;

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-800" id="travel-prep-checklist">
      {/* Header */}
      <div className="bg-white p-4 border-b border-slate-100 flex flex-col shrink-0 space-y-3">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-emerald-50 rounded-xl text-emerald-600">
              <Briefcase className="w-5 h-5" id="prep-icon" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900 leading-tight">Pre-Trip checklist</h2>
              <p className="text-xs text-slate-500">Offline travel preparedness</p>
            </div>
          </div>
          
          <button
            onClick={clearCompleted}
            className="text-[10px] font-semibold text-slate-400 hover:text-slate-600 border border-slate-100 rounded-lg px-2 py-1 transition-all"
            id="btn-clear-completed"
          >
            Clear Checked
          </button>
        </div>

        {/* Progress bar */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] font-bold text-slate-400">
            <span>READY FOR TAKEOFF</span>
            <span className="text-emerald-600">{completionRate}% COMPLETE</span>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div 
              className="bg-emerald-500 h-full transition-all duration-500 rounded-full" 
              style={{ width: `${completionRate}%` }}
              id="prep-progress-bar"
            />
          </div>
        </div>

        {/* Category filtering pills */}
        <div className="flex space-x-1 overflow-x-auto pb-0.5 scrollbar-none" id="prep-filter-pills">
          {(["all", "survival", "documents", "gadgets"] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3 py-1 rounded-full text-[10px] font-semibold capitalize shrink-0 transition-all ${
                selectedCat === cat 
                  ? "bg-emerald-600 text-white shadow-xs" 
                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              }`}
              id={`btn-prep-filter-${cat}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Input Form */}
        <form onSubmit={addItem} className="flex space-x-2 bg-white p-2.5 rounded-2xl border border-slate-100 shadow-xs" id="add-prep-form">
          <input
            type="text"
            placeholder="Add custom pre-trip preparation..."
            value={newItemText}
            onChange={(e) => setNewItemText(e.target.value)}
            className="flex-1 bg-transparent border-0 text-xs px-2 focus:outline-none focus:ring-0 text-slate-700 placeholder-slate-400 font-medium"
            id="input-prep-item"
          />
          <button
            type="submit"
            className="p-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition-colors shrink-0"
            id="btn-add-prep-item"
          >
            <Plus className="w-4 h-4" />
          </button>
        </form>

        {/* Dynamic Items list */}
        <div className="space-y-2" id="prep-items-list">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              className={`bg-white px-3 py-2.5 rounded-xl border border-slate-100 shadow-2xs flex items-center justify-between group transition-all ${
                item.completed ? "opacity-60 bg-slate-50/50" : ""
              }`}
            >
              <button 
                onClick={() => toggleItem(item.id)}
                className="flex items-center space-x-3 text-left flex-1 select-none pr-3"
                id={`btn-toggle-prep-${item.id}`}
              >
                {item.completed ? (
                  <CheckSquare className="w-4 h-4 text-emerald-500 shrink-0" />
                ) : (
                  <Square className="w-4 h-4 text-slate-300 hover:text-slate-400 shrink-0" />
                )}
                <span className={`text-xs font-semibold text-slate-700 leading-normal ${
                  item.completed ? "line-through text-slate-400" : ""
                }`}>
                  {item.text}
                </span>
              </button>
              
              <button
                onClick={() => deleteItem(item.id)}
                className="p-1 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all rounded"
                id={`btn-delete-prep-${item.id}`}
                title="Delete prep item"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
          {filteredItems.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-100 p-6 space-y-2">
              <p className="text-xs text-slate-400 font-medium">No checklist items found</p>
              <p className="text-[10px] text-slate-400">Add a custom task to start planning your offline flight schedule!</p>
            </div>
          )}
        </div>

        {/* Warning card for travelers */}
        <div className="bg-amber-50/50 border border-amber-100 p-4 rounded-2xl space-y-2">
          <h4 className="text-xs font-bold text-amber-800 flex items-center space-x-1.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Digital Nomad Survival Warning</span>
          </h4>
          <p className="text-[11px] text-amber-700 leading-normal">
            Before stepping onto a plane, ensure you have ticked off at least the <strong className="font-semibold"> eSIM and Universal Adapter </strong> items. Being stuck in an airport with a dead phone battery and no cellular signal is the #1 cause of lost luggage or missing bookings!
          </p>
        </div>
      </div>
    </div>
  );
}
