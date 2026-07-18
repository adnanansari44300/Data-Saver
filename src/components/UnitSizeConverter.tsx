/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Scale, 
  Ruler, 
  Thermometer, 
  Gauge, 
  Shirt, 
  RefreshCw,
  Info,
  Utensils,
  Fuel,
  ChevronRight
} from "lucide-react";
import { SIZE_TABLES } from "../data/sizeData";
import { SizeTable } from "../types";

interface Props {
  onAddDataSaved: (kb: number) => void;
}

type TabType = "clothing" | "cooking" | "fuel" | "metrics";
type UnitType = "temp" | "length" | "weight" | "speed";

export default function UnitSizeConverter({ onAddDataSaved }: Props) {
  const [activeTab, setActiveTab] = useState<TabType>("clothing");
  
  // ==================== CLOTHING SIZES STATE ====================
  const [selectedGender, setSelectedGender] = useState<"Men" | "Women">("Men");
  const [selectedSizeCat, setSelectedSizeCat] = useState<"Shoes" | "Tops" | "Bottoms">("Shoes");
  const [selectedSizeIndex, setSelectedSizeIndex] = useState<number>(2); // Default US 8 or M

  // ==================== COOKING CONVERTER STATE ====================
  const [cookingIngredient, setCookingIngredient] = useState<"water" | "flour" | "sugar">("water");
  const [cookingFromUnit, setCookingFromUnit] = useState<string>("cup");
  const [cookingToUnit, setCookingToUnit] = useState<string>("ml");
  const [cookingInput, setCookingInput] = useState<string>("1");
  const [cookingResult, setCookingResult] = useState<string>("240.00");

  // ==================== FUEL EFFICIENCY STATE ====================
  const [fuelFromUnit, setFuelFromUnit] = useState<string>("mpg_us");
  const [fuelToUnit, setFuelToUnit] = useState<string>("l100");
  const [fuelInput, setFuelInput] = useState<string>("25");
  const [fuelResult, setFuelResult] = useState<string>("9.41");

  // ==================== GENERAL METRICS STATE ====================
  const [unitType, setUnitType] = useState<UnitType>("temp");
  const [inputValue, setInputValue] = useState<string>("25");
  const [convertedValue, setConvertedValue] = useState<string>("77.00");
  const [fromUnit, setFromUnit] = useState<string>("C");
  const [toUnit, setToUnit] = useState<string>("F");

  // ==================== COOKING CONVERSION LOGIC ====================
  const calculateCookingConversion = (val: number, ingredient: "water" | "flour" | "sugar", from: string, to: string): number => {
    const densities = {
      water: 1.0,
      flour: 0.5,    // 120g per 240ml cup
      sugar: 0.833   // 200g per 240ml cup
    };
    
    const volumes: Record<string, number> = {
      cup: 240,
      tbsp: 14.787,
      tsp: 4.929,
      fl_oz: 29.574,
      ml: 1
    };

    const density = densities[ingredient];

    // Convert from input unit to standard ml volume
    let mlValue = 0;
    if (from === "g") {
      mlValue = val / density;
    } else {
      mlValue = val * (volumes[from] || 1);
    }

    // Convert standard ml volume to target unit
    let result = 0;
    if (to === "g") {
      result = mlValue * density;
    } else {
      result = mlValue / (volumes[to] || 1);
    }

    return result;
  };

  const handleCookingValueChange = (valStr: string, ingredient = cookingIngredient, from = cookingFromUnit, to = cookingToUnit) => {
    setCookingInput(valStr);
    const valNum = parseFloat(valStr);
    if (!isNaN(valNum)) {
      const result = calculateCookingConversion(valNum, ingredient, from, to);
      setCookingResult(result.toFixed(2));
      onAddDataSaved(0.08);
    } else {
      setCookingResult("");
    }
  };

  const handleCookingSwap = () => {
    const prevFrom = cookingFromUnit;
    setCookingFromUnit(cookingToUnit);
    setCookingToUnit(prevFrom);
    setCookingInput(cookingResult);
    setCookingResult(cookingInput);
    onAddDataSaved(0.05);
  };

  const handleCookingIngredientChange = (ing: "water" | "flour" | "sugar") => {
    setCookingIngredient(ing);
    handleCookingValueChange(cookingInput, ing, cookingFromUnit, cookingToUnit);
  };

  // ==================== FUEL CONVERSION LOGIC ====================
  const calculateFuelConversion = (val: number, from: string, to: string): number => {
    if (val <= 0) return 0;
    
    // Convert source to km/L first
    let kml = 0;
    if (from === "kml") kml = val;
    else if (from === "mpg_us") kml = val * 0.425144;
    else if (from === "mpg_uk") kml = val * 0.354006;
    else if (from === "l100") kml = 100 / val;

    // Convert km/L to target
    if (to === "kml") return kml;
    if (to === "mpg_us") return kml / 0.425144;
    if (to === "mpg_uk") return kml / 0.354006;
    if (to === "l100") return 100 / kml;

    return val;
  };

  const handleFuelValueChange = (valStr: string, from = fuelFromUnit, to = fuelToUnit) => {
    setFuelInput(valStr);
    const valNum = parseFloat(valStr);
    if (!isNaN(valNum) && valNum > 0) {
      const result = calculateFuelConversion(valNum, from, to);
      setFuelResult(result.toFixed(2));
      onAddDataSaved(0.08);
    } else {
      setFuelResult("");
    }
  };

  const handleFuelSwap = () => {
    const prevFrom = fuelFromUnit;
    setFuelFromUnit(fuelToUnit);
    setFuelToUnit(prevFrom);
    setFuelInput(fuelResult);
    setFuelResult(fuelInput);
    onAddDataSaved(0.05);
  };

  // ==================== GENERAL METRICS CONVERSION LOGIC ====================
  const calculateUnitConversion = (val: number, type: UnitType, from: string, to: string): number => {
    if (type === "temp") {
      if (from === "C" && to === "F") return (val * 9/5) + 32;
      if (from === "F" && to === "C") return (val - 32) * 5/9;
    }
    if (type === "length") {
      if (from === "km" && to === "mi") return val * 0.621371;
      if (from === "mi" && to === "km") return val / 0.621371;
      if (from === "m" && to === "ft") return val * 3.28084;
      if (from === "ft" && to === "m") return val / 3.28084;
    }
    if (type === "weight") {
      if (from === "kg" && to === "lb") return val * 2.20462;
      if (from === "lb" && to === "kg") return val / 2.20462;
      if (from === "g" && to === "oz") return val * 0.035274;
      if (from === "oz" && to === "g") return val / 0.035274;
    }
    if (type === "speed") {
      if (from === "kmh" && to === "mph") return val * 0.621371;
      if (from === "mph" && to === "kmh") return val / 0.621371;
    }
    return val;
  };

  const handleUnitValueChange = (valStr: string) => {
    setInputValue(valStr);
    const valNum = parseFloat(valStr);
    if (!isNaN(valNum)) {
      const result = calculateUnitConversion(valNum, unitType, fromUnit, toUnit);
      setConvertedValue(result.toFixed(2));
      onAddDataSaved(0.08);
    } else {
      setConvertedValue("");
    }
  };

  const handleUnitSwap = () => {
    const prevFrom = fromUnit;
    setFromUnit(toUnit);
    setToUnit(prevFrom);
    
    setInputValue(convertedValue);
    setConvertedValue(inputValue);
    onAddDataSaved(0.05);
  };

  const selectUnitCategory = (type: UnitType) => {
    setUnitType(type);
    let defaults = { from: "", to: "", val: "" };
    if (type === "temp") defaults = { from: "C", to: "F", val: "25" };
    else if (type === "length") defaults = { from: "km", to: "mi", val: "10" };
    else if (type === "weight") defaults = { from: "kg", to: "lb", val: "70" };
    else if (type === "speed") defaults = { from: "kmh", to: "mph", val: "100" };

    setFromUnit(defaults.from);
    setToUnit(defaults.to);
    setInputValue(defaults.val);
    
    const num = parseFloat(defaults.val);
    const result = calculateUnitConversion(num, type, defaults.from, defaults.to);
    setConvertedValue(result.toFixed(2));
    onAddDataSaved(0.15);
  };

  const getUnitIcon = (type: UnitType) => {
    switch (type) {
      case "temp": return <Thermometer className="w-4 h-4" />;
      case "length": return <Ruler className="w-4 h-4" />;
      case "weight": return <Scale className="w-4 h-4" />;
      case "speed": return <Gauge className="w-4 h-4" />;
    }
  };

  // Sizing helper
  const sizeTable = SIZE_TABLES.find(t => t.category === selectedSizeCat && t.gender === selectedGender) as SizeTable;
  const sizeList = sizeTable?.sizes || [];
  const selectedMapping = sizeList[selectedSizeIndex] || sizeList[0];

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-800" id="unit-size-converter">
      
      {/* Category Tabs Navigation */}
      <div className="bg-white px-3 pt-3 pb-1 border-b border-slate-100 flex flex-col shrink-0 space-y-2">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-teal-50 rounded-lg text-teal-600">
            <RefreshCw className="w-4 h-4" id="converter-icon" />
          </div>
          <div>
            <h2 className="text-xs font-extrabold text-slate-900 leading-none">Travel Conversion Center</h2>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">Offline-optimized metrics & fits</p>
          </div>
        </div>

        {/* Scrollable Sub-Tabs */}
        <div className="flex space-x-1 overflow-x-auto pb-1 scrollbar-none" id="converter-category-tabs">
          <button
            onClick={() => {
              setActiveTab("clothing");
              onAddDataSaved(0.05);
            }}
            className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all shrink-0 border flex items-center space-x-1 ${
              activeTab === "clothing" 
                ? "bg-teal-600 text-white border-teal-700 shadow-xs" 
                : "bg-white text-slate-500 border-slate-100 hover:text-slate-800 hover:bg-slate-50"
            }`}
            id="tab-clothing"
          >
            <Shirt className="w-3.5 h-3.5" />
            <span>Clothing Sizes</span>
          </button>

          <button
            onClick={() => {
              setActiveTab("cooking");
              onAddDataSaved(0.05);
            }}
            className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all shrink-0 border flex items-center space-x-1 ${
              activeTab === "cooking" 
                ? "bg-teal-600 text-white border-teal-700 shadow-xs" 
                : "bg-white text-slate-500 border-slate-100 hover:text-slate-800 hover:bg-slate-50"
            }`}
            id="tab-cooking"
          >
            <Utensils className="w-3.5 h-3.5" />
            <span>Cooking Measures</span>
          </button>

          <button
            onClick={() => {
              setActiveTab("fuel");
              onAddDataSaved(0.05);
            }}
            className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all shrink-0 border flex items-center space-x-1 ${
              activeTab === "fuel" 
                ? "bg-teal-600 text-white border-teal-700 shadow-xs" 
                : "bg-white text-slate-500 border-slate-100 hover:text-slate-800 hover:bg-slate-50"
            }`}
            id="tab-fuel"
          >
            <Fuel className="w-3.5 h-3.5" />
            <span>Fuel Efficiency</span>
          </button>

          <button
            onClick={() => {
              setActiveTab("metrics");
              onAddDataSaved(0.05);
            }}
            className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all shrink-0 border flex items-center space-x-1 ${
              activeTab === "metrics" 
                ? "bg-teal-600 text-white border-teal-700 shadow-xs" 
                : "bg-white text-slate-500 border-slate-100 hover:text-slate-800 hover:bg-slate-50"
            }`}
            id="tab-metrics"
          >
            <Scale className="w-3.5 h-3.5" />
            <span>General Metrics</span>
          </button>
        </div>
      </div>

      {/* Main Tab Content Panel */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        
        {/* ==================== TAB 1: CLOTHING SIZES ==================== */}
        {activeTab === "clothing" && (
          <div className="space-y-4" id="pane-clothing">
            
            {/* Filter controls card */}
            <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-xs space-y-3">
              <div className="grid grid-cols-2 gap-3">
                {/* Gender */}
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Gender Profile</label>
                  <div className="flex bg-slate-100 rounded-xl p-1 shrink-0">
                    <button
                      onClick={() => {
                        setSelectedGender("Men");
                        setSelectedSizeIndex(0);
                        onAddDataSaved(0.05);
                      }}
                      className={`flex-1 py-1.5 text-[11px] font-bold rounded-lg transition-all ${
                        selectedGender === "Men" ? "bg-white text-slate-850 shadow-xs" : "text-slate-500 hover:text-slate-700"
                      }`}
                    >
                      Men
                    </button>
                    <button
                      onClick={() => {
                        setSelectedGender("Women");
                        setSelectedSizeIndex(0);
                        onAddDataSaved(0.05);
                      }}
                      className={`flex-1 py-1.5 text-[11px] font-bold rounded-lg transition-all ${
                        selectedGender === "Women" ? "bg-white text-slate-850 shadow-xs" : "text-slate-500 hover:text-slate-700"
                      }`}
                    >
                      Women
                    </button>
                  </div>
                </div>

                {/* Clothing Category */}
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Category</label>
                  <select
                    value={selectedSizeCat}
                    onChange={(e) => {
                      setSelectedSizeCat(e.target.value as any);
                      setSelectedSizeIndex(0);
                      onAddDataSaved(0.1);
                    }}
                    className="w-full px-2 py-2 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-500"
                    id="select-size-category"
                  >
                    <option value="Shoes">👟 Shoes & Footwear</option>
                    <option value="Tops">👕 Tops / Shirts</option>
                    <option value="Bottoms">👖 Bottoms / Pants</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Sizing Comparison Grid */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center space-x-1">
                  <Shirt className="w-3.5 h-3.5 text-teal-600" />
                  <span>Interactive Size Matrix</span>
                </h3>
                <span className="text-[9px] bg-teal-50 text-teal-700 font-bold px-2 py-0.5 rounded-full border border-teal-100">
                  Select a size
                </span>
              </div>

              {/* Slider / Carousel US Size Selector */}
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Your Familiar US Size</label>
                <div className="flex space-x-1.5 overflow-x-auto pb-2 scrollbar-none" id="size-selector-carousel">
                  {sizeList.map((item, idx) => {
                    const isSelected = selectedSizeIndex === idx;
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          setSelectedSizeIndex(idx);
                          onAddDataSaved(0.05);
                        }}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 transition-all border ${
                          isSelected 
                            ? "bg-teal-500 border-teal-600 text-white shadow-sm" 
                            : "bg-slate-50 hover:bg-slate-100 border-slate-100 text-slate-600"
                        }`}
                        id={`btn-select-size-${idx}`}
                      >
                        {item.us}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sizing Outputs Grid */}
              <div className="grid grid-cols-4 gap-2 text-center" id="size-outputs-grid">
                <div className="bg-slate-50/50 p-2 rounded-xl border border-slate-100 space-y-0.5">
                  <span className="text-[9px] font-extrabold text-slate-400 uppercase">US</span>
                  <div className="text-sm font-black text-slate-800" id="size-us-val">{selectedMapping?.us || "-"}</div>
                </div>

                <div className="bg-slate-50/50 p-2 rounded-xl border border-slate-100 space-y-0.5">
                  <span className="text-[9px] font-extrabold text-slate-400 uppercase">UK</span>
                  <div className="text-sm font-black text-slate-800" id="size-uk-val">{selectedMapping?.uk || "-"}</div>
                </div>

                <div className="bg-slate-50/50 p-2 rounded-xl border border-slate-100 space-y-0.5">
                  <span className="text-[9px] font-extrabold text-slate-400 uppercase">Europe</span>
                  <div className="text-sm font-black text-slate-800" id="size-eu-val">{selectedMapping?.eu || "-"}</div>
                </div>

                <div className="bg-slate-50/50 p-2 rounded-xl border border-slate-100 space-y-0.5">
                  <span className="text-[9px] font-extrabold text-slate-400 uppercase">Japan</span>
                  <div className="text-sm font-black text-slate-800" id="size-jp-val">{selectedMapping?.jp || "-"}</div>
                </div>
              </div>
            </div>

            {/* Advisory note */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-1.5">
              <h4 className="text-xs font-bold text-slate-800 flex items-center space-x-1">
                <Info className="w-3.5 h-3.5 text-teal-500" />
                <span>Nomad Tip: Shopping Fit Variances</span>
              </h4>
              <p className="text-[10px] text-slate-500 leading-normal">
                European cuts tend to run slimmer/more tailored. Japanese clothing sizes can occasionally run 1 to 2 scales smaller than US equivalents. Always request physical dimensions when looking at local independent boutique stores!
              </p>
            </div>
          </div>
        )}

        {/* ==================== TAB 2: COOKING MEASUREMENTS ==================== */}
        {activeTab === "cooking" && (
          <div className="space-y-4" id="pane-cooking">
            
            {/* Ingredient Selector for Density Scaling */}
            <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-xs space-y-2">
              <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Scale Ingredient Density</label>
              <div className="grid grid-cols-3 gap-1.5">
                {(["water", "flour", "sugar"] as const).map((ing) => {
                  const isSelected = cookingIngredient === ing;
                  return (
                    <button
                      key={ing}
                      onClick={() => handleCookingIngredientChange(ing)}
                      className={`py-1.5 text-xs font-bold rounded-xl border transition-all ${
                        isSelected 
                          ? "bg-teal-50 border-teal-200 text-teal-800 shadow-2xs" 
                          : "bg-slate-50/50 hover:bg-slate-100 border-slate-100 text-slate-500"
                      }`}
                    >
                      <span className="capitalize">{ing}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cooking interactive converter card */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-4">
              <div className="flex items-center space-x-2">
                <span className="text-[9px] font-extrabold text-teal-700 uppercase tracking-wider bg-teal-50 px-2 py-0.5 rounded-full border border-teal-100">
                  Cooking Volume & Weight
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Source Input */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">From Unit</label>
                    <select
                      value={cookingFromUnit}
                      onChange={(e) => {
                        setCookingFromUnit(e.target.value);
                        handleCookingValueChange(cookingInput, cookingIngredient, e.target.value, cookingToUnit);
                      }}
                      className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none"
                    >
                      <option value="cup">Cup (US)</option>
                      <option value="tbsp">Tablespoon (tbsp)</option>
                      <option value="tsp">Teaspoon (tsp)</option>
                      <option value="fl_oz">Fluid Oz (fl oz)</option>
                      <option value="ml">Milliliter (ml)</option>
                      <option value="g">Grams (g)</option>
                    </select>
                  </div>
                  <input
                    type="number"
                    value={cookingInput}
                    onChange={(e) => handleCookingValueChange(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-150 rounded-xl text-sm font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500 focus:bg-white"
                  />
                </div>

                {/* Swap Row */}
                <div className="flex items-center justify-center">
                  <button
                    onClick={handleCookingSwap}
                    className="py-1 px-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-all text-[11px] font-bold flex items-center space-x-1 active:scale-95"
                    title="Swap units"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Swap Units</span>
                  </button>
                </div>

                {/* Target Output */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">To Unit</label>
                    <select
                      value={cookingToUnit}
                      onChange={(e) => {
                        setCookingToUnit(e.target.value);
                        handleCookingValueChange(cookingInput, cookingIngredient, cookingFromUnit, e.target.value);
                      }}
                      className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none"
                    >
                      <option value="cup">Cup (US)</option>
                      <option value="tbsp">Tablespoon (tbsp)</option>
                      <option value="tsp">Teaspoon (tsp)</option>
                      <option value="fl_oz">Fluid Oz (fl oz)</option>
                      <option value="ml">Milliliter (ml)</option>
                      <option value="g">Grams (g)</option>
                    </select>
                  </div>
                  <div className="w-full px-3 py-2 bg-slate-50 border border-slate-150 rounded-xl text-sm font-black text-slate-800">
                    {cookingResult || "0"}
                  </div>
                </div>
              </div>
            </div>

            {/* Cooking Cheat Sheet Card */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-2">
              <h4 className="text-xs font-bold text-slate-850 flex items-center space-x-1">
                <Utensils className="w-4 h-4 text-teal-600" />
                <span>Standard Cooking Ratios (US)</span>
              </h4>
              <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-500">
                <div className="bg-slate-50 p-1.5 rounded">• 1 Cup = 16 Tablespoons</div>
                <div className="bg-slate-50 p-1.5 rounded">• 1 Cup = 48 Teaspoons</div>
                <div className="bg-slate-50 p-1.5 rounded">• 1 Tablespoon = 3 Teaspoons</div>
                <div className="bg-slate-50 p-1.5 rounded">• 1 Fluid Ounce = 2 Tablespoons</div>
              </div>
            </div>

          </div>
        )}

        {/* ==================== TAB 3: FUEL EFFICIENCY ==================== */}
        {activeTab === "fuel" && (
          <div className="space-y-4" id="pane-fuel">
            
            {/* Fuel interactive converter card */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-4">
              <div className="flex items-center space-x-2">
                <span className="text-[9px] font-extrabold text-teal-700 uppercase tracking-wider bg-teal-50 px-2 py-0.5 rounded-full border border-teal-100">
                  Global Fuel Mileage Converter
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Source Input */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">From Unit</label>
                    <select
                      value={fuelFromUnit}
                      onChange={(e) => {
                        setFuelFromUnit(e.target.value);
                        handleFuelValueChange(fuelInput, e.target.value, fuelToUnit);
                      }}
                      className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none"
                    >
                      <option value="mpg_us">MPG (US)</option>
                      <option value="mpg_uk">MPG (UK)</option>
                      <option value="l100">Liters / 100km (L/100km)</option>
                      <option value="kml">Kilometer / Liter (km/L)</option>
                    </select>
                  </div>
                  <input
                    type="number"
                    value={fuelInput}
                    onChange={(e) => handleFuelValueChange(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-150 rounded-xl text-sm font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500 focus:bg-white"
                  />
                </div>

                {/* Swap Row */}
                <div className="flex items-center justify-center">
                  <button
                    onClick={handleFuelSwap}
                    className="py-1 px-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-all text-[11px] font-bold flex items-center space-x-1 active:scale-95"
                    title="Swap units"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Swap Units</span>
                  </button>
                </div>

                {/* Target Output */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">To Unit</label>
                    <select
                      value={fuelToUnit}
                      onChange={(e) => {
                        setFuelToUnit(e.target.value);
                        handleFuelValueChange(fuelInput, fuelFromUnit, e.target.value);
                      }}
                      className="bg-transparent text-xs font-bold text-slate-700 focus:outline-none"
                    >
                      <option value="mpg_us">MPG (US)</option>
                      <option value="mpg_uk">MPG (UK)</option>
                      <option value="l100">Liters / 100km (L/100km)</option>
                      <option value="kml">Kilometer / Liter (km/L)</option>
                    </select>
                  </div>
                  <div className="w-full px-3 py-2 bg-slate-50 border border-slate-150 rounded-xl text-sm font-black text-slate-800">
                    {fuelResult || "0"}
                  </div>
                </div>
              </div>
            </div>

            {/* Fuel Efficiency Practical Advice Card */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-2">
              <h4 className="text-xs font-bold text-slate-850 flex items-center space-x-1">
                <Fuel className="w-4 h-4 text-teal-600" />
                <span>Roadtrip Consumption Quick Reference</span>
              </h4>
              <div className="text-[10px] text-slate-500 space-y-2 leading-relaxed">
                <p>
                  ⚡ <strong>Note:</strong> Liters per 100 Kilometers (L/100km) is the standard consumption measure in continental Europe. Lower values are more efficient!
                </p>
                <div className="grid grid-cols-2 gap-1.5 text-[9px] font-mono bg-slate-50 p-2 rounded">
                  <div>• 30 MPG (US) ≈ 7.8 L/100km (Good)</div>
                  <div>• 20 MPG (US) ≈ 11.8 L/100km (Moderate)</div>
                  <div>• 40 MPG (US) ≈ 5.9 L/100km (Excellent)</div>
                  <div>• 15 MPG (US) ≈ 15.7 L/100km (Heavy)</div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ==================== TAB 4: GENERAL METRICS ==================== */}
        {activeTab === "metrics" && (
          <div className="space-y-4" id="pane-metrics">
            
            {/* Horizontal Sub-Category Switcher */}
            <div className="grid grid-cols-4 gap-1.5" id="unit-type-grid">
              {(["temp", "length", "weight", "speed"] as UnitType[]).map((type) => {
                const isSelected = unitType === type;
                return (
                  <button
                    key={type}
                    onClick={() => selectUnitCategory(type)}
                    className={`py-2 rounded-xl text-[11px] font-bold flex flex-col items-center justify-center space-y-1 transition-all border ${
                      isSelected 
                        ? "bg-teal-50 border-teal-200 text-teal-800 shadow-2xs" 
                        : "bg-white hover:bg-slate-50 border-slate-100 text-slate-500 hover:text-slate-700"
                    }`}
                    id={`btn-unit-type-${type}`}
                  >
                    {getUnitIcon(type)}
                    <span className="capitalize">{type === 'temp' ? 'Temp' : type}</span>
                  </button>
                );
              })}
            </div>

            {/* Metric calculator body */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-4">
              <div className="flex items-center space-x-2">
                <span className="text-[9px] font-extrabold text-teal-700 uppercase tracking-wider bg-teal-50 px-2 py-0.5 rounded-full border border-teal-100">
                  {unitType} Calculator
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Source Input */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">From Unit</label>
                    <span className="text-xs font-bold text-slate-700">
                      {fromUnit === "C" ? "°Celsius" : fromUnit === "F" ? "°Fahrenheit" : fromUnit}
                    </span>
                  </div>
                  <input
                    type="number"
                    value={inputValue}
                    onChange={(e) => handleUnitValueChange(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-150 rounded-xl text-sm font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500 focus:bg-white"
                    id="input-unit-val"
                  />
                </div>

                {/* Swap Row */}
                <div className="flex items-center justify-center">
                  <button
                    onClick={handleUnitSwap}
                    className="py-1 px-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-all text-[11px] font-bold flex items-center space-x-1 active:scale-95"
                    id="btn-swap-units"
                    title="Swap units"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Swap Units</span>
                  </button>
                </div>

                {/* Target Output */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Result</label>
                    <span className="text-xs font-bold text-teal-700">
                      {toUnit === "C" ? "°Celsius" : toUnit === "F" ? "°Fahrenheit" : toUnit}
                    </span>
                  </div>
                  <div className="w-full px-3 py-2 bg-slate-50 border border-slate-150 rounded-xl text-sm font-black text-slate-800" id="unit-result-val">
                    {convertedValue || "0"}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick reference guide info box based on type */}
            {unitType === "temp" && (
              <div className="bg-white p-3.5 rounded-2xl border border-slate-100 text-[10px] text-slate-500 leading-normal">
                💡 <strong>Temperature Survival Tip:</strong> 0°C is Freezing (32°F). 20°C is standard room temp (68°F). 30°C is warm beach weather (86°F). 40°C is extreme high fever/desert weather (104°F).
              </div>
            )}
            {unitType === "length" && (
              <div className="bg-white p-3.5 rounded-2xl border border-slate-100 text-[10px] text-slate-500 leading-normal space-y-1">
                <div>• 1 Kilometer ≈ 0.62 Miles</div>
                <div>• 1 Meter ≈ 3.28 Feet</div>
                <div>• 1 Foot ≈ 0.30 Meters</div>
              </div>
            )}
            {unitType === "weight" && (
              <div className="bg-white p-3.5 rounded-2xl border border-slate-100 text-[10px] text-slate-500 leading-normal space-y-1">
                <div>• 1 Kilogram ≈ 2.20 Pounds (lbs)</div>
                <div>• 100 Grams ≈ 3.52 Ounces (oz)</div>
              </div>
            )}
            {unitType === "speed" && (
              <div className="bg-white p-3.5 rounded-2xl border border-slate-100 text-[10px] text-slate-500 leading-normal">
                💡 <strong>Driving Advice:</strong> 50 km/h is roughly 31 mph (standard urban residential limit). 100 km/h is roughly 62 mph (standard rural/highway limit). Watch local traffic signs carefully!
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
