"use client";

import React, { useState, useEffect } from 'react';
import { 
  Zap, Shield, Globe, Activity, Fingerprint, 
  ArrowRight, TrendingUp, AlertCircle, Database, 
  FileCheck, Cpu, Network, User as UserIcon,
  CheckCircle2, X, CreditCard, Search
} from "lucide-react";
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useFraud } from '@/context/FraudContext';
import RiskDonut from '@/components/RiskDonut';

export default function RiskAnalysisPage() {
  const { t } = useLanguage();
  const { alerts, selectedAlert, setSelectedAlert } = useFraud();
  
  // View mode state
  const [viewMode, setViewMode] = useState<'global' | 'individual'>('global');
  
  // Local state for sidebar search if desired, or just list
  const [searchTerm, setSearchTerm] = useState('');

  // Simulation states for sliders
  const [sensitivity, setSensitivity] = useState(74);
  const [llmStrictness, setLlmStrictness] = useState(88);
  const [anomalyThreshold, setAnomalyThreshold] = useState(62);

  // Auto-switch to individual if an alert is selected and we navigate here
  useEffect(() => {
    if (selectedAlert) {
      setViewMode('individual');
    }
  }, []);

  const handleResolve = (status: string) => {
    if (!selectedAlert) return;
    alert(`Case ${selectedAlert.user_id} resolved as ${status.toUpperCase()}`);
    // In a real app, remove from list or update backend
    setSelectedAlert(null);
    setViewMode('global');
  };

  // Filter alerts for the mini-sidebar
  const filteredAlerts = alerts.filter(a => 
    a.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.user_id.toLowerCase().includes(searchTerm.toLowerCase())
  ).slice(0, 10); // Limit to top 10 for performance/UI

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-700">
      {/* Header Section with Toggle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between px-2 gap-4">
        <div>
          <p className="label-sm text-[hsl(var(--primary))] mb-1">{t('elite_monitoring')}</p>
          <h1 className="title-h1">{t('strategic_analysis')}</h1>
        </div>

        <div className="flex items-center gap-4">
          {/* Global / Individual Toggle */}
          <div className="bg-slate-100 p-1 rounded-[var(--radius)] flex items-center border border-slate-200 shadow-inner">
            <button 
              onClick={() => setViewMode('global')}
              className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest rounded-[calc(var(--radius)-4px)] transition-all ${
                viewMode === 'global' ? 'bg-white text-[hsl(var(--primary))] shadow-sm' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {t('view_global')}
            </button>
            <button 
              onClick={() => setViewMode('individual')}
              className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest rounded-[calc(var(--radius)-4px)] transition-all ${
                viewMode === 'individual' ? 'bg-white text-[hsl(var(--primary))] shadow-sm' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {t('view_individual')}
            </button>
          </div>

          <div className="hidden md:flex items-center gap-2 bg-white px-4 py-2.5 rounded-[var(--radius)] border border-slate-200 shadow-sm">
            <div className="w-2 h-2 rounded-full bg-[hsl(var(--accent-success))] animate-pulse" />
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Risk Feed Alive</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-12 gap-5 min-h-[700px] overflow-hidden">
        
        {/* SIDEBAR: MINI ALERT LIST + INVESTIGATION CARD */}
        {viewMode === 'individual' && (
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-5 h-full overflow-hidden animate-in slide-in-from-left duration-500">
            
            {/* 1. COMPRESSED ALERT LIST */}
            <div className="card-institucional !p-0 flex flex-col h-[380px] overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <h3 className="label-sm">{t('table_title')}</h3>
                <div className="relative">
                  <Search size={12} className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Search..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-7 pr-2 py-1 text-[10px] bg-white border border-slate-200 rounded-lg outline-none focus:border-indigo-400 w-32" 
                  />
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar">
                {filteredAlerts.length > 0 ? (
                  filteredAlerts.map(alert => (
                    <div 
                      key={alert.id}
                      onClick={() => setSelectedAlert(alert)}
                      className={`px-4 py-3 border-b border-slate-50 cursor-pointer transition-all flex items-center gap-3 ${
                        selectedAlert?.id === alert.id ? 'bg-indigo-50/80 border-l-4 border-l-indigo-500' : 'hover:bg-slate-50 border-l-4 border-l-transparent'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                        selectedAlert?.id === alert.id ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {alert.user.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-[11px] font-black truncate ${selectedAlert?.id === alert.id ? 'text-indigo-900' : 'text-slate-900'}`}>{alert.user.name}</p>
                        <p className="text-[9px] text-slate-400 font-medium">Risk: {Math.round(alert.risk_score * 100)}%</p>
                      </div>
                      <div className={`w-2 h-2 rounded-full ${alert.risk_level === 'High' ? 'bg-red-500' : 'bg-amber-500'}`} />
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-2 opacity-50">
                    <AlertCircle size={20} />
                    <p className="text-[10px] font-bold uppercase">{t('waiting_investigation')}</p>
                  </div>
                )}
              </div>
            </div>

            {/* 2. MINI INVESTIGATION CARD (Details for currently selected) */}
            <div className="card-institucional !p-0 border-indigo-500/20 overflow-hidden shadow-indigo-100/50 flex-1 min-h-0 flex flex-col overflow-y-auto custom-scrollbar">
               {selectedAlert ? (
                 <>
                   <div className="p-5 bg-indigo-600 text-white relative">
                      <div className="absolute top-0 right-0 p-4 opacity-20"><Shield size={40} /></div>
                      <div className="flex items-start gap-4 relative z-10">
                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-white text-xl font-black">
                          {selectedAlert.user.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-md font-black leading-none mb-1">{selectedAlert.user.name}</h3>
                          <p className="text-[9px] text-indigo-100/70 font-medium tracking-tight truncate w-32">{selectedAlert.user_id}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <span className="px-2 py-0.5 bg-white text-indigo-600 text-[8px] font-black rounded-lg">ID {selectedAlert.id}</span>
                            <span className="px-2 py-0.5 bg-red-500 text-white text-[8px] font-black rounded-lg uppercase">{selectedAlert.risk_level}</span>
                          </div>
                        </div>
                      </div>
                   </div>

                   <div className="p-5 flex-1 flex flex-col gap-5">
                      {/* Risk Section - Masterful Distribution */}
                      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-4 mx-1">
                        <RiskDonut score={selectedAlert.risk_score} />
                      </div>

                      <div className="space-y-3 px-1">
                        <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-100/50 flex flex-col items-center text-center">
                           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('tx_type')}</p>
                           <p className="text-sm font-bold text-slate-900 uppercase tracking-tighter">INTRA-BANK TRANSFER</p>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                           <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-100/50">
                             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('col_amount')}</p>
                             <p className="text-sm font-black text-slate-900">$1,420.50</p>
                           </div>
                           <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-100/50">
                             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t('col_status')}</p>
                             <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-100 uppercase">PENDING</span>
                           </div>
                        </div>
                      </div>

                      {/* COMPRESSED ACTION BUTTONS */}
                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <button 
                          onClick={() => handleResolve('approved')}
                          className="py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-2"
                        >
                          <CheckCircle2 size={12} />
                          {t('resolve_approve')}
                        </button>
                        <button 
                          onClick={() => handleResolve('suspended')}
                          className="py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-2"
                        >
                          <X size={12} />
                          {t('suspend_account')}
                        </button>
                      </div>
                   </div>
                 </>
               ) : (
                 <div className="flex-1 flex flex-col items-center justify-center p-10 text-center gap-4">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-200">
                      <UserIcon size={32} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase mb-2">{t('waiting_selection_title')}</p>
                      <p className="text-[10px] text-slate-400 leading-relaxed">
                        {t('waiting_selection_desc')}
                      </p>
                    </div>
                    <Link 
                      href="/"
                      className="inline-flex items-center gap-2 mt-4 text-indigo-600 text-[10px] font-black uppercase tracking-widest hover:gap-3 transition-all"
                    >
                      {t('back_to_dashboard')} <ArrowRight size={12} />
                    </Link>
                 </div>
               )}
            </div>
          </div>
        )}

        {/* ANALYTICAL MODULES AREA */}
        <div className={`${viewMode === 'individual' ? 'col-span-12 lg:col-span-8' : 'col-span-12'} flex flex-col gap-5 transition-all duration-500 overflow-y-auto custom-scrollbar pr-2 pb-4`}>
          
          <div className="grid grid-cols-12 gap-5">
            {/* MODULE 1: AI Sensitivity (Morphs size) */}
            <div className={`${viewMode === 'individual' ? 'col-span-12' : 'col-span-12 xl:col-span-8'} card-institucional !p-8 group`}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-[hsla(var(--primary),0.05)] rounded-2xl flex items-center justify-center text-[hsl(var(--primary))] shadow-sm">
                  <Cpu size={22} />
                </div>
                <div>
                  <h2 className="title-h2">{t('ai_tuning')}</h2>
                  <p className="label-sm mt-1">Calibración de Redes Neuronales</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                 <div className="space-y-4">
                    <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-[0.1em]">
                      <span>{t('node_jump_threshold')}</span>
                      <span className="text-[hsl(var(--primary))]">{sensitivity}%</span>
                    </div>
                    <input type="range" value={sensitivity} onChange={(e) => setSensitivity(parseInt(e.target.value))} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[hsl(var(--primary))]" />
                 </div>
                 <div className="space-y-4">
                    <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-[0.1em]">
                      <span>{t('llm_strictness')}</span>
                      <span className="text-[hsl(var(--primary))]">{llmStrictness}%</span>
                    </div>
                    <input type="range" value={llmStrictness} onChange={(e) => setLlmStrictness(parseInt(e.target.value))} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[hsl(var(--primary))]" />
                 </div>
                 <div className="space-y-4">
                    <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-[0.1em]">
                      <span>{t('anomaly_detection')}</span>
                      <span className="text-[hsl(var(--primary))]">{anomalyThreshold}%</span>
                    </div>
                    <input type="range" value={anomalyThreshold} onChange={(e) => setAnomalyThreshold(parseInt(e.target.value))} className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[hsl(var(--primary))]" />
                 </div>
              </div>
            </div>

            {/* MODULE 2: Blast Radius */}
            <div className={`${viewMode === 'individual' ? 'col-span-12 md:col-span-6' : 'col-span-12 md:col-span-6 xl:col-span-4'} card-institucional !bg-[#0a0a0b] text-white !border-slate-800 relative overflow-hidden group`}>
              <div className="absolute top-0 right-0 w-24 h-24 bg-[hsla(var(--primary),0.05)] blur-[40px] group-hover:bg-[hsla(var(--primary),0.1)] transition-colors" />
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <div className="p-2 bg-white/5 rounded-lg text-[hsl(var(--primary))] border border-white/10">
                  <Network size={16} />
                </div>
                <h3 className="title-h2 text-slate-400 text-xs">{t('blast_radius_title')}</h3>
              </div>
              <div className="flex flex-col items-center justify-center py-4 relative z-10">
                 <div className="relative">
                    <div className="w-32 h-32 rounded-full border border-[hsla(var(--primary),0.2)] animate-pulse-soft" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="w-8 h-8 bg-[hsl(var(--primary))] rounded-full flex items-center justify-center shadow-lg shadow-[hsla(var(--primary),0.5)]"><AlertCircle size={16} /></div>
                    </div>
                 </div>
                 <div className="mt-8 text-center">
                    <p className="text-kpi">{viewMode === 'individual' && selectedAlert ? '7.1' : '4.2'} <span className="label-sm ml-2">{t('label_avg_hops')}</span></p>
                    <p className="body-text mt-3 italic px-4">"{t('desc_blast_radius')}"</p>
                 </div>
              </div>
            </div>

            {/* MODULE 3: Behavioral Biometrics */}
            <div className={`${viewMode === 'individual' ? 'col-span-12 md:col-span-6' : 'col-span-12 md:col-span-6 xl:col-span-4'} card-institucional group`}>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3 text-slate-900 border-l-4 border-[hsl(var(--primary))] pl-3">
                  <Fingerprint size={20} className="text-[hsl(var(--primary))]" />
                  <h3 className="title-h2">{t('biometrics_title')}</h3>
                </div>
              </div>
              
              <div className="relative h-24 bg-slate-50 rounded-[var(--radius)] overflow-hidden mb-8 border border-slate-100 shadow-inner">
                 <div className="absolute inset-0 bg-gradient-to-b from-[hsla(var(--primary),0.1)] via-transparent to-transparent animate-scan z-10" />
                 <div className="h-full flex items-end gap-1.5 px-6 pt-6">
                    {[10, 40, 20, 60, 30, 80, 40, 50, 45, 70, 30, 60].map((v, i) => (
                      <div key={i} className="flex-1 bg-[hsla(var(--primary),0.2)] rounded-t-lg transition-all duration-700 group-hover:bg-[hsl(var(--primary))]" style={{ height: `${v}%` }} />
                    ))}
                 </div>
              </div>
              
              <div className="grid grid-cols-2 text-center gap-4">
                 <div className="bg-slate-50 p-4 rounded-[var(--radius)] border border-slate-100 flex flex-col items-center">
                    <p className="label-sm mb-1">{t('human_cadence')}</p>
                    <p className="text-kpi text-2xl">{viewMode === 'individual' && selectedAlert ? '12.2%' : '92.4%'}</p>
                 </div>
                 <div className="bg-red-50 p-4 rounded-[var(--radius)] border border-red-100 flex flex-col items-center">
                    <p className="label-sm text-red-500 mb-1">{t('bot_pattern')}</p>
                    <p className="text-kpi text-red-600 text-2xl">{viewMode === 'individual' && selectedAlert ? '87.8%' : '7.6%'}</p>
                 </div>
              </div>
            </div>

            {/* MODULE 4: Fiat-to-Crypto Leakage */}
            <div className={`${viewMode === 'individual' ? 'col-span-12 md:col-span-6' : 'col-span-12 xl:col-span-5'} card-institucional !pb-8 group`}>
               <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 bg-[hsla(var(--primary),0.05)] rounded-xl flex items-center justify-center text-[hsl(var(--primary))]">
                    <Globe size={18} />
                  </div>
                  <h2 className="title-h2">{t('fiat_leak_title')}</h2>
               </div>
              
              <div className="flex items-center justify-around h-32 mb-8 bg-[hsl(var(--background))] rounded-[var(--radius)] border border-dashed border-slate-200 shadow-inner p-6">
                 <div className="flex flex-col items-center gap-2">
                   <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100"><Database className="text-slate-400" size={24} /></div>
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">FIAT BANK</span>
                 </div>
                 <div className="flex-1 max-w-[100px] h-1 bg-slate-200 relative rounded-full overflow-hidden mx-4">
                    <div className="absolute inset-y-0 left-0 bg-[hsl(var(--accent-destructive))] w-full animate-[flow_2s_infinite]" />
                 </div>
                 <div className="flex flex-col items-center gap-2">
                   <div className="p-3 bg-white rounded-xl shadow-sm border border-[hsla(var(--primary),0.2)]"><Zap className="text-[hsl(var(--primary))]" size={24} /></div>
                   <span className="text-[10px] font-black text-[hsl(var(--primary))] uppercase tracking-widest">CRYPTO NODE</span>
                 </div>
              </div>
              <div className="flex justify-between items-center px-4 py-4 bg-slate-50/50 rounded-2xl border border-slate-100">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Destinatario:</span>
                <span className="text-[11px] font-black text-slate-900 truncate ml-4 tracking-tighter">Mixing.Pool.Monero_Node9</span>
              </div>
            </div>

            {/* MODULE 5: Compliance Audit */}
            <div className={`${viewMode === 'individual' ? 'col-span-12 md:col-span-6' : 'col-span-12 xl:col-span-3'} card-institucional !bg-[hsla(var(--primary),0.02)] !border-[hsla(var(--primary),0.1)] flex flex-col justify-between`}>
              <div>
                <div className="flex items-center gap-3 text-[hsl(var(--primary))] border-b border-[hsla(var(--primary),0.1)] pb-4 mb-6">
                  <FileCheck size={20} />
                  <h3 className="title-h2 text-[hsl(var(--primary))]">{t('compliance_audit')}</h3>
                </div>
                <p className="body-text mb-8">{t('desc_compliance')}</p>
              </div>

              <div className="space-y-4">
                 <div className="p-4 bg-white rounded-2xl border border-[hsla(var(--primary),0.1)] shadow-sm flex items-center justify-between">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter italic">Auto-SAR Score</span>
                    <span className="font-black text-[hsl(var(--primary))] text-xl tracking-tighter">99.8%</span>
                 </div>
                 <button className="w-full py-4 bg-[hsl(var(--primary))] text-white rounded-[calc(var(--radius)-1rem)] text-[10px] font-black uppercase tracking-widest hover:brightness-110 shadow-xl transition-all active:scale-95">
                    {t('label_download_log')}
                 </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
