"use client";

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import SentinelTacticalMap from '@/components/SentinelTacticalMap';
import RegionalThreats from '@/components/RegionalThreats';
import NetworkTacticalHUD from '@/components/NetworkTacticalHUD';
import LiveOperationFeed from '@/components/LiveOperationFeed';

export default function NetworkPage() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-8 animate-in fade-in zoom-in-95 duration-1000 pb-10">
      
      {/* 1. TACTICAL COMMAND HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between px-2 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
             <div className="w-2 h-2 rounded-full bg-[hsl(var(--primary))] animate-pulse shadow-[0_0_10px_hsla(var(--primary),0.8)]" />
             <p className="label-sm text-[hsl(var(--primary))] tracking-[0.4em]">{t('nav_network')}</p>
          </div>
          <h1 className="title-h1 flex items-center gap-3">
            Terminal de Inteligencia <span className="text-[hsl(var(--primary))]">3D</span>
          </h1>
        </div>
      </div>

      {/* 2. TOP KPI HUD */}
      <NetworkTacticalHUD />

      {/* 3. MAIN WAR ROOM GRID */}
      <div className="grid grid-cols-12 gap-8 items-stretch">
        
        {/* LEFT: STRATEGIC MAP (The Core of Intelligence) */}
        <div className="col-span-12 xl:col-span-8">
          <div className="sticky top-6">
            <SentinelTacticalMap />
          </div>
        </div>

        {/* RIGHT: REGIONAL FORENSICS & LIVE OP PULSE */}
        <div className="col-span-12 xl:col-span-4 flex flex-col gap-8 h-full">
           
           {/* Section 1: Regional Threat Intelligence */}
           <div className="card-institucional !p-8 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[hsla(var(--primary),0.05)] rounded-full blur-3xl group-hover:bg-[hsla(var(--primary),0.1)] transition-colors" />
              <RegionalThreats />
           </div>
           
           {/* Section 2: Real-time Operational Feed */}
           <div className="flex-1 min-h-[400px]">
              <LiveOperationFeed />
           </div>

        </div>

      </div>
    </div>
  );
}
