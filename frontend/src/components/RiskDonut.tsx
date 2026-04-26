"use client";

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';

interface RiskDonutProps {
  score: number;
}

export default function RiskDonut({ score }: RiskDonutProps) {
  const { t } = useLanguage();
  const percentage = Math.round(score * 100);
  
  // Real-time animation states
  const [pulse, setPulse] = useState(false);
  const [prevScore, setPrevScore] = useState(score);

  useEffect(() => {
    if (score > prevScore && prevScore !== 0) {
      setPulse(true);
      const timer = setTimeout(() => setPulse(false), 2500);
      return () => clearTimeout(timer);
    }
    setPrevScore(score);
  }, [score, prevScore]);

  return (
    <div className="flex flex-col items-center justify-center py-2 w-full">
      {/* Donut Chart - CLEAN & PURE */}
      <div className="relative w-40 h-40 flex-shrink-0">
        <svg 
          className={`w-full h-full transform -rotate-90 transition-all duration-[1500ms] ease-out ${pulse ? 'scale-110 drop-shadow-[0_0_25px_rgba(239,68,68,0.8)]' : ''}`} 
          viewBox="0 0 36 36"
        >
          <circle
            cx="18" cy="18" r="16"
            fill="none" className={`stroke-slate-100 ${pulse ? 'opacity-20' : ''} transition-opacity duration-500`}
            strokeWidth="3.5"
          />
          <circle
            cx="18" cy="18" r="16"
            fill="none" className="stroke-red-500 transition-all duration-1000 ease-out"
            strokeWidth="3.5"
            strokeDasharray={`${percentage} 100`}
            strokeDashoffset="0"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-3xl font-black leading-none transition-all duration-1000 ${pulse ? 'text-red-500 scale-125' : 'text-slate-900'}`}>{percentage}%</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">Riesgo IA</span>
        </div>
      </div>
    </div>
  );
}
