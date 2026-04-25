"use client";

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { TrendingUp, Brain } from 'lucide-react';

export default function PredictiveGrowthChart() {
  const { t } = useLanguage();
  
  // Real data points (1-4)
  const realPoints = "0,80 40,60 80,75 120,40 160,55 200,30";
  // Forecast points (dashed/glow area)
  const forecastPoints = "200,30 240,25 280,45 320,15 360,20";

  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="flex flex-col gap-6 p-6 h-full">
      <div className="relative flex-1 bg-slate-50/50 rounded-2xl border border-slate-100 overflow-hidden p-4">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 360 100">
          <defs>
            <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Grid Lines */}
          {[0, 25, 50, 75, 100].map(val => (
            <line key={val} x1="0" y1={val} x2="360" y2={val} stroke="#e2e8f0" strokeWidth="0.5" strokeDasharray="4 4" />
          ))}

          {/* Real Line Shadow/Area */}
          <path
            d={`M0,100 L${realPoints} L200,100 Z`}
            fill="url(#chartGradient)"
            className="transition-all duration-1000"
          />

          {/* Real Line */}
          <polyline
            points={realPoints}
            fill="none"
            stroke="#6366f1"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-1000"
          />

          {/* Forecast Line (Glow + Dash) */}
          <polyline
            points={forecastPoints}
            fill="none"
            stroke="#a855f7"
            strokeWidth="3"
            strokeDasharray="6 4"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#glow)"
            className="opacity-60"
          />

          {/* Data Nodes */}
          <circle cx="200" cy="30" r="4" fill="#6366f1" stroke="white" strokeWidth="2" />
          <circle cx="360" cy="20" r="4" fill="#a855f7" stroke="white" strokeWidth="2" className="animate-pulse" />
        </svg>

        {/* Labels */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between text-[8px] font-bold text-slate-400 uppercase tracking-widest">
          <span>{mounted ? new Date().toLocaleString('default', { month: 'short' }) : '...'}</span>
          <span className="text-indigo-400">TODAY</span>
          <span className="text-purple-400">PROJECTION (30D)</span>
        </div>
      </div>
    </div>
  );
}
