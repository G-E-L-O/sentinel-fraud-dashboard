"use client";

import React, { useState, useEffect } from 'react';
import { Shield, AlertCircle, Activity } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface RiskDonutProps {
  score: number;
  dynamicFactor?: string;
}

export default function RiskDonut({ score, dynamicFactor }: RiskDonutProps) {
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

  const strokeDasharray = `${(percentage * 100) / 100} ${100 - percentage}`;

  return (
    <div className="flex flex-col items-center gap-6 py-2 w-full">
      {/* Donut Chart */}
      <div className="relative w-32 h-32 flex-shrink-0">
        <svg 
          className={`w-full h-full transform -rotate-90 transition-all duration-[1500ms] ease-out ${pulse ? 'scale-110 drop-shadow-[0_0_20px_rgba(239,68,68,0.7)]' : ''}`} 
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
          <span className={`text-2xl font-black leading-none transition-colors duration-1000 ${pulse ? 'text-red-500' : 'text-slate-900'}`}>{percentage}%</span>
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter mt-1">{t('risk_score_label')}</span>
        </div>
      </div>

      {/* Breakdown Factors */}
      <div className="flex-1 space-y-3 w-full">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="text-slate-400" size={14} />
          <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{t('risk_factors')}</h4>
        </div>
        
        <div className="space-y-2">
          {pulse && (
            <div className="flex items-center justify-between p-2 bg-red-50 text-red-700 rounded-lg border border-red-200 shadow-sm animate-pulse-fast">
              <div className="flex items-center gap-2">
                <Activity size={12} className="animate-bounce" />
                <span className="text-[11px] font-bold">{dynamicFactor || "Graph Contamination Detected"}</span>
              </div>
              <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-red-600 text-white shadow">
                LIVE
              </span>
            </div>
          )}

          {[
            { label: "IP/Device Fingerprint Mismatch", risk: "HIGH" },
            { label: "Unusual Velocity (3 tx/min)", risk: "MEDIUM" },
            { label: "High Risk Country (Geo-Fencing)", risk: "HIGH" }
          ].map((factor, i) => (
            <div key={i} className={`flex items-center justify-between p-2 bg-slate-50 rounded-lg border border-slate-100/50 transition-opacity duration-500 ${pulse ? 'opacity-40' : 'opacity-100'}`}>
              <div className="flex items-center gap-2">
                <AlertCircle className={factor.risk === 'HIGH' ? 'text-red-500' : 'text-amber-500'} size={12} />
                <span className="text-[11px] font-medium text-slate-700">{factor.label}</span>
              </div>
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                factor.risk === 'HIGH' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
              }`}>
                {factor.risk}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
