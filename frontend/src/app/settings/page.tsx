"use client";

import React, { useState } from 'react';
import { 
  Shield, 
  Zap, 
  Database, 
  Eye, 
  Lock, 
  Globe, 
  Palette, 
  Bell, 
  FileText, 
  Bot,
  Activity,
  History,
  AlertTriangle,
  Save,
  RefreshCw
} from 'lucide-react';
import SettingsSection from '@/components/SettingsSection';

export default function SettingsPage() {
  const [riskSensitivity, setRiskSensitivity] = useState(75);
  const [retentionDays, setRetentionDays] = useState(365);

  return (
    <div className="flex flex-col gap-10 pb-20 animate-in fade-in slide-in-from-bottom-5 duration-700">
      
      {/* 1. HEADER HERO */}
      <div className="flex flex-col md:flex-row md:items-end justify-between px-4 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
             <div className="w-2 h-2 rounded-full bg-[hsl(var(--primary))] animate-pulse shadow-[0_0_10px_hsla(var(--primary),0.5)]" />
             <p className="label-sm text-[hsl(var(--primary))] tracking-[0.4em]">Configuración Maestra</p>
          </div>
          <h1 className="title-h1 italic">
            Terminal de Comando <span className="text-[hsl(var(--primary))] NOT-italic">2026</span>
          </h1>
          <p className="label-sm mt-2 opacity-70">
             Sincronización de Protocolos Bancarios • Nivel de Seguridad 5
          </p>
        </div>

        <button className="flex items-center gap-3 bg-[hsl(var(--primary))] hover:brightness-110 text-white px-8 py-3.5 rounded-[var(--radius)] shadow-2xl transition-all active:scale-95 group">
           <Save size={18} className="group-hover:rotate-12 transition-transform" />
           <span className="label-sm text-white">Aplicar Todos los Cambios</span>
        </button>
      </div>

      {/* 2. SETTINGS GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 px-2">
        
        {/* SECTION: RISK ENGINE */}
        <SettingsSection 
          title="Motor de Riesgo Nacional" 
          description="Ajuste de sensibilidad y umbrales algorítmicos" 
          icon={Shield}
          badge="Core"
        >
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-black text-slate-700 uppercase tracking-tight">Sensibilidad de Detección</span>
                <span className="text-lg font-black text-[hsl(var(--primary))]">{riskSensitivity}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={riskSensitivity} 
                onChange={(e) => setRiskSensitivity(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[hsl(var(--primary))] hover:brightness-110 transition-colors" 
              />
              <div className="flex justify-between mt-2 text-[9px] font-black text-slate-400 uppercase tracking-widest italic">
                <span>Conservador</span>
                <span>Agresivo (SBS Standard)</span>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-1 p-4 bg-slate-50 rounded-[var(--radius)] border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Umbral Crítico</p>
                <input type="text" defaultValue="85%" className="bg-transparent border-none p-0 text-sm font-black text-[hsl(var(--accent-destructive))] w-full focus:outline-none" />
              </div>
              <div className="flex-1 p-4 bg-slate-50 rounded-[var(--radius)] border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Umbral Alerta</p>
                <input type="text" defaultValue="60%" className="bg-transparent border-none p-0 text-sm font-black text-[hsl(var(--accent-warning))] w-full focus:outline-none" />
              </div>
            </div>
          </div>
        </SettingsSection>

        {/* SECTION: AI FORENSICS */}
        <SettingsSection 
          title="Inteligencia Forense (IA)" 
          description="Configuración de análisis y explicabilidad" 
          icon={Bot}
          badge="Active"
          badgeColor="bg-amber-500"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-[var(--radius)] border border-slate-100 group/item hover:border-[hsla(var(--primary),0.3)] transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-slate-400 shadow-sm">
                  <Eye size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-700 uppercase tracking-tight">Análisis Multipaso</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">Profundidad de grafos avanzada</p>
                </div>
              </div>
              <div className="w-10 h-5 bg-[hsl(var(--primary))] rounded-full relative shadow-inner">
                <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-[var(--radius)] border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Modo de Explicación</p>
                <select className="bg-transparent border-none text-xs font-black text-[hsl(var(--primary))] focus:outline-none uppercase cursor-pointer w-full">
                  <option>Resumen Ejecutivo</option>
                  <option>Técnico Forense</option>
                  <option>Manual de Auditoría</option>
                </select>
              </div>
              <div className="p-4 bg-slate-50 rounded-[var(--radius)] border border-slate-100">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Modelo Activo</p>
                <span className="text-xs font-black text-slate-900 uppercase">Sentinel-X Pro v4.2</span>
              </div>
            </div>
          </div>
        </SettingsSection>

        {/* SECTION: CONNECTIVITY */}
        <SettingsSection 
          title="Puente de Datos (Feeds)" 
          description="Sincronización con fuentes externas" 
          icon={Globe}
          badgeColor="bg-green-500"
        >
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Master API Key (Encrypted)</label>
              <div className="relative">
                <input 
                  type="password" 
                  defaultValue="sk-sentinel-2026-hq-prod-xyz"
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3 text-xs font-mono text-slate-800 focus:border-indigo-300 focus:ring-0 transition-all outline-none"
                />
                <Lock size={14} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300" />
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-green-50/50 border border-green-100 rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-black text-green-700 uppercase tracking-tight italic">Sincronización SBS Perú: Activa</span>
              </div>
              <button className="text-[9px] font-black text-indigo-600 uppercase underline decoration-indigo-500/20 underline-offset-4 hover:decoration-indigo-600 transition-all">Re-Sincronizar</button>
            </div>
          </div>
        </SettingsSection>

        {/* SECTION: GOVERNANCE */}
        <SettingsSection 
          title="Gobernanza y Retención" 
          description="Políticas de cumplimiento y auditoría" 
          icon={Database}
          badge="Compliance"
          badgeColor="bg-slate-900"
        >
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-black text-slate-700 uppercase tracking-tight">Periodo de Retención</span>
                <span className="text-lg font-black text-slate-900">{retentionDays} Días</span>
              </div>
              <input 
                type="range" 
                min="30" 
                max="3650" 
                step="30"
                value={retentionDays} 
                onChange={(e) => setRetentionDays(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-slate-900 hover:accent-black transition-colors" 
              />
              <div className="flex justify-between mt-2 text-[9px] font-black text-slate-400 uppercase tracking-widest italic">
                <span>Rápido (30d)</span>
                <span>Audit Standard (10 Años)</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="flex-1 flex items-center justify-center gap-2 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all active:scale-95">
                <FileText size={14} />
                Bitácora de Auditoría
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-4 border border-slate-200 text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95">
                <Database size={14} />
                Limpiar Cache
              </button>
            </div>
          </div>
        </SettingsSection>

        {/* SECTION: LOOK & FEEL */}
        <SettingsSection 
          title="Experiencia Visual (HUD)" 
          description="Personalización del centro de mando" 
          icon={Palette}
           badge="UX"
           badgeColor="bg-purple-500"
        >
          <div className="space-y-4">
             <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-indigo-50/50 border border-indigo-100 rounded-2xl flex flex-col items-center">
                   <div className="w-10 h-10 bg-indigo-600 rounded-xl mb-3 shadow-[0_5px_15px_rgba(79,70,229,0.4)]" />
                   <span className="text-[9px] font-black text-indigo-700 uppercase tracking-widest">War Room Dark</span>
                </div>
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col items-center opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                   <div className="w-10 h-10 bg-slate-100 border border-slate-200 rounded-xl mb-3" />
                   <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Corporate Light</span>
                </div>
             </div>

             <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-3">
                   <Zap size={16} className="text-indigo-600" />
                   <span className="text-[10px] font-black text-slate-700 uppercase tracking-tight">Modo Auditoría Técnica</span>
                </div>
                <div className="w-10 h-5 bg-slate-200 rounded-full relative">
                   <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm" />
                </div>
             </div>
          </div>
        </SettingsSection>

        {/* SECTION: ALERTS */}
        <SettingsSection 
          title="Protocolos de Alerta" 
          description="Gestión de notificaciones e incidentes" 
          icon={Bell}
          badge="Direct"
          badgeColor="bg-red-500"
        >
          <div className="space-y-4">
             <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div>
                   <p className="text-[10px] font-black text-slate-700 uppercase tracking-tight">Notificaciones Push</p>
                   <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">Solo alertas críticas (+85%)</p>
                </div>
                <div className="w-10 h-5 bg-indigo-600 rounded-full relative">
                   <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm" />
                </div>
             </div>

             <button className="w-full flex items-center justify-between p-4 bg-white border border-red-100 rounded-2xl group hover:bg-red-50 transition-all">
                <div className="flex items-center gap-3">
                   <AlertTriangle size={16} className="text-red-500" />
                   <span className="text-[10px] font-black text-red-700 uppercase tracking-tight">Configurar Webhook de Pánico</span>
                </div>
                <RefreshCw size={14} className="text-red-300 group-hover:rotate-180 transition-transform duration-500" />
             </button>
          </div>
        </SettingsSection>

      </div>
    </div>
  );
}
