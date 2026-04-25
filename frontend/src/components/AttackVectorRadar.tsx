"use client";

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Crosshair } from 'lucide-react';

export default function AttackVectorRadar() {
  const { t } = useLanguage();

  // Radar points for different attack types
  // Center is 50,50. Radius max is 40.
  const points = [
    { x: 50, y: 10, label: "BOTS" },         // Top
    { x: 80, y: 35, label: "AML" },          // Right Top
    { x: 75, y: 75, label: "ID THEFT" },     // Right Bottom
    { x: 30, y: 80, label: "TAKEOVER" },     // Left Bottom
    { x: 15, y: 40, label: "SYNTHETIC" },   // Left Top
  ];

  const polygonPoints = points.map(p => `${p.x},${p.y}`).join(' ');

  return (
    <div className="flex flex-col gap-6 p-6 h-full">
      <div className="relative flex-1 flex items-center justify-center p-4">
        <svg className="w-full h-full max-w-[200px]" viewBox="0 0 100 100">
          {/* Background Pentagons */}
          {[1, 0.75, 0.5, 0.25].map(scale => (
            <polygon
              key={scale}
              points={points.map(p => {
                const dx = p.x - 50;
                const dy = p.y - 50;
                return `${50 + dx * scale},${50 + dy * scale}`;
              }).join(' ')}
              fill="none"
              stroke="hsl(var(--border))"
              strokeWidth="0.5"
              className="opacity-50"
            />
          ))}

          {/* Radar Shape */}
          <polygon
            points={polygonPoints}
            fill="hsla(var(--accent-destructive), 0.1)"
            stroke="hsl(var(--accent-destructive))"
            strokeWidth="1.5"
            className="animate-pulse-soft"
          />

          {/* Points and Labels */}
          {points.map((p, i) => (
             <React.Fragment key={i}>
                <circle cx={p.x} cy={p.y} r="2.5" fill="hsl(var(--accent-destructive))" className="shadow-lg" />
                <text 
                  x={p.x} 
                  y={p.y > 50 ? p.y + 10 : p.y - 6} 
                  textAnchor="middle" 
                  className="text-[6px] font-black fill-slate-500 uppercase tracking-tighter italic"
                >
                  {p.label}
                </text>
             </React.Fragment>
          ))}
        </svg>
      </div>
      
      <div className="grid grid-cols-2 gap-3 mt-auto">
        <div className="bg-[hsla(var(--accent-destructive),0.05)] p-4 rounded-[calc(var(--radius)-1.2rem)] border border-[hsla(var(--accent-destructive),0.1)] flex flex-col items-center shadow-sm">
          <span className="text-[8px] font-black text-[hsl(var(--accent-destructive))] uppercase tracking-widest leading-none mb-1 shadow-sm">Peak Vector</span>
          <span className="text-[11px] font-black text-slate-900 tracking-tighter">BOT NETWORK X</span>
        </div>
        <div className="bg-slate-50 p-4 rounded-[calc(var(--radius)-1.2rem)] border border-slate-100 flex flex-col items-center shadow-sm">
          <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Estatus</span>
          <span className="text-[11px] font-black text-[hsl(var(--accent-success))] uppercase tracking-widest">Mitigado</span>
        </div>
      </div>
    </div>
  );
}
