"use client";

import React, { useState, useEffect } from 'react';
import { MapPin, Plus, Minus, Maximize2, Search, Activity } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function SentinelNetworkMap() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  
  // Navigation State
  const [mapState, setMapState] = useState({
    center: { lat: -9.19, lng: -75.01 }, // Central Peru
    zoom: 1.4 // National Overview
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  // REAL GEOGRAPHIC DATA (Lat, Long)
  const nodeData = [
    { id: 1, name: "Lima (Metropolitana)", lat: -12.043, lng: -77.028, risk: "High" },
    { id: 2, name: "Piura / Tumbes", lat: -5.194, lng: -80.632, risk: "Medium" },
    { id: 3, name: "Iquitos (Loreto)", lat: -3.748, lng: -73.247, risk: "High" },
    { id: 4, name: "Puno / Juliaca", lat: -15.842, lng: -70.019, risk: "Critical" },
    { id: 5, name: "Cusco", lat: -13.522, lng: -71.967, risk: "High" },
    { id: 6, name: "Arequipa", lat: -16.409, lng: -71.537, risk: "Low" }
  ];

  // Dynamic BBox Calculation based on zoom/center
  // Range: approx 15 degrees / zoom
  const latDelta = 12 / mapState.zoom;
  const lngDelta = 10 / mapState.zoom;
  
  const bbox = [
    mapState.center.lng - lngDelta,
    mapState.center.lat - latDelta,
    mapState.center.lng + lngDelta,
    mapState.center.lat + latDelta
  ];

  // Projection logic: Converts Lat/Lng to SVG X/Y (0-800, 0-400)
  const project = (lat: number, lng: number) => {
    const x = ((lng - bbox[0]) / (bbox[2] - bbox[0])) * 800;
    const y = ((bbox[3] - lat) / (bbox[3] - bbox[1])) * 400;
    return { x, y };
  };

  const nodes = nodeData.map(node => ({
    ...node,
    ...project(node.lat, node.lng)
  }));

  const flows = [
    { from: project(-15.842, -70.019), to: project(-12.043, -77.028), color: "#ef4444" }, // Puno to Lima
    { from: project(-3.748, -73.247), to: project(-12.043, -77.028), color: "#f59e0b" },  // Iquitos to Lima
    { from: project(-5.194, -80.632), to: project(-12.043, -77.028), color: "#f59e0b" },  // Piura to Lima
  ];

  const handleZoom = (delta: number) => {
    setMapState(prev => ({ ...prev, zoom: Math.max(0.5, Math.min(10, prev.zoom + delta)) }));
  };

  const resetMap = () => setMapState({ center: { lat: -9.19, lng: -75.01 }, zoom: 1.4 });

  if (!mounted) return <div className="w-full h-[400px] bg-slate-900/5 items-center justify-center flex">Loading Tactical Engine...</div>;

  return (
    <div className="relative w-full h-full min-h-[550px] bg-[#0c0c0e] rounded-3xl overflow-hidden border border-slate-800 shadow-2xl group flex flex-col">
      {/* MAP CONTROLS HUD */}
      <div className="absolute top-6 left-6 z-[20] flex flex-col gap-2">
         <button onClick={() => handleZoom(0.5)} className="p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 rounded-lg text-white transition-all shadow-xl active:scale-95">
           <Plus size={18} />
         </button>
         <button onClick={() => handleZoom(-0.5)} className="p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 rounded-lg text-white transition-all shadow-xl active:scale-95">
           <Minus size={18} />
         </button>
         <button onClick={resetMap} className="p-2 bg-indigo-600/80 hover:bg-indigo-600 backdrop-blur-md border border-white/20 rounded-lg text-white transition-all shadow-xl active:scale-95">
           <Maximize2 size={18} />
         </button>
      </div>

      <div className="absolute top-6 left-20 z-[20] hidden md:block">
         <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded-xl px-4 py-2 flex items-center gap-3">
            <Search size={14} className="text-slate-400" />
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest leading-none">Lat: {mapState.center.lat.toFixed(2)} / Lng: {mapState.center.lng.toFixed(2)}</span>
            <div className="h-4 w-[1px] bg-white/10 mx-2" />
            <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest italic leading-none">Zoom: {mapState.zoom.toFixed(1)}x</span>
         </div>
      </div>

      {/* REAL WORLD CARTOGRAPHY (OSM DYNAMIC - UI Cleaned) */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none overflow-hidden">
        <div className="absolute inset-[-40px] z-0"> {/* Negative margin to hide OSM UI controls */}
          <iframe 
            key={`${mapState.zoom}-${mapState.center.lat}`}
            width="100%" 
            height="100%" 
            frameBorder="0" 
            scrolling="no" 
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox[0]},${bbox[1]},${bbox[2]},${bbox[3]}&layer=mapnik`}
            className="w-full h-full opacity-50 filter invert contrast-[1.1] saturate-[0.4] brightness-[0.8] hue-rotate-180"
            style={{ pointerEvents: 'none' }}
          ></iframe>
        </div>
      </div>

      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-[1]" 
           style={{ backgroundImage: 'linear-gradient(#4f46e5 0.5px, transparent 0.5px), linear-gradient(90deg, #4f46e5 0.5px, transparent 0.5px)', backgroundSize: '60px 60px' }} />

      <svg className="relative w-full flex-1 p-0 z-10" viewBox="0 0 800 400" preserveAspectRatio="none">
        {/* Flow Lines */}
        {flows.map((f, i) => (
          <g key={i}>
            <path 
              d={`M${f.from.x},${f.from.y} Q${(f.from.x+f.to.x)/2},${(f.from.y+f.to.y)/2 - 60} ${f.to.x},${f.to.y}`} 
              fill="none" 
              stroke={f.color} 
              strokeWidth="2.5" 
              strokeDasharray="8 4"
              className="animate-flow-dash opacity-80"
              filter="drop-shadow(0 0-8px #ef444455)"
            />
          </g>
        ))}

        {/* Dynamic Nodes */}
        {nodes.map(node => (
          <g key={node.id} className="cursor-pointer group/node transition-all duration-300">
            <circle cx={node.x} cy={node.y} r="20" fill={node.risk === 'Critical' ? '#ef4444' : '#6366f1'} className="opacity-5 animate-pulse" />
            <circle cx={node.x} cy={node.y} r="12" fill="none" stroke={node.risk === 'Critical' ? '#ef4444' : '#6366f1'} strokeWidth="1" strokeDasharray="4 2" className="opacity-40 animate-spin-slow" />
            <circle cx={node.x} cy={node.y} r="6" fill={node.risk === 'Critical' ? '#ef4444' : '#6366f1'} className="stroke-white stroke-2 shadow-xl" />
            
            {/* Label only visible if within bounds */}
            {node.x > 0 && node.x < 800 && node.y > 0 && node.y < 400 && (
              <>
                <text x={node.x} y={node.y + 24} className="text-[10px] font-black fill-white uppercase tracking-widest drop-shadow-md" textAnchor="middle">{node.name}</text>
                <text x={node.x} y={node.y + 34} className={`text-[8px] font-black uppercase tracking-[0.2em] ${node.risk === 'Critical' ? 'fill-red-400' : 'fill-slate-400'}`} textAnchor="middle">{node.risk} VULN</text>
              </>
            )}
          </g>
        ))}
      </svg>

      {/* Map Legend (Bottom Left) */}
      <div className="absolute bottom-6 left-6 flex gap-4 bg-black/60 backdrop-blur-md p-3 rounded-xl border border-white/10 z-[20]">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <span className="text-[8px] font-bold text-slate-300 uppercase tracking-widest">Hub de Riesgo</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-indigo-500" />
          <span className="text-[8px] font-bold text-slate-300 uppercase tracking-widest">Sede Activa</span>
        </div>
      </div>
      
      {/* HUD Metadata (Top Right) */}
      <div className="absolute top-6 right-6 flex flex-col gap-2 z-[20]">
         <div className="bg-indigo-600/20 border border-indigo-500/30 p-2 rounded-lg backdrop-blur-md flex items-center gap-3">
            <Activity size={14} className="text-indigo-400" />
            <div>
               <p className="text-[7px] font-black text-indigo-400 uppercase leading-none mb-1 text-right">Precision Sync</p>
               <p className="text-xs font-black text-white italic text-right">Real-Time GIS active</p>
            </div>
         </div>
      </div>
    </div>
  );
}
