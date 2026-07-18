import React, { useState, useEffect, useRef } from "react";
import { 
  Download, 
  MapPin, 
  Search, 
  Trash2, 
  Navigation, 
  AlertTriangle, 
  Info, 
  Compass, 
  Plus, 
  Minus, 
  RotateCcw, 
  BookOpen, 
  Code, 
  Check, 
  Sparkles, 
  ChevronRight,
  Phone,
  CheckCircle,
  Clock,
  Map,
  ArrowLeft
} from "lucide-react";
import { mapRegionsData } from "../data/mapData";
import { MapRegion, POI } from "../types";

interface OfflineMapsProps {
  onAddDataSaved: (kb: number) => void;
}

type ViewMode = "downloads" | "map" | "blueprint";

export default function OfflineMaps({ onAddDataSaved }: OfflineMapsProps) {
  // Navigation & view states
  const [viewMode, setViewMode] = useState<ViewMode>("downloads");
  const [selectedRegion, setSelectedRegion] = useState<MapRegion | null>(null);
  
  // Download simulation states
  const [downloadedIds, setDownloadedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("downloaded_map_ids");
    return saved ? JSON.parse(saved) : ["paris"]; // pre-download Paris for instant interactive wow factor
  });
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<number>(0);
  const [downloadSpeed, setDownloadSpeed] = useState<string>("0.0 MB/s");
  const [downloadPhase, setDownloadPhase] = useState<string>("");

  // Map navigation states
  const [zoom, setZoom] = useState<number>(1.2);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStart = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  
  // Map interaction states
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedPoi, setSelectedPoi] = useState<POI | null>(null);
  const [routingActive, setRoutingActive] = useState<boolean>(false);

  // My Hotel fixed starting location on map
  const hotelLocation = { name: "My Hotel (Offline HQ)", x: 50, y: 50 };

  // Sync downloads to localStorage
  useEffect(() => {
    localStorage.setItem("downloaded_map_ids", JSON.stringify(downloadedIds));
  }, [downloadedIds]);

  // Handle map download simulation
  const handleDownload = (region: MapRegion) => {
    if (downloadingId || downloadedIds.includes(region.id)) return;
    
    setDownloadingId(region.id);
    setDownloadProgress(0);
    setDownloadSpeed("3.8 MB/s");
    setDownloadPhase("Contacting OpenStreetMap...");

    const phases = [
      "Contacting OpenStreetMap...",
      "Requesting tile bounding box...",
      "Downloading Zoom levels 12-16...",
      "Compressing vector layers...",
      "Writing tiles: tile_14_829.png",
      "Writing tiles: tile_15_1658.png",
      "Writing tiles: tile_16_3317.png",
      "Indexing local cache database...",
      "Verifying checksum MD5..."
    ];

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 8) + 5;
      
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        
        // Finalize download
        setTimeout(() => {
          setDownloadedIds(prev => [...prev, region.id]);
          setDownloadingId(null);
          // Convert size to KB and award data saved telemetry to the global tracker
          const sizeKb = region.sizeMb * 1024;
          onAddDataSaved(sizeKb);
        }, 300);
      }

      setDownloadProgress(currentProgress);
      
      // Update speeds and phases randomly
      const randomSpeed = (3.5 + Math.random() * 2.5).toFixed(1);
      setDownloadSpeed(`${randomSpeed} MB/s`);
      
      const phaseIdx = Math.min(
        Math.floor((currentProgress / 100) * phases.length),
        phases.length - 1
      );
      setDownloadPhase(phases[phaseIdx]);
    }, 150);
  };

  // Delete local map tiles
  const handleDeleteMap = (regionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDownloadedIds(prev => prev.filter(id => id !== regionId));
    if (selectedRegion?.id === regionId) {
      setSelectedRegion(null);
      setViewMode("downloads");
    }
  };

  // Zoom controls
  const handleZoomIn = () => setZoom(z => Math.min(z + 0.3, 4));
  const handleZoomOut = () => setZoom(z => Math.max(z - 0.3, 0.8));
  const handleZoomReset = () => {
    setZoom(1.2);
    setPan({ x: 0, y: 0 });
    setSelectedPoi(null);
    setRoutingActive(false);
  };

  // Drag-to-pan handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch support for dragging on mobile simulator
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    setIsDragging(true);
    const touch = e.touches[0];
    dragStart.current = { x: touch.clientX - pan.x, y: touch.clientY - pan.y };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return;
    const touch = e.touches[0];
    setPan({
      x: touch.clientX - dragStart.current.x,
      y: touch.clientY - dragStart.current.y
    });
  };

  // Filter POIs based on search query
  const filteredPois = selectedRegion
    ? selectedRegion.pois.filter(poi =>
        poi.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        poi.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        poi.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleOpenMap = (region: MapRegion) => {
    setSelectedRegion(region);
    setZoom(1.3);
    setPan({ x: 0, y: 0 });
    setSelectedPoi(null);
    setRoutingActive(false);
    setViewMode("map");
  };

  return (
    <div className="h-full flex flex-col bg-slate-50 text-slate-800" id="offline-maps-root">
      
      {/* SECTION HEADER */}
      <div className="bg-white border-b border-slate-100 p-4 shrink-0 flex items-center justify-between shadow-xs">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-indigo-500/10 text-indigo-600 rounded-lg">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-extrabold text-slate-900 tracking-tight">Offline Vector Maps</h2>
            <p className="text-[10px] text-slate-400 font-medium">No connection vector tile renderer</p>
          </div>
        </div>

        {/* Top bar controls */}
        <div className="flex items-center space-x-1">
          <button
            onClick={() => setViewMode(viewMode === "blueprint" ? "downloads" : "blueprint")}
            className={`px-2 py-1 rounded-lg text-[10px] font-bold flex items-center space-x-1 border transition-all ${
              viewMode === "blueprint"
                ? "bg-slate-900 text-white border-slate-950"
                : "bg-white text-indigo-600 border-indigo-100 hover:bg-indigo-50"
            }`}
            title="View Android Kotlin Code"
          >
            <Code className="w-3.5 h-3.5" />
            <span>Kotlin Blueprint</span>
          </button>
        </div>
      </div>

      {/* CONTENT PORTAL */}
      <div className="flex-1 overflow-hidden relative flex flex-col min-h-0">
        
        {/* VIEW 1: DOWNLOADS DASHBOARD */}
        {viewMode === "downloads" && (
          <div className="h-full overflow-y-auto p-4 space-y-4" id="view-downloads">
            
            {/* Status box */}
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100/50 rounded-xl p-3 text-xs leading-normal flex items-start space-x-2.5">
              <Info className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-800">Why Use Offline Vector Tiles?</p>
                <p className="text-slate-600 mt-0.5 text-[11px]">
                  Online maps fetch hundreds of image tiles (PNGs) on every scroll, draining 10-30MB of roaming data per minute! Pre-loading lightweight vector geometries lets you search, route, and pan with <strong>0% mobile connection</strong>.
                </p>
              </div>
            </div>

            {/* List Header */}
            <div>
              <h3 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider mb-2">Available Regions</h3>
              
              <div className="space-y-3">
                {mapRegionsData.map(region => {
                  const isDownloaded = downloadedIds.includes(region.id);
                  const isDownloading = downloadingId === region.id;

                  return (
                    <div
                      key={region.id}
                      onClick={() => isDownloaded && handleOpenMap(region)}
                      className={`p-3.5 rounded-xl border transition-all flex flex-col justify-between cursor-pointer ${
                        isDownloaded
                          ? "bg-white border-emerald-100 shadow-xs hover:border-emerald-300"
                          : "bg-white border-slate-200/80 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-1.5">
                            <span className="font-extrabold text-slate-900 text-sm">{region.name}</span>
                            <span className="text-[10px] text-slate-400 font-semibold">• {region.country}</span>
                            
                            {isDownloaded && (
                              <span className="text-[9px] bg-emerald-50 text-emerald-700 px-1.5 py-0.2 rounded-full font-bold flex items-center space-x-0.5 border border-emerald-100">
                                <Check className="w-2.5 h-2.5" />
                                <span>Offline Ready</span>
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 leading-normal pr-4">{region.description}</p>
                        </div>

                        <div className="shrink-0 flex items-center space-x-2">
                          <span className="font-mono text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded">
                            {region.sizeMb} MB
                          </span>
                        </div>
                      </div>

                      {/* Download progression */}
                      {isDownloading && (
                        <div className="mt-3 pt-3 border-t border-slate-100 space-y-1.5">
                          <div className="flex justify-between text-[10px] font-bold text-indigo-600">
                            <span className="animate-pulse">{downloadPhase}</span>
                            <span className="font-mono">{downloadProgress}% ({downloadSpeed})</span>
                          </div>
                          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div 
                              className="bg-indigo-600 h-full rounded-full transition-all duration-150" 
                              style={{ width: `${downloadProgress}%` }}
                            />
                          </div>
                        </div>
                      )}

                      {/* Card Action footer */}
                      <div className="mt-3 pt-2 border-t border-slate-100 flex justify-between items-center text-[11px]">
                        <span className="text-[10px] text-slate-400 font-semibold">
                          {region.pois.length} POIs • {region.roads.length} Streets
                        </span>

                        <div className="flex items-center space-x-2">
                          {isDownloaded ? (
                            <>
                              <button
                                onClick={(e) => handleDeleteMap(region.id, e)}
                                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                                title="Remove offline cache"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                              <span className="bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-lg font-bold flex items-center space-x-1 hover:bg-indigo-100/70 transition-all">
                                <span>Open Map</span>
                                <ChevronRight className="w-3.5 h-3.5" />
                              </span>
                            </>
                          ) : (
                            <button
                              disabled={!!downloadingId}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDownload(region);
                              }}
                              className={`px-3 py-1.5 rounded-lg font-bold flex items-center space-x-1 text-xs transition-all ${
                                !!downloadingId
                                  ? "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
                                  : "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-xs active:scale-95"
                              }`}
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Download Offline</span>
                            </button>
                          )}
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>

            {/* Offline Telemetry Banner */}
            <div className="bg-slate-900 text-white rounded-xl p-3 border border-slate-800 flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Storage Savings</span>
                <p className="text-xs font-semibold text-slate-200">
                  {downloadedIds.length} Maps Saved Offline
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-black text-emerald-400">
                  {((downloadedIds.reduce((acc, id) => acc + (mapRegionsData.find(r => r.id === id)?.sizeMb || 0), 0))).toFixed(1)} MB
                </p>
                <span className="text-[8px] text-slate-400 font-mono">Compressed tiles</span>
              </div>
            </div>

          </div>
        )}

        {/* VIEW 2: ACTIVE VECTOR MAP */}
        {viewMode === "map" && selectedRegion && (
          <div className="h-full flex flex-col min-h-0 relative bg-slate-900" id="view-interactive-map">
            
            {/* Map Floating Header */}
            <div className="absolute top-3 left-3 right-3 z-30 space-y-2">
              <div className="bg-white/95 backdrop-blur-md rounded-xl p-2 shadow-lg border border-slate-200/80 flex items-center justify-between gap-2">
                <button
                  onClick={() => setViewMode("downloads")}
                  className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors flex items-center text-xs font-bold"
                  id="btn-map-back"
                >
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  <span className="hidden sm:inline">Back</span>
                </button>

                {/* Region Title */}
                <div className="text-center">
                  <span className="text-xs font-extrabold text-slate-900 block leading-tight">
                    {selectedRegion.name} Offline Map
                  </span>
                  <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wide">
                    {selectedRegion.country} • GPS Offline Emulator
                  </span>
                </div>

                {/* Connection check marker */}
                <span className="text-[9px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-mono font-bold uppercase flex items-center space-x-0.5">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse mr-0.5" />
                  <span>Cached</span>
                </span>
              </div>

              {/* Offline Search POIs Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder={`Search landmarks, transit, emergency POIs...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-xl pl-9 pr-8 py-2 text-xs font-medium text-slate-800 shadow-md focus:outline-none focus:border-indigo-500 placeholder-slate-400"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-2.5 text-[10px] font-bold text-slate-400 hover:text-slate-600"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* VECTOR MAP SVG VIEWPORT */}
            <div 
              className="flex-1 relative cursor-grab active:cursor-grabbing overflow-hidden select-none bg-[#111827] border-b border-slate-800 min-h-0"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleMouseUp}
              id="map-canvas-container"
            >
              
              {/* Actual Map SVG Render */}
              <svg 
                className="w-full h-full"
                style={{
                  transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                  transformOrigin: "center center",
                  transition: isDragging ? "none" : "transform 0.15s ease-out"
                }}
                viewBox="0 0 1000 1000"
              >
                
                {/* 1. Grid Background Overlay */}
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  </pattern>
                  <radialGradient id="sky-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(99, 102, 241, 0.08)" />
                    <stop offset="100%" stopColor="transparent" />
                  </radialGradient>
                </defs>
                <rect width="1000" height="1000" fill="url(#grid)" />
                <rect width="1000" height="1000" fill="url(#sky-glow)" />

                {/* 2. Topographical Circles Background */}
                <circle cx="500" cy="500" r="450" fill="none" stroke="rgba(255, 255, 255, 0.015)" strokeWidth="2" strokeDasharray="5,10" />
                <circle cx="500" cy="500" r="300" fill="none" stroke="rgba(255, 255, 255, 0.01)" strokeWidth="1" />
                <circle cx="500" cy="500" r="150" fill="none" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" />

                {/* 3. Water River Paths (Blue channel) */}
                {selectedRegion.riverPath && (
                  <path 
                    d={selectedRegion.riverPath} 
                    fill="none" 
                    stroke="#1e3a8a" 
                    strokeWidth="32" 
                    strokeLinecap="round" 
                    opacity="0.3"
                  />
                )}
                {selectedRegion.riverPath && (
                  <path 
                    d={selectedRegion.riverPath} 
                    fill="none" 
                    stroke="#38bdf8" 
                    strokeWidth="10" 
                    strokeLinecap="round" 
                    opacity="0.25"
                  />
                )}

                {/* 4. Secondary Road Network (Thin gray tracks) */}
                {selectedRegion.roads.map((road) => {
                  const pathD = road.points.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt[0] * 10} ${pt[1] * 10}`).join(' ');
                  return (
                    <g key={road.id}>
                      {/* Outline Glow */}
                      <path 
                        d={pathD} 
                        fill="none" 
                        stroke="rgba(255,255,255,0.02)" 
                        strokeWidth="16" 
                        strokeLinecap="round"
                      />
                      {/* Central Line */}
                      <path 
                        d={pathD} 
                        fill="none" 
                        stroke="rgba(148, 163, 184, 0.15)" 
                        strokeWidth="4" 
                        strokeLinecap="round" 
                        id={`road-${road.id}`}
                      />
                    </g>
                  );
                })}

                {/* 5. Road Text Labels */}
                {zoom > 1.4 && selectedRegion.roads.map((road) => {
                  const midPoint = road.points[Math.floor(road.points.length / 2)];
                  return (
                    <text
                      key={`lbl-${road.id}`}
                      x={midPoint[0] * 10}
                      y={midPoint[1] * 10 - 6}
                      fill="rgba(148,163,184,0.4)"
                      fontSize="9"
                      fontFamily="monospace"
                      fontWeight="bold"
                      textAnchor="middle"
                      className="pointer-events-none select-none"
                    >
                      {road.name}
                    </text>
                  );
                })}

                {/* 6. Active Offline Route Navigation Path (glowing dotted line) */}
                {routingActive && selectedPoi && (
                  <g>
                    {/* Glowing background path */}
                    <path
                      d={`M ${hotelLocation.x * 10} ${hotelLocation.y * 10} 
                          Q ${(hotelLocation.x + selectedPoi.x)/2 * 10 - 50} ${(hotelLocation.y + selectedPoi.y)/2 * 10 - 20} 
                          ${selectedPoi.x * 10} ${selectedPoi.y * 10}`}
                      fill="none"
                      stroke="#22c55e"
                      strokeWidth="6"
                      strokeLinecap="round"
                      opacity="0.25"
                    />
                    {/* Animated foreground dotted route */}
                    <path
                      d={`M ${hotelLocation.x * 10} ${hotelLocation.y * 10} 
                          Q ${(hotelLocation.x + selectedPoi.x)/2 * 10 - 50} ${(hotelLocation.y + selectedPoi.y)/2 * 10 - 20} 
                          ${selectedPoi.x * 10} ${selectedPoi.y * 10}`}
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="3.5"
                      strokeDasharray="6,8"
                      strokeLinecap="round"
                      className="animate-[dash_12s_linear_infinite]"
                      style={{ strokeDashoffset: -20 }}
                    />
                  </g>
                )}

                {/* 7. Hotel Pin (Starting reference) */}
                <g transform={`translate(${hotelLocation.x * 10}, ${hotelLocation.y * 10})`}>
                  <circle r="22" fill="rgba(99, 102, 241, 0.12)" />
                  <circle r="12" fill="rgba(99, 102, 241, 0.2)" />
                  <circle r="5" fill="#6366f1" />
                  <text 
                    y="-16" 
                    fill="#a5b4fc" 
                    fontSize="9" 
                    fontWeight="bold" 
                    textAnchor="middle" 
                    fontFamily="sans-serif"
                    className="bg-slate-900 px-1 py-0.5 rounded"
                  >
                    My Hotel
                  </text>
                </g>

                {/* 8. Dynamic Points of Interest (POIs) Pinheads */}
                {filteredPois.map((poi) => {
                  const isSelected = selectedPoi?.id === poi.id;
                  
                  // Category color styles
                  const pinStyles = {
                    landmark: { bg: "#f59e0b", glow: "rgba(245, 158, 11, 0.15)", text: "⭐" },
                    medical: { bg: "#f43f5e", glow: "rgba(244, 63, 94, 0.2)", text: "🏥" },
                    police: { bg: "#3b82f6", glow: "rgba(59, 130, 246, 0.2)", text: "🛡️" },
                    transit: { bg: "#14b8a6", glow: "rgba(20, 184, 166, 0.2)", text: "🚇" },
                    food: { bg: "#f97316", glow: "rgba(249, 115, 22, 0.2)", text: "☕" }
                  }[poi.category] || { bg: "#6b7280", glow: "rgba(107, 114, 128, 0.1)", text: "📍" };

                  return (
                    <g 
                      key={poi.id} 
                      transform={`translate(${poi.x * 10}, ${poi.y * 10})`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPoi(poi);
                        setRoutingActive(false); // Reset route
                      }}
                      className="cursor-pointer group"
                    >
                      {/* Dynamic Outer Radar Glow on Selection */}
                      <circle 
                        r={isSelected ? "32" : "20"} 
                        fill={pinStyles.glow}
                        className="transition-all duration-300"
                      />
                      
                      {/* Vector Pinhead */}
                      <circle 
                        r={isSelected ? "11" : "8"} 
                        fill={pinStyles.bg} 
                        stroke="#0f172a" 
                        strokeWidth="2.5"
                        className="transition-all duration-300 hover:scale-125"
                      />

                      {/* Icon overlay representation for larger zoom */}
                      {zoom > 1.3 && (
                        <text
                          y="2.5"
                          fontSize={isSelected ? "10" : "7"}
                          textAnchor="middle"
                          className="pointer-events-none select-none"
                        >
                          {poi.category === "medical" ? "➕" : poi.category === "police" ? "🚔" : pinStyles.text}
                        </text>
                      )}

                      {/* Dynamic Text Name labels (glowing) */}
                      {(zoom > 1.2 || isSelected) && (
                        <text
                          y="-14"
                          fill={isSelected ? "#ffffff" : "rgba(255,255,255,0.7)"}
                          fontSize={isSelected ? "11" : "8.5"}
                          fontWeight={isSelected ? "black" : "bold"}
                          textAnchor="middle"
                          className="pointer-events-none select-none filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                        >
                          {poi.name}
                        </text>
                      )}
                    </g>
                  );
                })}

              </svg>

              {/* MAP FLOATING ZOOM CONTROLS */}
              <div className="absolute bottom-4 right-4 z-20 flex flex-col space-y-2">
                <button
                  onClick={handleZoomIn}
                  className="w-10 h-10 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-white rounded-xl flex items-center justify-center shadow-lg active:scale-95 transition-all"
                  title="Zoom In"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button
                  onClick={handleZoomOut}
                  className="w-10 h-10 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-white rounded-xl flex items-center justify-center shadow-lg active:scale-95 transition-all"
                  title="Zoom Out"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  onClick={handleZoomReset}
                  className="w-10 h-10 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-white rounded-xl flex items-center justify-center shadow-lg active:scale-95 transition-all"
                  title="Recenter and Reset Route"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* SEARCH RESULTS COUNT BANNER */}
              {searchQuery && (
                <div className="absolute top-28 left-4 bg-slate-900/95 text-white border border-slate-700 text-[10px] px-2.5 py-1 rounded-lg z-20 shadow-md">
                  Found <strong className="text-indigo-400 font-extrabold">{filteredPois.length}</strong> points of interest matching &quot;{searchQuery}&quot;
                </div>
              )}
            </div>

            {/* FLOATING ACTION DETAILED CARD BOTTOM POPUP */}
            <div className="bg-white border-t border-slate-200 p-4 shrink-0 z-20 shadow-2xl relative" id="map-poi-detail-drawer">
              {selectedPoi ? (
                <div className="space-y-3.5">
                  <div className="flex justify-between items-start">
                    <div className="space-y-0.5">
                      <div className="flex items-center space-x-2">
                        <span className={`px-1.5 py-0.5 rounded-sm text-[8px] font-black uppercase tracking-wider ${
                          selectedPoi.category === "medical" ? "bg-rose-100 text-rose-800 border border-rose-200" :
                          selectedPoi.category === "police" ? "bg-blue-100 text-blue-800 border border-blue-200" :
                          selectedPoi.category === "transit" ? "bg-teal-100 text-teal-800 border border-teal-200" :
                          selectedPoi.category === "food" ? "bg-orange-100 text-orange-800 border border-orange-200" :
                          "bg-amber-100 text-amber-800 border border-amber-200"
                        }`}>
                          {selectedPoi.category}
                        </span>
                        <h4 className="text-sm font-extrabold text-slate-900">{selectedPoi.name}</h4>
                      </div>
                      <p className="text-[10px] text-slate-400 font-mono">{selectedPoi.address}</p>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedPoi(null);
                        setRoutingActive(false);
                      }}
                      className="text-xs font-bold text-slate-400 hover:text-slate-600 bg-slate-100 px-2 py-1 rounded-lg"
                    >
                      Deselect
                    </button>
                  </div>

                  {/* Main description */}
                  <p className="text-[11px] text-slate-600 leading-normal">{selectedPoi.description}</p>

                  {/* Phone contact for emergency units */}
                  {selectedPoi.phone && (
                    <div className="bg-rose-50/50 p-2 rounded-lg border border-rose-100 text-[10px] flex items-center justify-between">
                      <span className="text-rose-700 font-bold flex items-center">
                        <Phone className="w-3.5 h-3.5 mr-1 text-rose-500" />
                        <span>Direct Survival Line</span>
                      </span>
                      <a href={`tel:${selectedPoi.phone}`} className="font-mono text-rose-800 bg-rose-100 px-2 py-0.5 rounded font-black border border-rose-200">
                        {selectedPoi.phone}
                      </a>
                    </div>
                  )}

                  {/* Survival offline recommendation tips */}
                  <div className="bg-amber-50 border border-amber-100/70 p-2.5 rounded-lg text-[10px] text-amber-800 leading-normal flex items-start space-x-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-[11px] text-amber-900 mb-0.5">Offline-First Travel Recommendation:</strong>
                      <span>{selectedPoi.offlineTip}</span>
                    </div>
                  </div>

                  {/* Interactive offline-routing calculations */}
                  <div className="flex gap-2 pt-1">
                    {routingActive ? (
                      <div className="flex-1 bg-emerald-50 border border-emerald-100 rounded-xl p-3 flex justify-between items-center text-xs">
                        <div className="flex items-center space-x-2">
                          <div className="p-1.5 bg-emerald-100 text-emerald-800 rounded-lg">
                            <Navigation className="w-4 h-4 text-emerald-600 animate-pulse" />
                          </div>
                          <div>
                            <span className="font-extrabold text-slate-900 block">Offline Route Active</span>
                            <span className="text-[10px] text-slate-500 font-medium">From: My Hotel</span>
                          </div>
                        </div>

                        <div className="text-right space-y-0.5">
                          <div className="font-mono font-black text-slate-900 text-sm">
                            {/* Compute simple distance mock based on percentage distance */}
                            {(Math.hypot(hotelLocation.x - selectedPoi.x, hotelLocation.y - selectedPoi.y) * 0.05).toFixed(1)} km
                          </div>
                          <span className="text-[9px] bg-emerald-200/50 text-emerald-800 font-bold px-1.5 py-0.5 rounded font-mono">
                            ~{Math.ceil(Math.hypot(hotelLocation.x - selectedPoi.x, hotelLocation.y - selectedPoi.y) * 0.6)} min Walk
                          </span>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          setRoutingActive(true);
                          // Trigger telemetry event (saving routing data query)
                          onAddDataSaved(0.25 * 1024); // 250 KB saved
                        }}
                        className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center space-x-2 shadow-md active:scale-95 transition-all"
                      >
                        <Navigation className="w-4 h-4 text-emerald-400 rotate-45" />
                        <span>Route From My Location (0.00 KB)</span>
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 text-slate-400 flex flex-col items-center space-y-1.5">
                  <Map className="w-8 h-8 text-slate-300" />
                  <p className="text-xs font-bold text-slate-600">No Landmark Selected</p>
                  <p className="text-[10px] text-slate-400 leading-normal max-w-[280px]">
                    Tap any marker icon on the map grid (Eiffel Tower, hospital, police koban, etc.) to view offline coordinates and retrieve emergency navigation.
                  </p>
                </div>
              )}
            </div>

          </div>
        )}

        {/* VIEW 3: KOTLIN SOURCE BLUEPRINT EXPLAINER */}
        {viewMode === "blueprint" && (
          <div className="h-full overflow-y-auto p-4 bg-slate-900 text-slate-100 space-y-4 font-sans" id="view-blueprint">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-extrabold text-white flex items-center space-x-1">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Android Developer Implementation Guide</span>
                </h3>
                <p className="text-[10px] text-slate-400">Production-ready Jetpack Compose & MapLibre Kotlin integration</p>
              </div>
              <button
                onClick={() => setViewMode("downloads")}
                className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[10px] font-bold px-3 py-1.5 rounded-lg text-slate-300 transition-all"
              >
                Close Code
              </button>
            </div>

            {/* Explanation card */}
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs leading-relaxed space-y-2.5">
              <p className="text-slate-300">
                To build an offline map feature in a native Android environment, developers utilize <strong>MapLibre SDK for Android</strong> or <strong>osmdroid</strong>. These libraries pull standard raw vector tiles from custom servers and cache them locally using a local SQLite spatial database.
              </p>
              <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400">
                <div className="bg-slate-900 p-2 rounded border border-slate-800">
                  <strong className="text-white block mb-0.5">SQLite Spatial Indexing:</strong>
                  Caches tile bitmaps in blob tables using standard slippy map index coordinates `(z, x, y)`.
                </div>
                <div className="bg-slate-900 p-2 rounded border border-slate-800">
                  <strong className="text-white block mb-0.5">Jetpack Compose Canvas:</strong>
                  Wraps native Android `MapView` in an `AndroidView` composable for 60FPS pan and zoom.
                </div>
              </div>
            </div>

            {/* Tabbed Code Explorer mockup */}
            <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 flex flex-col">
              <div className="bg-slate-900 px-3 py-2 border-b border-slate-800 flex justify-between items-center">
                <span className="font-mono text-[10px] text-indigo-400 font-bold">OfflineMapTileManager.kt</span>
                <span className="text-[9px] text-slate-500 font-mono">Kotlin source</span>
              </div>
              <pre className="p-4 text-[10px] font-mono text-slate-300 overflow-x-auto leading-normal bg-slate-950/80">
{`package com.travelapp.datasaver.map

import android.content.Context
import android.os.AsyncTask
import okhttp3.OkHttpClient
import okhttp3.Request
import java.io.File
import java.io.FileOutputStream
import java.sql.SQLiteDatabase

/**
 * Manages caching OpenStreetMap vector tiles in a local SQLite SQLiteDatabase
 * for 100% offline MapLibre / osmdroid map viewing.
 */
class OfflineMapTileManager(private val context: Context) {
    private val client = OkHttpClient()
    private val dbFile = File(context.filesDir, "offline_tiles_v1.db")

    // Downloads and writes map tiles recursively in a bounding box
    fun downloadRegionTiles(
        regionId: String,
        minZoom: Int,
        maxZoom: Int,
        leftLon: Double,
        topLat: Double,
        rightLon: Double,
        bottomLat: Double,
        onProgress: (Int) -> Unit
    ) {
        val database = SQLiteDatabase.openOrCreateDatabase(dbFile, null)
        
        // Setup SQLite tiles schema if not exists
        database.execSQL(
            "CREATE TABLE IF NOT EXISTS tiles (" +
            "zoom_level INTEGER, " +
            "tile_column INTEGER, " +
            "tile_row INTEGER, " +
            "tile_data BLOB, " +
            "PRIMARY KEY (zoom_level, tile_column, tile_row))"
        )

        // Math convert Lat/Lon boundary to standard OSM Tile IDs (x, y)
        // Downloads from openstreetmap.org server and saves to database blobs
        var totalDownloaded = 0
        val totalExpectedTiles = calculateTotalTiles(minZoom, maxZoom, leftLon, topLat, rightLon, bottomLat)

        for (z in minZoom..maxZoom) {
            val startX = lonToTileX(leftLon, z)
            val endX = lonToTileX(rightLon, z)
            val startY = latToTileY(topLat, z)
            val endY = latToTileY(bottomLat, z)

            for (x in startX..endX) {
                for (y in startY..endY) {
                    val tileUrl = "https://tile.openstreetmap.org/$z/$x/$y.png"
                    val request = Request.Builder().url(tileUrl).build()
                    
                    val response = client.newCall(request).execute()
                    if (response.isSuccessful) {
                        val bytes = response.body?.bytes()
                        if (bytes != null) {
                            // Save binary tile payload directly to local DB
                            val sql = "INSERT OR REPLACE INTO tiles VALUES (?, ?, ?, ?)"
                            val statement = database.compileStatement(sql)
                            statement.bindLong(1, z.toLong())
                            statement.bindLong(2, x.toLong())
                            statement.bindLong(3, y.toLong())
                            statement.bindBlob(4, bytes)
                            statement.executeInsert()
                        }
                    }
                    totalDownloaded++
                    val progressPercent = (totalDownloaded * 100) / totalExpectedTiles
                    onProgress(progressPercent)
                }
            }
        }
        database.close()
    }
}`}
              </pre>
            </div>

            {/* Composable View Tab */}
            <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 flex flex-col">
              <div className="bg-slate-900 px-3 py-2 border-b border-slate-800 flex justify-between items-center">
                <span className="font-mono text-[10px] text-indigo-400 font-bold">OfflineMapCompose.kt</span>
                <span className="text-[9px] text-slate-500 font-mono">Jetpack Compose source</span>
              </div>
              <pre className="p-4 text-[10px] font-mono text-slate-300 overflow-x-auto leading-normal bg-slate-950/80">
{`package com.travelapp.datasaver.ui

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.FloatingActionButton
import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import org.osmdroid.tileprovider.modules.OfflineTileProvider
import org.osmdroid.tileprovider.tilesource.TileSourceFactory
import org.osmdroid.util.GeoPoint
import org.osmdroid.views.MapView

/**
 * Beautiful Jetpack Compose wrapper for native Android OsmDroid MapView.
 * Reads directly from the locally cached SQLite databases.
 */
@Composable
fun OfflineMapCompose(
    regionDbFile: File,
    centerLat: Double,
    centerLon: Double,
    modifier: Modifier = Modifier
) {
    Box(modifier = modifier.fillMaxSize()) {
        AndroidView(
            factory = { context ->
                MapView(context).apply {
                    // Set tile source to OSM Standard (offline fallback)
                    setTileSource(TileSourceFactory.MAPNIK)
                    
                    // Attach the offline provider using database tiles
                    val tileProvider = OfflineTileProvider(
                        SimpleRegisterReceiver(context),
                        arrayOf(regionDbFile)
                    )
                    this.tileProvider = tileProvider
                    
                    // Enable Multi-touch zoom and pan
                    setMultiTouchControls(true)
                    
                    controller.apply {
                        setZoom(14.5)
                        setCenter(GeoPoint(centerLat, centerLon))
                    }
                }
            },
            modifier = Modifier.fillMaxSize(),
            update = { mapView ->
                // Programmatic marker updates upon navigation requests
            }
        )
        
        // Native Overlay controls (Compass, Reset, Navigation shortcuts)
    }
}`}
              </pre>
            </div>

            {/* Gradle Dependencies explainer */}
            <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 flex flex-col">
              <div className="bg-slate-900 px-3 py-2 border-b border-slate-800 flex justify-between items-center">
                <span className="font-mono text-[10px] text-amber-500 font-bold">build.gradle.kts (App dependencies)</span>
                <span className="text-[9px] text-slate-500 font-mono">Gradle config</span>
              </div>
              <pre className="p-4 text-[10px] font-mono text-slate-300 overflow-x-auto leading-normal bg-slate-950/80">
{`dependencies {
    // Standard Jetpack Compose dependencies
    implementation("androidx.compose.ui:ui:1.6.1")
    implementation("androidx.compose.material3:material3:1.2.0")

    // Map SDK supporting native SQLite offline caching
    implementation("org.osmdroid:osmdroid-android:6.1.18")
    
    // Optional: MapLibre SDK for native vector tile loading (recommended for smaller cache files)
    // implementation("org.maplibre.gl:android-sdk:10.1.0")
    
    // OkHttp for fetching missing tiles over occasional hotel Wi-Fi
    implementation("com.squareup.okhttp3:okhttp:4.12.0")
}`}
              </pre>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
