"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { 
  ArrowUpRight, ArrowDownRight, 
  AlertTriangle, Clock, 
  CreditCard, X, Shield, Layers,
  ChevronDown, ChevronUp, Zap, Activity, Globe,
  Search, CheckCircle2, ShieldCheck,
  TrendingUp, Terminal, RefreshCw, MapPin, 
  User as UserIcon, Loader2, Calendar, HardDrive, Hash, ExternalLink,
  Plus, Minus, Navigation2, FileText, Brain, Network,
  Smartphone, Monitor, Tablet, Info
} from "lucide-react";
import RiskDonut from '@/components/RiskDonut';
import DecisionPanel from '@/components/DecisionPanel';
import NetworkExplorer from '@/components/NetworkExplorer';
import ForensicLightMap from '@/components/ForensicLightMap';

import { useLanguage } from '@/context/LanguageContext';
import { useFraud, APIAlert, APITransaction } from '@/context/FraudContext';

export default function DashboardPage() {
  const { t } = useLanguage();
  const { 
    alerts, transactions,
    selectedAlert, setSelectedAlert, 
    isInvestigating, setIsInvestigating, 
    loading, stats
  } = useFraud();

  const [filter, setFilter] = useState<'all' | 'flagged' | 'approved'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTxId, setSelectedTxId] = useState<string | null>(null);
  const [expandedUsers, setExpandedUsers] = useState<Set<string>>(new Set());

  const consolidatedData = useMemo(() => {
    let filtered = [...transactions];
    if (filter === 'flagged') filtered = filtered.filter(tx => tx.status === 'FLAGGED' || tx.risk_score > 0.6);
    else if (filter === 'approved') filtered = filtered.filter(tx => tx.status === 'APPROVED' || tx.status === 'SAFE');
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
  }, [transactions, filter, searchQuery]);

  const handleSelectItem = (item: any, isSubTransaction: boolean = false) => {
    if (!isSubTransaction && isInvestigating && selectedAlert?.user_id === item.user_id) { closeInvestigation(); return; }
    setSelectedTxId(item.id);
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
    setIsInvestigating(true);
  };

  const closeInvestigation = () => { setIsInvestigating(false); setSelectedTxId(null); setTimeout(() => setSelectedAlert(null), 300); };
  const toggleUserExpansion = (userId: string, e: React.MouseEvent) => { e.stopPropagation(); const newExpanded = new Set(expandedUsers); if (newExpanded.has(userId)) newExpanded.delete(userId); else newExpanded.add(userId); setExpandedUsers(newExpanded); };

  if (loading) return <div className="flex items-center justify-center h-screen bg-slate-50"><Loader2 size={48} className="text-indigo-600 animate-spin" /></div>;

  return (
    <div className="flex flex-col h-full relative p-4 bg-slate-50/50 overflow-hidden">
      
      {/* 1. TOP KPI HUD */}
      <div className={`grid gap-4 transition-all duration-700 ease-in-out flex-shrink-0 ${isInvestigating ? 'max-h-0 opacity-0 mb-0 pointer-events-none scale-95 overflow-hidden' : 'grid-cols-1 md:grid-cols-4 max-h-40 opacity-100 mb-6 scale-100'}`}>
        {[
          { label: "Marcadas", value: stats?.total_alerts || 0, trend: "+12%", icon: <AlertTriangle size={18} className="text-red-500" /> },
          { label: "Riesgo Alto", value: stats?.high_risk_alerts || 0, trend: "-5%", icon: <Shield size={18} className="text-orange-600" /> },
          { label: "En Revisión", value: stats?.under_review || 0, trend: "Prio 1", icon: <Clock size={18} className="text-blue-500" /> },
          { label: "Riesgo Promedio", value: `${stats?.avg_risk_score || 0}%`, trend: "-2.4%", icon: <Activity size={18} className="text-purple-600" /> },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white shadow-lg rounded-[24px] p-4 flex flex-col justify-between border border-slate-100/50">
            <div className="flex items-start justify-between">
              <div className="bg-slate-50 w-10 h-10 rounded-xl flex items-center justify-center">{stat.icon}</div>
              <div className={`px-2 py-0.5 rounded-lg text-[9px] font-black ${stat.trend.startsWith('+') ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>{stat.trend}</div>
            </div>
            <div className="mt-3">
              <h3 className="text-2xl font-black text-slate-900 leading-none mb-1">{stat.value}</h3>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex-1 flex gap-6 min-h-0 relative">
        
        {/* 2. ENTITY LIST */}
        <div className={`transition-all duration-700 flex flex-col min-h-0 flex-shrink-0 ${isInvestigating ? 'w-[280px]' : 'w-full lg:w-[calc(100%-350px)]'}`}>
           <div className="flex-1 flex flex-col bg-white shadow-2xl rounded-[32px] overflow-hidden border border-slate-100/50">
              <div className="p-5 border-b border-slate-100 bg-white z-20 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2"><h2 className="text-[10px] font-black tracking-[0.2em] text-slate-800 uppercase italic">OPERACIONES RECIENTES</h2><span className="px-2 py-0.5 bg-slate-100 rounded-full text-[8px] font-black text-slate-500">{consolidatedData.length}</span></div>
                  <div className="bg-slate-100 p-0.5 rounded-lg flex items-center gap-0.5">
                    {['all', 'flagged'].map((t) => (
                      <button key={t} onClick={() => setFilter(t as any)} className={`px-2.5 py-1 text-[8px] font-black uppercase rounded-md transition-all ${filter === t ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-400'}`}>{t === 'all' ? 'Todo' : 'Alertas'}</button>
                    ))}
                  </div>
                </div>
                <div className="relative"><Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" /><input type="text" placeholder="ID, Usuario, Tarjeta..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full h-11 bg-slate-50 border border-slate-100 rounded-xl pl-12 text-[11px] font-bold text-slate-700 outline-none" /></div>
              </div>
              <div className="flex-1 overflow-y-auto container-snap bg-white">
                {consolidatedData.map((entity: any) => {
                  const { mainTx, allTxs, userId, totalAmount, eventCount } = entity;
                  const isUserActive = allTxs.some((t: any) => t.id === selectedTxId);
                  const isExpanded = expandedUsers.has(userId);
                  return (
                    <div key={userId} className="flex flex-col border-b border-slate-50 last:border-b-0">
                      <div className={`flex items-center px-5 py-4 gap-4 cursor-pointer transition-all ${isUserActive ? 'bg-indigo-600 text-white' : 'hover:bg-slate-50 bg-white'}`} onClick={() => handleSelectItem(mainTx, false)}>
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${isUserActive ? 'bg-white/20' : 'bg-slate-100 text-slate-400'}`}><CreditCard size={18} /></div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between"><p className={`text-[12px] font-black truncate ${isUserActive ? 'text-white' : 'text-slate-900'}`}>{mainTx.user?.name || userId}</p><span className="text-[11px] font-black">${totalAmount.toLocaleString()}</span></div>
                          <div className="flex items-center justify-between mt-1.5">
                             <div className="flex items-center gap-3">
                                <button onClick={(e) => toggleUserExpansion(userId, e)} className={`flex items-center gap-1.5 px-2 py-0.5 rounded-lg text-[8px] font-black uppercase tracking-widest ${isUserActive ? 'bg-white/20 border-white/20' : 'bg-indigo-50 text-indigo-600 border border-indigo-100'}`}>{eventCount} OPS {isExpanded ? <ChevronUp size={8} /> : <ChevronDown size={8} />}</button>
                                <div className={`flex items-center gap-1 text-[9px] font-bold ${isUserActive ? 'text-white/60' : 'text-slate-400'}`}><Smartphone size={10} /> <span className="uppercase italic">Móvil</span></div>
                             </div>
                             <div className={`text-[9px] font-black px-1.5 py-0.5 rounded-md border ${isUserActive ? 'bg-white/20 border-white/40' : (mainTx.risk_score > 0.7 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600')}`}>{Math.round((mainTx.risk_score || 0) * 100)}%</div>
                          </div>
                        </div>
                      </div>
                      {isExpanded && (
                        <div className="bg-slate-50/50 p-2 space-y-1 shadow-inner animate-in slide-in-from-top-1 duration-200">
                           {allTxs.map((subTx: any) => (
                               <div key={subTx.id} onClick={() => handleSelectItem(subTx, true)} className={`flex items-center gap-3 px-5 py-3 rounded-xl transition-all cursor-pointer ${selectedTxId === subTx.id ? 'bg-indigo-500 text-white shadow-md' : 'hover:bg-white'}`}>
                                 <div className="flex-1 min-w-0"><div className="flex items-center justify-between"><p className="text-[10px] font-black truncate">{subTx.merchant_name}</p><span className="text-[10px] font-black text-xs">${subTx.amount.toLocaleString()}</span></div></div>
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

        {/* 3. INVESTIGATION DOSSIER (NEW MODULAR PERSPECTIVE) */}
        <div className={`transition-all duration-700 flex flex-col min-h-0 flex-1 relative ${isInvestigating ? 'translate-x-0 opacity-100 visible' : 'translate-x-10 opacity-0 invisible w-0 h-0 pointer-events-none'}`}>
           <div className="flex flex-col gap-5 h-full overflow-y-auto pr-2 custom-scrollbar pb-8">
                <div className="flex flex-col gap-5 animate-in fade-in slide-in-from-right-4">
                  
                  {/* Fila 1: Bloques Independientes para Evitar Superposiciones */}
                  <div className="flex gap-5">
                    {/* Bloque Riesgo (Independiente) */}
                    <div className="bg-white shadow-xl rounded-[32px] p-6 border border-slate-100/50 flex flex-col items-center justify-center min-w-[200px]">
                        <div className="w-[90px] mb-3"><RiskDonut score={selectedAlert?.risk_score || 0} /></div>
                        <div className="text-center">
                          <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest italic mb-1">Nivel de Riesgo</p>
                          <p className="text-lg font-black text-slate-900 leading-none uppercase">{selectedAlert?.risk_level || 'ANALYSIS'}</p>
                        </div>
                    </div>

                    {/* Bloque Motivos (Independiente) */}
                    <div className="flex-1 bg-white shadow-xl rounded-[32px] p-6 border border-slate-100/50 flex flex-col justify-center">
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-4 border-b border-slate-50 pb-2 italic">Indicadores Forenses</p>
                        <div className="space-y-3">
                           {[
                             { label: 'Actividad de Cuenta Inactiva', status: 'danger' },
                             { label: 'Anomalía de Huella Digital', status: 'warning' },
                             { label: 'Inconsistencia Histórica', status: 'safe' }
                           ].map((check, i) => (
                             <div key={i} className="flex items-center justify-between group">
                                <div className="flex items-center gap-3">
                                   <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${check.status === 'danger' ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-500'}`}>
                                      {check.status === 'danger' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                   </div>
                                   <span className="text-[12px] font-bold text-slate-600 group-hover:text-slate-900 transition-colors">{check.label}</span>
                                </div>
                                <CheckCircle2 size={14} className={check.status === 'danger' ? 'text-red-500' : 'text-green-500'} />
                             </div>
                           ))}
                        </div>
                    </div>
                  </div>

                  {/* Fila 2: Mini-Mapa Limpio */}
                  <div className="bg-white shadow-lg rounded-[32px] overflow-hidden h-[160px] border border-slate-100/50 relative">
                    <div className="flex-1 min-h-0 h-full bg-slate-50"><ForensicLightMap userId={selectedAlert?.user_id || 'none'} /></div>
                  </div>

                  {/* Fila 3: Grafo Principal (Protagonista) */}
                  <div className="h-[480px] bg-white shadow-2xl rounded-[32px] overflow-hidden relative border border-slate-100/50">
                    <NetworkExplorer userId={selectedAlert?.user_id || 'none'} />
                  </div>

                  {/* Fila 4: Narrativa Forense */}
                  <div className="bg-indigo-50/30 rounded-[32px] p-6 shadow-xl border border-indigo-100/50 flex items-center gap-6">
                     <div className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center text-indigo-600 flex-shrink-0 shadow-sm"><Brain size={22} /></div>
                     <p className="flex-1 text-[13px] text-slate-700 leading-relaxed font-medium italic">Análisis activo: El sistema ha identificado patrones de riesgo relacional. Se recomienda auditoría manual.</p>
                  </div>

                </div>
           </div>
        </div>

        {/* 4. ACTIONS / DECISION */}
        <div className="w-[300px] flex-shrink-0 flex flex-col">
           {isInvestigating ? (
             <DecisionPanel alertStatus={selectedAlert?.status} />
           ) : (
             <div className="bg-white shadow-2xl rounded-[32px] p-10 h-full border border-slate-100/50 flex flex-col items-center justify-center relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-10"><Globe size={200} className="text-indigo-100" /></div>
               <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center mb-8 border border-indigo-100 shadow-inner group-hover:scale-110 transition-transform"><Globe size={40} className="text-indigo-500 animate-pulse" /></div>
                  <h4 className="text-[13px] font-black text-slate-900 uppercase tracking-[0.4em] mb-4 italic">Live Sentinel Feed</h4>
                  <div className="w-full space-y-4">
                     <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100"><ShieldCheck size={20} className="text-green-500" /><div className="text-left"><p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p><p className="text-[12px] font-black text-slate-900 uppercase">System Secured</p></div></div>
                     <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100"><Zap size={20} className="text-indigo-500" /><div className="text-left"><p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Network</p><p className="text-[12px] font-black text-slate-900 uppercase">14ms Latency</p></div></div>
                  </div>
               </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}
