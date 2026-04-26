"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Plus, Minus, Navigation2 } from 'lucide-react';

export default function ForensicLightMap({ userId }: { userId: string }) {
  const mapContainerId = "forensic-map-canvas";
  const leafletMap = useRef<any>(null);
  const [mounted, setMounted] = useState(false);
  const [ctrlPressed, setCtrlPressed] = useState(false);

  // 1. Setup global listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => { if (e.key === 'Control') setCtrlPressed(true); };
    const handleKeyUp = (e: KeyboardEvent) => { if (e.key === 'Control') setCtrlPressed(false); };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // Load scripts
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css'; link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }
    if (!document.getElementById('leaflet-js')) {
      const script = document.createElement('script');
      script.id = 'leaflet-js'; script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.async = true;
      script.onload = () => setMounted(true);
      document.head.appendChild(script);
    } else {
      setMounted(true);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // 2. The "Bunker" initialization
  useEffect(() => {
    if (!mounted || !(window as any).L) return;

    const L = (window as any).L;

    // CLEANUP PREVIOUS INSTANCE (Safety first)
    if (leafletMap.current) {
      leafletMap.current.remove();
      leafletMap.current = null;
    }

    // Wait a tiny bit for the ID to be present in the REAL DOM
    const initTimer = setTimeout(() => {
      const container = document.getElementById(mapContainerId);
      if (!container) return;

      leafletMap.current = L.map(mapContainerId, {
        center: [43.7711, 11.2486],
        zoom: 14,
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: false
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19
      }).addTo(leafletMap.current);

      const icon = L.divIcon({
        className: 'pro-marker',
        html: `
          <div class="relative flex flex-col items-center animate-bounce-slow">
            <div class="w-10 h-10 bg-red-600 rounded-full rounded-bl-none rotate-45 border-4 border-white shadow-2xl flex items-center justify-center">
              <div class="-rotate-45 w-2 h-2 bg-white rounded-full"></div>
            </div>
            <div class="w-5 h-1.5 bg-black/20 rounded-full blur-[2px] mt-2 scale-x-150"></div>
          </div>
        `,
        iconSize: [40, 60],
        iconAnchor: [20, 50]
      });

      L.marker([43.7711, 11.2486], { icon }).addTo(leafletMap.current);

      // Force render
      leafletMap.current.invalidateSize();
      
      // Secondary check for transitions
      const interval = setInterval(() => {
        if (leafletMap.current) leafletMap.current.invalidateSize();
      }, 200);
      setTimeout(() => clearInterval(interval), 2000);

    }, 100);

    return () => {
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
    };
  }, [mounted, userId]);

  // CTRL Zoom Toggle
  useEffect(() => {
    if (leafletMap.current) {
      if (ctrlPressed) leafletMap.current.scrollWheelZoom.enable();
      else leafletMap.current.scrollWheelZoom.disable();
    }
  }, [ctrlPressed]);

  const handleZoom = (delta: number) => { if (leafletMap.current) leafletMap.current.setZoom(leafletMap.current.getZoom() + delta); };
  const centerMap = () => { if (leafletMap.current) leafletMap.current.setView([43.7711, 11.2486], 14); };

  return (
    <div className="relative w-full h-full bg-slate-50">
      {/* STATIC ID CONTAINER (Bunker approach) */}
      <div id={mapContainerId} className="absolute inset-0 z-0 w-full h-full" />
      
      {/* HUD TOOLS - Compacted and moved to corners to avoid overlaps */}
      <div className="absolute top-3 left-3 z-[1000] flex flex-col gap-2">
         <div className="flex flex-col bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden">
            <button onClick={() => handleZoom(1)} className="p-2 hover:bg-slate-50 border-b border-slate-100 text-slate-600 transition-all"><Plus size={14} /></button>
            <button onClick={() => handleZoom(-1)} className="p-2 hover:bg-slate-50 text-slate-600 transition-all"><Minus size={14} /></button>
         </div>
         <button onClick={centerMap} className="w-9 h-9 bg-white border border-slate-200 rounded-xl shadow-lg flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-all"><Navigation2 size={14} className="text-indigo-600" /></button>
      </div>

      <div className="absolute bottom-3 right-3 z-[1000]">
         <div className="bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 shadow-lg">
            <p className="text-[8px] font-black text-white uppercase tracking-widest leading-none">43.7711° N, 11.2486° E</p>
         </div>
      </div>

      <style jsx global>{`
        .leaflet-container { background: #f8fafc !important; cursor: crosshair !important; height: 100% !important; width: 100% !important; }
        .pro-marker { pointer-events: none; }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
      `}</style>
    </div>
  );
}
