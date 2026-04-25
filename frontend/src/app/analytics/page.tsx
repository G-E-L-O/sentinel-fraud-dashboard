"use client";

import React from 'react';
import { 
  Zap, Brain, Timer, ShieldCheck, 
  BarChart3, ArrowUpRight, ArrowDownRight,
  Sparkles, Layers, Activity
} from "lucide-react";
import { useLanguage } from '@/context/LanguageContext';
import { useFraud } from '@/context/FraudContext';
import SentinelHealthIndex from '@/components/SentinelHealthIndex';
import PredictiveGrowthChart from '@/components/PredictiveGrowthChart';
import AttackVectorRadar from '@/components/AttackVectorRadar';

export default function AnalyticsPage() {
  const { t } = useLanguage();
  const { stats } = useFraud();

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-1000 pb-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between px-2 gap-4">
        <div>
          <p className="label-sm text-indigo-500 mb-1">{t('nav_analytics')}</p>
          <h1 className="title-h1">{t('analytics_title')}</h1>
        </div>
        <div className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl shadow-lg shadow-indigo-200">
          <Sparkles size={16} className="animate-pulse" />
          <span className="text-xs font-black uppercase tracking-wider italic">Auto-Intelligence Active</span>
        </div>
      </div>

      {/* Main Analytics Bento Grid */}
      <div className="grid grid-cols-12 gap-6">
        
        {/* ROW 1: MASTER KPI & PREDICTIVE */}
        <div className="col-span-12 lg:col-span-5 card-institucional !p-0 overflow-hidden relative group border-[hsla(var(--primary),0.1)] shadow-[hsla(var(--primary),0.05)]">
          <div className="absolute top-0 right-0 p-8 text-[hsl(var(--primary))] opacity-5 group-hover:opacity-10 transition-opacity">
            <Activity size={180} />
          </div>
          <div className="relative z-10">
             <SentinelHealthIndex />
          </div>
          <div className="px-10 pb-8 -mt-2 text-center relative z-10">
            <p className="label-sm italic max-w-[240px] mx-auto">{t('desc_health_index')}</p>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7 card-institucional !p-0 overflow-hidden relative">
           <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white/50">
             <div className="flex flex-col">
               <h3 className="title-h2 text-slate-700 text-xs mb-1">{t('predictive_forecast')}</h3>
               <p className="label-sm italic hidden md:block">{t('desc_predictive')}</p>
             </div>
             <div className="flex items-center gap-2 px-3 py-1.5 bg-[hsla(var(--primary),0.05)] text-[hsl(var(--primary))] rounded-full border border-[hsla(var(--primary),0.15)] animate-pulse">
               <Brain size={14} />
               <span className="text-[9px] font-black uppercase tracking-widest italic">AI Powered</span>
             </div>
           </div>
           <div className="p-2">
             <PredictiveGrowthChart />
           </div>
        </div>

        {/* ROW 2: GLASS AI BRIEFING & RADAR */}
        <div className="col-span-12 lg:col-span-8 card-institucional !bg-[hsl(var(--surface))] relative overflow-hidden flex flex-col justify-center min-h-[340px] group">
           <div className="absolute top-0 left-0 w-32 h-32 bg-[hsla(var(--primary),0.03)] blur-3xl" />
           <div className="absolute bottom-0 right-0 w-48 h-48 bg-[hsla(var(--primary),0.05)] blur-3xl opacity-50" />
           
           <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-[hsla(var(--primary),0.05)] rounded-2xl flex items-center justify-center text-[hsl(var(--primary))] shadow-sm group-hover:scale-110 transition-transform">
                <Brain size={24} />
              </div>
              <div>
                <h3 className="title-h2 text-lg">{t('ai_briefing')}</h3>
                <p className="label-sm text-[hsl(var(--primary))] mt-1">April 2026 Intelligence Report</p>
              </div>
           </div>

            <div className="space-y-4 relative z-10">
              <div className="flex gap-5 p-5 bg-slate-50/50 border border-slate-100 rounded-[var(--radius)] shadow-sm hover:border-[hsla(var(--primary),0.2)] hover:translate-x-2 transition-all">
                 <div className="w-1.5 h-auto bg-[hsl(var(--accent-success))] rounded-full" />
                 <div>
                    <h4 className="title-h2 mb-1">Optimización Detectada</h4>
                    <p className="body-text">
                       La auto-sanación ha reducido el **Radio de Impacto** en un 12.4% este mes. Se recomienda mantener el umbral actual.
                    </p>
                 </div>
              </div>

              <div className="flex gap-5 p-5 bg-slate-50/50 border border-slate-100 rounded-[var(--radius)] shadow-sm hover:border-[hsla(var(--primary),0.2)] hover:translate-x-2 transition-all">
                 <div className="w-1.5 h-auto bg-[hsl(var(--accent-warning))] rounded-full" />
                 <div>
                    <h4 className="title-h2 mb-1">Vulnerabilidad en Proyección</h4>
                    <p className="body-text">
                       Se detectó un patrón de **Identidad Sintética** emergente. Prohibición preventiva de 15 nodos activada.
                    </p>
                 </div>
              </div>

              <div className="flex gap-5 p-5 bg-slate-50/50 border border-slate-100 rounded-[var(--radius)] shadow-sm hover:border-[hsla(var(--primary),0.2)] hover:translate-x-2 transition-all">
                 <div className="w-1.5 h-auto bg-[hsl(var(--primary))] rounded-full" />
                 <div>
                    <h4 className="title-h2 mb-1">Salud del Cumplimiento</h4>
                    <p className="body-text">
                       El canal de Auto-SAR ha procesado exitosamente 142 reportes sin intervención manual este bimestre.
                    </p>
                 </div>
              </div>
           </div>
        </div>

        <div className="col-span-12 lg:col-span-4 card-institucional !p-0 overflow-hidden flex flex-col">
           <div className="p-6 border-b border-slate-50 bg-slate-50/30">
             <h3 className="title-h2 text-slate-700 text-xs mb-1">{t('attack_vectors')}</h3>
             <p className="label-sm italic">{t('desc_attack_radar')}</p>
           </div>
           <div className="flex-1 p-4">
             <AttackVectorRadar />
           </div>
        </div>

        {/* ROW 3: OPERATION KPIS */}
        {[
          { icon: Timer, label: t('kpi_mttd'), value: '1.8s', trend: '-12%', up: false, color: 'var(--primary)' },
          { icon: Layers, label: t('kpi_fraud_prevented'), value: '$1.4M', trend: '0.8%', up: true, color: 'var(--accent-success)' },
          { icon: Zap, label: t('self_healing_velocity'), value: '98.4%', trend: '2.1%', up: true, color: 'var(--accent-destructive)' },
          { icon: ShieldCheck, label: t('kpi_false_positive_ratio'), value: '0.03%', trend: '-0.01%', up: false, color: 'hsl(var(--primary))' },
        ].map((kpi, i) => (
          <div key={i} className="col-span-12 md:col-span-6 lg:col-span-3 card-institucional flex items-center gap-5 group">
            <div className={`w-14 h-14 bg-[hsla(var(--primary),0.05)] text-[hsl(var(--primary))] rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
              <kpi.icon size={28} />
            </div>
            <div>
              <p className="label-sm mb-1 italic">{kpi.label}</p>
              <div className="flex items-end gap-2">
                <span className="text-kpi text-2xl leading-none">{kpi.value}</span>
                <div className={`flex items-center ${kpi.up ? 'text-red-500' : 'text-green-500'} text-[10px] font-black mb-0.5`}>
                  {kpi.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {kpi.trend}
                </div>
              </div>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
