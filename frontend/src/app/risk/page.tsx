"use client";

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Shield, Globe, Activity, Fingerprint, 
  Search, Loader2, Layers, ChevronDown, ChevronUp, 
  Terminal, Cpu, Network, User as UserIcon, CreditCard,
  CheckCircle2, X
} from "lucide-react";
import { useLanguage } from '@/context/LanguageContext';
import { useFraud, APITransaction } from '@/context/FraudContext';
import RiskDonut from '@/components/RiskDonut';

export default function RiskAnalysisPage() {
  const { t } = useLanguage();
  const { 
    alerts, transactions,
    selectedAlert, setSelectedAlert, 
    loading, stats, aiConfig, updateAIConfig, resolveAlert
  } = useFraud();
  
  const [filter, setFilter] = useState<'all' | 'flagged' | 'approved'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [minRisk, setMinRisk] = useState(0);
  const [expandedUsers, setExpandedUsers] = useState<Set<string>>(new Set());

  const [localConfig, setLocalConfig] = useState(aiConfig);
  const [isSaving, setIsSaving] = useState(false);
  const [isResolving, setIsResolving] = useState(false);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => { setLocalConfig(aiConfig); }, [aiConfig]);

  const syncConfig = (newConfig: Partial<typeof aiConfig>) => {
    setIsSaving(true);
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(async () => {
      await updateAIConfig(newConfig);
      setIsSaving(false);
    }, 1000);
  };

  const handleSliderChange = (key: keyof typeof aiConfig, value: number) => {
    const updated = { ...localConfig, [key]: value };
    setLocalConfig(updated);
    syncConfig({ [key]: value });
  };

  const handleResolveAction = async (status: string) => {
    if (!selectedAlert) return;
    setIsResolving(true);
    try {
      await resolveAlert(selectedAlert.id, status);
    } finally {
      setIsResolving(false);
    }
  };

  const consolidatedData = useMemo(() => {
    let filtered = [...transactions];
    if (filter === 'flagged') filtered = filtered.filter(tx => tx.status === 'FLAGGED' || tx.risk_score > 0.6);
    else if (filter === 'approved') filtered = filtered.filter(tx => tx.status === 'APPROVED' || tx.status === 'SAFE');
    filtered = filtered.filter(tx => (tx.risk_score * 100) >= minRisk);
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(tx => 
        tx.user_id.toLowerCase().includes(q) || 
        (tx.user?.name && tx.user.name.toLowerCase().includes(q)) ||
        tx.merchant_name.toLowerCase().includes(q)
      );
    }
    const userGroups: Record<string, APITransaction[]> = {};
    filtered.forEach(tx => {
      if (!userGroups[tx.user_id]) userGroups[tx.user_id] = [];
      userGroups[tx.user_id].push(tx);
    });
    return Object.keys(userGroups).map(uid => {
      const group = userGroups[uid];
      group.sort((a, b) => (b.risk_score || 0) - (a.risk_score || 0));
      const totalAmount = group.reduce((sum, tx) => sum + (tx.amount || 0), 0);
      return { mainTx: group[0], allTxs: group, userId: uid, totalAmount, eventCount: group.length };
    }).sort((a, b) => (b.mainTx.risk_score || 0) - (a.mainTx.risk_score || 0));
  }, [transactions, filter, searchQuery, minRisk]);

  const handleSelectItem = (item: any) => {
    const alertMatch = alerts.find(a => a.user_id === item.user_id && (a.status === 'FLAGGED' || a.status === 'UNDER_REVIEW'));
    if (alertMatch) setSelectedAlert(alertMatch);
    else {
      setSelectedAlert({
        id: 0, user_id: item.user_id, risk_score: item.risk_score,
        risk_level: item.risk_score > 0.7 ? 'High' : 'Medium',
        reason: "Investigación manual", status: item.status, created_at: item.timestamp,
        user: item.user || { id: item.user_id, name: item.user_id, risk_score: item.risk_score }
      });
    }
  };

  const toggleUserExpansion = (userId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const newExpanded = new Set(expandedUsers);
    if (newExpanded.has(userId)) newExpanded.delete(userId);
    else newExpanded.add(userId);
    setExpandedUsers(newExpanded);
  };

  if (loading) return (
    <div className="flex items-center justify-center h-screen bg-slate-50">
      <div className="flex flex-col items-center gap-4">
        <Loader2 size={48} className="text-indigo-600 animate-spin" />
        <p className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Cifrando Inteligencia...</p>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-6 h-[calc(100vh-120px)] overflow-hidden relative animate-in fade-in duration-700 bg-slate-50/50">
      
      {/* HEADER */}
      <div className="flex items-center justify-between px-6 pt-4 flex-shrink-0">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic leading-none">Centro de Riesgo</h1>
          <p className="text-[11px] font-black text-indigo-600 uppercase tracking-[0.4em] opacity-60 mt-1">Sentinel SOC Forensics</p>
        </div>
        <div className="bg-white px-6 py-3 rounded-2xl border border-slate-100 shadow-xl flex items-center gap-4">
          {isSaving || isResolving ? (
            <div className="flex items-center gap-2"><Loader2 size={16} className="text-indigo-500 animate-spin" /><span className="text-xs font-black text-indigo-500 uppercase tracking-widest">Sincronizando...</span></div>
          ) : (
            <div className="flex items-center gap-3"><div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" /><span className="text-xs font-black text-slate-500 uppercase tracking-widest italic">IA Activa</span></div>
          )}
        </div>
      </div>

      <div className="flex-1 grid grid-cols-12 gap-6 min-h-0 px-6 pb-6">
        
        {/* LISTA IZQUIERDA (COMPACTADA) */}
        <div className="col-span-12 lg:col-span-4 flex flex-col min-h-0">
           <div className="card-institucional !p-0 flex-1 flex flex-col overflow-hidden shadow-2xl border-indigo-100/50 bg-white">
              <div className="p-4 border-b border-slate-100 bg-white z-20 space-y-4 flex-shrink-0">
                <div className="flex items-center justify-between h-[32px]">
                  <h2 className="text-[10px] flex items-center gap-2 font-black tracking-[0.2em] text-slate-800 uppercase italic">
                     <Layers size={14} className="text-indigo-600" />
                     ENTIDADES
                  </h2>
                  <div className="bg-slate-100 p-0.5 rounded-xl flex items-center gap-0.5 h-full">
                    {['all', 'flagged', 'approved'].map((t) => (
                      <button key={t} onClick={() => setFilter(t as any)} className={`px-3 h-full text-[8px] font-black uppercase rounded-lg transition-all ${filter === t ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}>{t === 'all' ? 'Todo' : t === 'flagged' ? 'Filtro' : 'OK'}</button>
                    ))}
                  </div>
                </div>
                <div className="relative group h-[38px]">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" placeholder="Buscar identidad..." value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-full bg-slate-50 border border-slate-100 rounded-xl pl-10 pr-4 text-[11px] font-bold text-slate-700 outline-none"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto container-snap scroll-smooth bg-white">
                <div className="flex flex-col pb-10">
                  {consolidatedData.map((entity: any) => {
                    const { mainTx, userId, totalAmount, eventCount, allTxs } = entity;
                    const isUserActive = selectedAlert?.user_id === userId;
                    const isExpanded = expandedUsers.has(userId);
                    return (
                      <div key={userId} className="flex flex-col border-b border-slate-50 last:border-b-0">
                        <div 
                          className={`flex items-center transition-all duration-300 cursor-pointer group px-4 py-3 gap-3 ${isUserActive ? 'bg-indigo-600 text-white shadow-lg z-10' : 'hover:bg-slate-50 bg-white'}`}
                          onClick={() => handleSelectItem(mainTx)}
                        >
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${isUserActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-400'}`}><CreditCard size={18} /></div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between"><p className={`text-[13px] font-black truncate ${isUserActive ? 'text-white' : 'text-slate-900'}`}>{mainTx.user?.name || userId}</p><span className={`text-[12px] font-black ${isUserActive ? 'text-white' : 'text-slate-900'}`}>${totalAmount.toLocaleString()}</span></div>
                            <div className="flex items-center justify-between mt-0.5">
                               <div className="flex items-center gap-2">
                                 <span className={`text-[9px] font-black uppercase tracking-widest ${isUserActive ? 'text-indigo-100 opacity-80' : 'text-slate-400'}`}>{eventCount} OPS</span>
                                 {allTxs.length > 1 && (
                                   <button onClick={(e) => toggleUserExpansion(userId, e)} className={`p-1 rounded-md transition-all ${isUserActive ? 'bg-white/20 text-white' : 'hover:bg-indigo-50 text-indigo-400'}`}>
                                     {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                                   </button>
                                 )}
                               </div>
                               <div className={`text-[10px] font-black px-2 py-0.5 rounded-lg border ${isUserActive ? 'bg-white/20 border-white/40 text-white' : (mainTx.risk_score > 0.7 ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-600 border-green-100')}`}>{Math.round((mainTx.risk_score || 0) * 100)}%</div>
                            </div>
                          </div>
                        </div>
                        {isExpanded && (
                          <div className="bg-slate-50 p-2 space-y-1 shadow-inner border-b border-slate-100 animate-in slide-in-from-top-1 duration-200">
                             {allTxs.map((subTx: any) => (
                               <div key={subTx.id} className="flex items-center gap-3 px-4 py-2 rounded-lg bg-white border border-slate-100 hover:border-indigo-200 transition-all cursor-crosshair">
                                  <div className="flex-1 min-w-0">
                                     <div className="flex items-center justify-between"><p className="text-[11px] font-black text-slate-700 truncate">{subTx.merchant_name}</p><span className="text-[11px] font-black text-slate-900">${subTx.amount.toLocaleString()}</span></div>
                                     <p className="text-[9px] font-black uppercase text-slate-400">{new Date(subTx.timestamp).toLocaleTimeString()}</p>
                                  </div>
                               </div>
                             ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
           </div>
        </div>

        {/* PANEL DERECHO (RESTO DE HERRAMIENTAS) */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6 overflow-y-auto custom-scrollbar pr-2">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
             
             {/* PANEL DE DECISIÓN */}
             <div className="card-institucional !p-0 overflow-hidden flex flex-col shadow-2xl bg-white border border-slate-100 h-fit relative">
                {selectedAlert ? (
                   <>
                     <div className="p-8 bg-indigo-600 text-white relative">
                        <div className="absolute top-0 right-0 p-8 opacity-10"><Shield size={80} /></div>
                        <div className="flex items-center justify-between relative z-10">
                           <div className="flex items-center gap-6">
                              <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center text-4xl font-black backdrop-blur-xl border border-white/20 shadow-2xl">{selectedAlert.user.name.charAt(0)}</div>
                              <div>
                                 <h3 className="text-2xl font-black uppercase italic tracking-tighter leading-tight">{selectedAlert.user.name}</h3>
                                 <div className="flex items-center gap-3 mt-1">
                                    <p className="text-sm text-indigo-100 opacity-70 font-black tracking-[0.2em]">{selectedAlert.user_id}</p>
                                    <div className="h-4 w-[1px] bg-white/20" />
                                    <div className="flex items-center gap-1.5"><Globe size={12} className="text-indigo-200" /><span className="text-[10px] font-black uppercase tracking-widest text-indigo-100/80 italic">USA (VA)</span></div>
                                 </div>
                              </div>
                           </div>
                           <div className="text-right flex flex-col items-end gap-1">
                              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-200 opacity-60">Forense IP</span>
                              <span className="text-xs font-mono font-black text-white/90 bg-white/10 px-3 py-1 rounded-lg border border-white/10">192.168.1.104</span>
                           </div>
                        </div>
                     </div>
                     <div className="p-8 flex flex-col gap-8 bg-white relative">
                        <div className="flex justify-center bg-slate-50/50 rounded-[4rem] py-10 shadow-inner border border-slate-100">
                           <RiskDonut score={selectedAlert.risk_score} />
                        </div>
                        <div className="space-y-5">
                           <div className="flex items-center gap-2 border-b border-slate-100 pb-2"><Shield size={16} className="text-indigo-600" /><h4 className="text-xs font-black uppercase tracking-widest text-slate-900">Factores de Riesgo y Anomalías</h4></div>
                           <div className="space-y-3">
                              {[
                                { label: 'Graph Contamination Detected', level: 'LIVE', color: 'bg-red-500', bg: 'bg-red-50', text: 'text-red-600' },
                                { label: 'IP/Device Fingerprint Mismatch', level: 'HIGH', color: 'bg-red-400', bg: 'bg-slate-50', text: 'text-slate-600' },
                                { label: 'Unusual Velocity (3 tx/min)', level: 'MEDIUM', color: 'bg-amber-400', bg: 'bg-slate-50', text: 'text-slate-600' },
                                { label: 'High Risk Country (Geo-Fencing)', level: 'HIGH', color: 'bg-red-500', bg: 'bg-red-50', text: 'text-red-600' }
                              ].map((f, i) => (
                                <div key={i} className={`flex items-center justify-between p-4 rounded-2xl border border-slate-100 ${f.bg} shadow-sm transition-all hover:scale-[1.01]`}>
                                   <div className="flex items-center gap-3"><div className={`w-2.5 h-2.5 rounded-full ${f.color} animate-pulse`} /><span className={`text-[13px] font-black ${f.text}`}>{f.label}</span></div>
                                   <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-xl border ${f.level === 'LIVE' ? 'bg-red-600 text-white border-red-700' : 'bg-white text-slate-400 border-slate-200'}`}>{f.level}</span>
                                </div>
                              ))}
                           </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                           <button onClick={() => handleResolveAction('approved')} className="py-5 bg-green-500 text-white rounded-[2rem] text-sm font-black uppercase tracking-widest shadow-xl shadow-green-100 hover:bg-green-600 transition-all flex items-center justify-center gap-3"><CheckCircle2 size={20} />Aprobar</button>
                           <button onClick={() => handleResolveAction('suspended')} className="py-5 bg-red-600 text-white rounded-[2rem] text-sm font-black uppercase tracking-widest shadow-xl shadow-red-100 hover:bg-red-700 transition-all flex items-center justify-center gap-3"><X size={20} />Suspender</button>
                        </div>
                     </div>
                   </>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center p-12 text-center gap-6 min-h-[500px] bg-slate-50/30 m-8 rounded-[4rem] border-2 border-dashed border-slate-200">
                     <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-slate-200 shadow-xl"><UserIcon size={48} /></div>
                     <p className="text-sm font-black text-slate-400 uppercase tracking-widest italic px-12 leading-relaxed">Seleccione una entidad para iniciar el diagnóstico forense</p>
                  </div>
                )}
             </div>

             {/* COLUMNA HERRAMIENTAS */}
             <div className="flex flex-col gap-6">
                <div className="card-institucional !p-7 flex flex-col gap-7 shadow-2xl bg-white border border-slate-100 h-[380px]">
                   <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
                      <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl"><Cpu size={24} className="animate-pulse" /></div>
                      <div><h3 className="text-lg font-black text-slate-900 uppercase italic tracking-tighter">Calibración Neural</h3><p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">IA Engine Control</p></div>
                   </div>
                   <div className="space-y-6 flex-1 flex flex-col justify-center">
                      {[
                         { id: 'node_jump', label: 'Umbral de Nodos en Red' },
                         { id: 'llm_strictness', label: 'Rigurosidad del Motor LLM' },
                         { id: 'anomaly_threshold', label: 'Sensibilidad de Anomalía' }
                      ].map(p => (
                         <div key={p.id} className="space-y-3">
                            <div className="flex justify-between items-center"><span className="text-[11px] font-black text-slate-600 uppercase tracking-widest">{p.label}</span><span className="text-xs font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-xl border border-indigo-100 shadow-sm">{localConfig[p.id as keyof typeof localConfig]}%</span></div>
                            <input type="range" value={localConfig[p.id as keyof typeof localConfig]} onChange={(e) => handleSliderChange(p.id as any, parseInt(e.target.value))} className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
                         </div>
                      ))}
                   </div>
                </div>

                <div className="card-institucional !bg-[#0f172a] text-white !border-slate-800 !p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden h-[240px]">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[100px] -mr-32 -mt-32" />
                   <div className="flex items-center gap-3 mb-4 relative z-10"><Network size={24} className="text-indigo-400" /><h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 italic">Blast Radius</h3></div>
                   <div className="py-2 text-center relative z-10"><p className="text-5xl font-black text-indigo-400 tracking-tighter leading-none">4.2 <span className="text-xs text-slate-500 uppercase tracking-[0.5em] ml-3">Avg Hops</span></p></div>
                   <div className="w-full bg-white/5 h-2.5 rounded-full overflow-hidden mt-4 relative z-10 border border-white/5"><div className="w-2/3 h-full bg-indigo-500 animate-pulse shadow-[0_0_15px_rgba(99,102,241,0.5)]" /></div>
                </div>

                <div className="card-institucional !p-7 flex flex-col justify-between shadow-2xl bg-white border border-slate-100 min-h-[300px]">
                   <div className="flex items-center gap-3 mb-6"><Fingerprint size={24} className="text-indigo-600" /><h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-900 italic">Biometría Dinámica</h3></div>
                   <div className="flex items-end gap-2 h-24 mb-6 px-4 bg-slate-50 rounded-2xl p-4 shadow-inner border border-slate-100">
                      {[40, 70, 45, 90, 60, 30, 85, 45, 75, 55, 95, 65, 80, 50, 70, 40].map((v, i) => <div key={i} className="flex-1 bg-slate-200 rounded-t-lg hover:bg-indigo-600 transition-all cursor-crosshair" style={{ height: `${v}%` }} />)}
                   </div>
                   <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100"><p className="text-[8px] font-black text-slate-400 uppercase mb-0.5">Human Cadence</p><p className="text-lg font-black text-slate-900 tracking-tighter">92.4%</p></div>
                      <div className="p-3 bg-red-50 rounded-2xl border border-red-100"><p className="text-[8px] font-black text-red-400 uppercase mb-0.5">Bot Pattern</p><p className="text-lg font-black text-red-600 tracking-tighter">7.6%</p></div>
                   </div>
                </div>
             </div>

             {/* SENTINEL AUDIT STREAM */}
             <div className="col-span-1 md:col-span-2 card-institucional !p-7 flex flex-col gap-6 shadow-2xl border-slate-100 bg-white mb-10 h-fit">
                <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                   <div className="flex items-center gap-3"><Terminal size={20} className="text-indigo-600" /><h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-900 italic">Sentinel Audit Stream</h3></div>
                   <div className="flex items-center gap-2 px-3 py-1 bg-green-50 rounded-xl border border-green-100"><div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /><span className="text-[9px] font-black text-green-600 uppercase tracking-widest">Live Sync</span></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-50 p-6 rounded-[2rem] border border-slate-100 shadow-inner">
                   <div className="space-y-3">
                      <p className="flex justify-between text-indigo-600 font-black text-[9px] uppercase border-b border-indigo-100 pb-1.5 tracking-widest"><span>Core Status</span><span>Active</span></p>
                      <div className="space-y-1.5 font-mono text-[10px] text-slate-600 font-bold opacity-80">
                        <p className="flex justify-between"><span>&gt; AI Engine</span><span className="text-green-600">STABLE</span></p>
                        <p className="flex justify-between"><span>&gt; GraphDB</span><span className="text-green-600">SYNC</span></p>
                      </div>
                   </div>
                   <div className="space-y-3 border-l border-slate-200 pl-6">
                      <p className="flex justify-between text-indigo-600 font-black text-[9px] uppercase border-b border-indigo-100 pb-1.5 tracking-widest"><span>Node Health</span><span>Optimal</span></p>
                      <div className="space-y-1.5 font-mono text-[10px] text-slate-600 font-bold opacity-80">
                        <p className="flex justify-between"><span>&gt; Connectivity</span><span className="text-green-600">99.9%</span></p>
                        <p className="flex justify-between"><span>&gt; SAR Logic</span><span className="text-indigo-600">READY</span></p>
                      </div>
                   </div>
                   <div className="space-y-3 border-l border-slate-200 pl-6">
                      <p className="flex justify-between text-indigo-600 font-black text-[9px] uppercase border-b border-indigo-100 pb-1.5 tracking-widest"><span>Latency</span><span>Real-time</span></p>
                      <div className="space-y-1.5 font-mono text-[10px] text-slate-600 font-bold opacity-80">
                        <p className="flex justify-between"><span>&gt; Scan Speed</span><span className="text-indigo-600">12ms</span></p>
                        <p className="flex justify-between"><span>&gt; Alert Flow</span><span className="text-green-600">LIVE</span></p>
                      </div>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
