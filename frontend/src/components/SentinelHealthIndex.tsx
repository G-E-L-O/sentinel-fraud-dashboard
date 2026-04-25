"use client";

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Shield } from 'lucide-react';

export default function SentinelHealthIndex() {
  const { t } = useLanguage();
  const [value, setValue] = useState(94.2);
  
  useEffect(() => {
    // Simulate slight fluctuations in institutional health
    const interval = setInterval(() => {
      setValue(prev => {
        const delta = (Math.random() - 0.5) * 0.4;
        return Math.min(99.9, Math.max(90, prev + delta));
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const strokeDasharray = `${(value * 282.7) / 100} 282.7`;

  return (
    <div className="flex flex-col items-center justify-center p-8 relative">
      {/* Outer Glow Circle */}
      <div className="absolute inset-0 flex items-center justify-center opacity-20 blur-[80px] animate-glow pointer-events-none">
        <div className="w-64 h-64 rounded-full bg-[hsl(var(--primary))]" />
      </div>

      <div className="relative w-72 h-72 animate-float">
        {/* SVG Gauge */}
        <svg className="w-full h-full transform -rotate-90 filter drop-shadow-2xl" viewBox="0 0 100 100">
          <circle
            cx="50" cy="50" r="45"
            fill="none" stroke="hsl(var(--border))"
            strokeWidth="6" className="opacity-20"
          />
          <circle
            cx="50" cy="50" r="45"
            fill="none" stroke="url(#healthGradient)"
            strokeWidth="8"
            strokeDasharray={`${(value * 282.7) / 100} 282.7`}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-in-out"
          />
          <defs>
            <linearGradient id="healthGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--accent-success))" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="p-4 bg-[hsla(var(--primary),0.05)] rounded-2xl mb-2 border border-[hsla(var(--primary),0.1)] shadow-sm">
            <Shield size={32} className="text-[hsl(var(--primary))]" />
          </div>
          <span className="text-6xl font-black text-slate-900 tracking-tighter leading-none italic">
            {value.toFixed(1)}%
          </span>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] mt-4 ml-1">
            {t('health_index')}
          </p>
          <div className="mt-5 flex items-center gap-2.5 px-4 py-1.5 bg-[hsla(var(--accent-success),0.05)] text-[hsl(var(--accent-success))] rounded-full border border-[hsla(var(--accent-success),0.15)] shadow-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--accent-success))] animate-pulse" />
            <span className="text-[9px] font-black uppercase tracking-widest leading-none">{t('health_status')}: OPTIMAL</span>
          </div>
        </div>
      </div>
    </div>
  );
}
