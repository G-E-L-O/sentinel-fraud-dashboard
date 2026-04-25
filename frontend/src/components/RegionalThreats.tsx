"use client";

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { MapPin, ArrowUpRight, Globe2, Activity, ShieldCheck } from 'lucide-react';

export default function RegionalThreats() {
  const { t } = useLanguage();

  const regions = [
    { name: "Puno / Juliaca", risk: 96, trend: "+14%", status: "Critical", color: "text-red-400 bg-red-500/10", glow: "shadow-red-500/20" },
    { name: "Lima (Metropolitana)", risk: 88, trend: "+8%", status: "High", color: "text-orange-400 bg-orange-500/10", glow: "shadow-orange-500/20" },
    { name: "Loreto (Iquitos)", risk: 72, trend: "+11%", status: "High", color: "text-amber-400 bg-amber-500/10", glow: "shadow-amber-500/20" },
    { name: "Cusco", risk: 45, trend: "+2%", status: "Medium", color: "text-indigo-400 bg-indigo-500/10", glow: "shadow-indigo-500/20" },
    { name: "Arequipa", risk: 18, trend: "-4%", status: "Low", color: "text-green-400 bg-green-500/10", glow: "shadow-green-500/20" },
  ];

  return (
    <div className="flex flex-col h-full text-slate-900">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
           <div className="p-2.5 bg-[hsla(var(--primary),0.1)] rounded-xl text-[hsl(var(--primary))] border border-[hsla(var(--primary),0.2)]">
             <Globe2 size={20} />
           </div>
           <div>
              <h3 className="title-h2">{t('regional_exposure')}</h3>
              <p className="label-sm mt-0.5">Tactical Geospatial Analysis</p>
           </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-full border border-slate-200">
           <Activity size={10} className="text-[hsl(var(--primary))] animate-pulse" />
           <span className="text-[9px] font-black uppercase tracking-tighter text-slate-500">Live</span>
        </div>
      </div>

      <div className="space-y-3 flex-1">
        {regions.sort((a,b) => b.risk - a.risk).map((region, i) => (
          <div key={i} className="group p-4 bg-slate-50 hover:bg-indigo-50/50 rounded-[var(--radius)] border border-slate-100 transition-all cursor-pointer hover:border-indigo-100 hover:translate-x-1">
            <div className="flex items-center justify-between mb-3">
               <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 ${region.status === 'Medium' ? 'text-[hsl(var(--primary))] bg-[hsla(var(--primary),0.1)]' : region.color} rounded-lg flex items-center justify-center border border-white/10 shadow-lg`}>
                    <MapPin size={14} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900 tracking-widest uppercase">{region.name}</h4>
                    <span className={`text-[8px] font-black uppercase italic ${region.status === 'Medium' ? 'text-[hsl(var(--primary))]' : region.color.replace('bg-', 'text-')}`}>{region.status}</span>
                  </div>
               </div>
               <div className="text-right">
                  <span className="text-sm font-black text-slate-900 tracking-tighter">{region.risk}%</span>
                  <div className={`flex items-center justify-end text-[9px] font-black ${region.trend.startsWith('+') ? 'text-red-400' : 'text-green-400'}`}>
                    {region.trend.startsWith('+') ? <ArrowUpRight size={10} /> : null}
                    {region.trend}
                  </div>
               </div>
            </div>
            
            {/* Forensic Risk Bar */}
            <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden border border-slate-100">
                <div 
                  className={`h-full ${region.status === 'Medium' ? 'bg-[hsl(var(--primary))]' : region.color.split(' ')[1]} rounded-full transition-all duration-1000 group-hover:brightness-125`} 
                  style={{ width: `${region.risk}%` }} 
                />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-gradient-to-br from-[hsl(var(--primary-hue),var(--primary-sat),35%)] to-[hsl(var(--primary-hue),var(--primary-sat),15%)] rounded-[var(--radius)] relative overflow-hidden group shadow-2xl border border-white/20">
         <div className="absolute -top-6 -right-6 p-4 opacity-10 group-hover:scale-110 transition-transform blur-sm">
           <ShieldCheck size={120} />
         </div>
         <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3 text-white">
               <div className="w-2 h-2 bg-white rounded-full animate-ping" />
               <h4 className="text-[10px] font-black uppercase tracking-[0.3em] italic">Active Protocol</h4>
            </div>
            <p className="body-text text-white/80 opacity-100 mb-6 italic">
               Monitorización ininterrumpida de fronteras y sucursales críticas en territorio peruano.
            </p>
            <button className="w-full py-3 bg-white/10 hover:bg-white/20 backdrop-blur-xl rounded-2xl text-[9px] font-black uppercase tracking-[0.3em] transition-all border border-white/20 hover:border-white/40 shadow-xl group/btn overflow-hidden relative">
               <span className="relative z-10">Review Security Protocol</span>
               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
            </button>
         </div>
      </div>
    </div>
  );
}
