"use client";

import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Plus, Minus, Home, Map as MapIcon } from 'lucide-react';

declare global {
  interface Window {
    L: any;
  }
}

export default function SentinelTacticalMap() {
  const { t } = useLanguage();
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<any>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Inject Leaflet CSS
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    // Inject Leaflet JS
    if (!document.getElementById('leaflet-js')) {
      const script = document.createElement('script');
      script.id = 'leaflet-js';
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.async = true;
      script.onload = () => setMounted(true);
      document.head.appendChild(script);
    } else {
      setMounted(true);
    }
  }, []);

  useEffect(() => {
    if (!mounted || !mapRef.current || !window.L || leafletMap.current) return;

    const L = window.L;

    // 1. Initialize Map
    leafletMap.current = L.map(mapRef.current, {
      center: [-9.19, -75.01],
      zoom: 6,
      zoomControl: false,
      attributionControl: false
    });

    // 2. Add Tactical Tiles (Dashboard Style - High Clarity)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(leafletMap.current);

    // 3. INTERNAL TACTICAL DATA (Macro & Micro Granularity)
    const regionalNodes = [
      { id: 'r1', name: "LIMA (METROPOLITANA)", coords: [-12.043, -77.028], risk: "High", color: "#f59e0b" },
      { id: 'r2', name: "PUNO TERMINAL", coords: [-15.842, -70.019], risk: "Critical", color: "#ef4444" },
      { id: 'r3', name: "IQUITOS (LORETO)", coords: [-3.748, -73.247], risk: "High", color: "#f59e0b" },
      { id: 'r4', name: "AREQUIPA REGIONAL", coords: [-16.409, -71.537], risk: "Medium", color: "#6366f1" }
    ];

    const detailedNodes = [
      // Arequipa Detailed (Sucursales)
      { id: 'aq1', parent: 'r4', name: "SUCURSAL CAYMA", coords: [-16.375, -71.545], risk: "High", color: "#f59e0b" },
      { id: 'aq2', parent: 'r4', name: "CENTRO YANAHUARA", coords: [-16.388, -71.540], risk: "Low", color: "#10b981" },
      { id: 'aq3', parent: 'r4', name: "BASE PAUCARPATA", coords: [-16.425, -71.505], risk: "Critical", color: "#ef4444" },
      // Lima Detailed (Zonas de Inteligencia)
      { id: 'li1', parent: 'r1', name: "HUB MIRAFLORES", coords: [-12.122, -77.028], risk: "High", color: "#f59e0b" },
      { id: 'li2', parent: 'r1', name: "CENTRO SAN ISIDRO", coords: [-12.095, -77.035], risk: "High", color: "#f59e0b" },
      { id: 'li3', parent: 'r1', name: "ZONA SJL - ALERTA", coords: [-11.980, -77.000], risk: "Critical", color: "#ef4444" },
      { id: 'li4', parent: 'r1', name: "PUERTO CALLAO", coords: [-12.056, -77.118], risk: "Medium", color: "#6366f1" }
    ];

    const macroLayer = L.layerGroup().addTo(leafletMap.current);
    const microLayer = L.layerGroup();

    // 4. Create Tactical Markers (High Contrast for Light Base)
    const createMarker = (node: any, isMicroValue = false) => {
      const icon = L.divIcon({
        className: 'custom-tactical-icon',
        html: `
          <div class="flex flex-col items-center group">
            <div class="${isMicroValue ? 'w-2.5 h-2.5' : 'w-4 h-4'} rounded-full border-2 border-white shadow-2xl animate-pulse" style="background: ${node.color}; box-shadow: 0 0 15px ${node.color}"></div>
            <div class="mt-2 text-[${isMicroValue ? '8px' : '9px'}] font-black text-white uppercase tracking-widest px-2 py-0.5 bg-slate-900/90 backdrop-blur-sm rounded border border-white/20 whitespace-nowrap opacity-100 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] text-center shadow-2xl">${node.name}</div>
          </div>
        `,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
      });
      return L.marker(node.coords, { icon });
    };

    regionalNodes.forEach(n => createMarker(n).addTo(macroLayer));
    detailedNodes.forEach(n => createMarker(n, true).addTo(microLayer));

    // 5. Intelligent Granularity Transition
    leafletMap.current.on('zoomend', () => {
      const zoom = leafletMap.current.getZoom();
      if (zoom >= 10) {
        if (leafletMap.current.hasLayer(macroLayer)) {
          leafletMap.current.removeLayer(macroLayer);
          leafletMap.current.addLayer(microLayer);
        }
      } else {
        if (leafletMap.current.hasLayer(microLayer)) {
          leafletMap.current.removeLayer(microLayer);
          leafletMap.current.addLayer(macroLayer);
        }
      }
    });

    // 6. Flow Arcs (Professional Polyline Curves)
    const createArc = (from: any, to: any, color: string) => {
      const latlngs = [];
      const steps = 50;
      for(let i=0; i<=steps; i++){
        const t = i/steps;
        const lat = from[0] + (to[0] - from[0]) * t;
        const lng = from[1] + (to[1] - from[1]) * t;
        const offset = Math.sin(t * Math.PI) * 1.5; 
        latlngs.push([lat + offset, lng + (offset * 0.5)]);
      }
      L.polyline(latlngs, {
        color: color,
        weight: 3,
        opacity: 0.8,
        dashArray: '5, 10',
        className: 'animate-flow-dash'
      }).addTo(leafletMap.current);
    };

    createArc([-15.842, -70.019], [-12.043, -77.028], '#ef4444'); 
    createArc([-3.748, -73.247], [-12.043, -77.028], '#f59e0b');

    return () => {
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
    };
  }, [mounted]);

  const handleZoom = (delta: number) => {
    if (leafletMap.current) {
      const zoom = leafletMap.current.getZoom();
      leafletMap.current.setZoom(zoom + delta);
    }
  };

  const resetMap = () => {
    if (leafletMap.current) {
      leafletMap.current.setView([-9.19, -75.01], 6);
    }
  };

  return (
    <div className="relative w-full h-[600px] bg-[#0c111d] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl group transition-all duration-700">
      {/* 1. THE ENGINE CONTAINER */}
      <div ref={mapRef} className="w-full h-full opacity-100" />

      {/* 2. LOADING OVERLAY */}
      {!mounted && (
         <div className="absolute inset-0 z-[100] bg-slate-900 flex items-center justify-center backdrop-blur-2xl">
            <div className="flex flex-col items-center gap-4">
               <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
               <p className="text-[11px] font-black text-indigo-400 uppercase tracking-[0.3em] animate-pulse">Initializing GIS...</p>
            </div>
         </div>
      )}

      {/* 3. MINIMAL HUD (CLEAN FOCUS) */}
      <div className="absolute top-8 left-8 z-[1000] flex flex-col gap-3">
         <div className="flex gap-2">
            <button onClick={() => handleZoom(1)} className="p-3.5 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[var(--radius)] text-white hover:bg-white hover:text-slate-900 transition-all shadow-xl active:scale-95">
               <Plus size={18} />
            </button>
            <button onClick={() => handleZoom(-1)} className="p-3.5 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[var(--radius)] text-white hover:bg-white hover:text-slate-900 transition-all shadow-xl active:scale-95">
               <Minus size={18} />
            </button>
            <button onClick={resetMap} className="p-3.5 bg-[hsla(var(--primary),0.9)] backdrop-blur-xl border border-white/20 rounded-[var(--radius)] text-white hover:brightness-110 transition-all shadow-xl active:scale-95">
               <Home size={18} />
            </button>
         </div>
         <div className="bg-slate-900/80 backdrop-blur-md border border-white/10 px-4 py-2.5 rounded-[var(--radius)] flex items-center gap-3 shadow-lg group-hover:border-[hsl(var(--primary))] transition-colors">
             <div className="w-2.5 h-2.5 rounded-full bg-[hsl(var(--accent-success))] animate-pulse shadow-[0_0_8px_hsla(var(--accent-success),0.5)]" />
             <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest leading-none">GIS ACTIVE</span>
         </div>
      </div>

      <style jsx global>{`
        .leaflet-container { background: #0c111d !important; }
        .leaflet-tile { 
           opacity: 0.7 !important;
           filter: contrast(125%) saturate(50%) !important; 
        }
        .custom-tactical-icon { pointer-events: auto !important; }
        @keyframes flow-dash {
          to { stroke-dashoffset: -20; }
        }
        .animate-flow-dash {
          animation: flow-dash 1.5s linear infinite;
        }
      `}</style>
    </div>
  );
}
