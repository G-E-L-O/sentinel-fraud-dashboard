"use client";

import React, { useState, useEffect } from 'react';
import { 
  ArrowUpRight, ArrowDownRight, MoreHorizontal, 
  AlertTriangle, CheckCircle2, Clock, 
  CreditCard, MapPin, Calendar, Smartphone, FileText, User as UserIcon,
  Search, Bell, ChevronRight, X, Shield, Globe, ArrowRightLeft, Zap, Monitor
} from "lucide-react";
import RiskDonut from '@/components/RiskDonut';
import DecisionPanel from '@/components/DecisionPanel';
import NetworkExplorer from '@/components/NetworkExplorer';

import { useLanguage } from '@/context/LanguageContext';
import { useFraud, APIAlert, APIStats } from '@/context/FraudContext';

// Tipos para la API se importan de @/context/FraudContext

function ShieldAlertIcon() {
  return <div className="p-2 bg-orange-50 rounded-lg text-orange-600"><AlertTriangle size={20} /></div>;
}

function BarChartIcon() {
  return <div className="p-2 bg-purple-50 rounded-lg text-purple-600"><ArrowUpRight size={20} /></div>;
}

const LOCATIONS = [
  { name: 'LIMA, PE', lat: -12.04318, lng: -77.02824, ip: '194.77.161.149' },
  { name: 'BOGOTÁ, CO', lat: 4.7110, lng: -74.0721, ip: '190.158.204.18' },
  { name: 'SANTIAGO, CL', lat: -33.4489, lng: -70.6693, ip: '200.104.14.9' },
  { name: 'MADRID, ES', lat: 40.4168, lng: -3.7038, ip: '80.58.11.250' },
  { name: 'MIAMI, US', lat: 25.7617, lng: -80.1918, ip: '68.64.212.1' },
];


export default function DashboardPage() {
  const { t } = useLanguage();
  const { 
    alerts, setAlerts, 
    selectedAlert, setSelectedAlert, 
    isInvestigating, setIsInvestigating, 
    loading, setLoading,
    wsMessage, setWsMessage,
    stats, setStats
  } = useFraud();

  useEffect(() => {
    // La carga de datos ahora es gestionada globalmente por el FraudProvider (FraudContext.tsx)
    // Este efecto queda reservado para suscripciones específicas de esta página si fuesen necesarias.
  }, []);

  const statsCards = [
    { label: t('stats_flagged'), value: stats?.total_alerts || 0, trend: `+12% ${t('stats_trend_up')}`, icon: <AlertTriangle className="text-red-500" />, trendUp: true },
    { label: t('stats_high_risk'), value: stats?.high_risk_alerts || 0, trend: `+5% ${t('stats_trend_up')}`, icon: <ShieldAlertIcon />, trendUp: true },
    { label: t('stats_under_review'), value: stats?.under_review || 0, trend: `-8% ${t('stats_trend_down')}`, icon: <Clock className="text-blue-500" />, trendUp: false },
    { label: t('stats_avg_risk'), value: `${stats?.avg_risk_score || 0}%`, trend: `+2% ${t('stats_trend_up')}`, icon: <BarChartIcon />, trendUp: true },
  ];

  if (loading) return (
    <div className="flex items-center justify-center h-96">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    </div>
  );

  const handleSelectAlert = (alert: APIAlert) => {
    if (selectedAlert?.id === alert.id && isInvestigating) {
      setIsInvestigating(false);
      // No limpiamos selectedAlert inmediatamente para que los componentes 
      // no desaparezcan de golpe durante la animación de cierre de 500ms
    } else {
      setSelectedAlert(alert);
      setIsInvestigating(true);
    }
  };

  const geo = selectedAlert ? LOCATIONS[(selectedAlert.id || 0) % LOCATIONS.length] : LOCATIONS[0];
  const geoBbox = `${geo.lng - 0.04},${geo.lat - 0.02},${geo.lng + 0.04},${geo.lat + 0.02}`;
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${geoBbox}&layer=mapnik&marker=${geo.lat},${geo.lng}`;

  return (
    <div className="flex flex-col lg:flex-row gap-4 h-[calc(100vh-120px)] overflow-hidden relative">
      
      {/* Sistema de Alertas Flotantes (WebSockets) */}
      {wsMessage && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-[#1e1e20] border border-slate-700/50 text-white p-3.5 rounded-xl shadow-2xl flex items-center gap-4 animate-[slideIn_0.5s_ease-out]">
          <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center flex-shrink-0 animate-pulse">
            <Globe size={16} />
          </div>
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">{wsMessage.title}</h4>
            <p className="text-sm font-medium mt-0.5 max-w-sm">{wsMessage.desc}</p>
          </div>
        </div>
      )}

      {/* COLUMN 1: Incident List (Elastic Layout) */}
      <div 
        className={`transition-[width] duration-500 ease-in-out flex flex-col gap-4 flex-shrink-0 z-20 ${
          isInvestigating ? 'w-full lg:w-[320px] overflow-hidden' : 'w-full lg:w-[calc(100%-320px-1rem)]'
        }`}
      >
        
        {/* Stats Grid - Hidden or Collapsed in investigation mode to save space */}
        <div className={`transition-[max-height,opacity,margin] duration-500 ease-in-out ${isInvestigating ? 'max-h-0 opacity-0 mb-0 overflow-hidden' : 'max-h-[500px] opacity-100 mb-2'}`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4">
            {statsCards.map((stat, idx) => (
              <div key={idx} className="card-institucional !p-5 group flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-[hsla(var(--primary),0.05)] rounded-2xl flex items-center justify-center text-[hsl(var(--primary))] group-hover:scale-110 transition-transform">
                    {stat.icon}
                  </div>
                  <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${stat.trendUp ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {stat.trendUp ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                    {stat.trend.split(' ')[0]}
                  </div>
                </div>
                <div>
                  <p className="label-sm mb-1 italic">{stat.label}</p>
                  <h3 className="text-kpi">{stat.value}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transactions Section */}
        <div className={`card-institucional !p-0 flex-1 flex flex-col overflow-hidden transition-all duration-500 ${isInvestigating ? 'border-primary shadow-indigo-100/20' : ''}`}>
          <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white z-10">
            <div className="flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-[hsl(var(--primary))] animate-pulse" />
               <h2 className="title-h2 text-lg">
                 {t('table_title')}
               </h2>
            </div>
            <div className={`flex bg-slate-100 rounded-lg text-[10px] font-bold uppercase transition-[max-width,opacity,padding] duration-500 overflow-hidden whitespace-nowrap ${isInvestigating ? 'max-w-0 opacity-0 p-0' : 'max-w-[200px] opacity-100 p-1'}`}>
              <button className="px-2 py-1 bg-white shadow-sm rounded-md tracking-tighter">{t('table_all')}</button>
              <button className="px-2 py-1 text-slate-600 tracking-tighter">{t('table_flagged')}</button>
            </div>
          </div>
          
          {/* Scrollable Container (Clips content perfectly) */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden relative w-full container-snap">
            {/* Header Flex (Stretches to fill, but maintains min-width for crop) */}
            <div className="flex items-center bg-slate-50 border-b border-slate-100 sticky top-0 z-10 w-full min-w-[800px]">
              <div className="flex-1 min-w-[280px] px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t('col_transaction')}</div>
              <div className="w-[150px] flex-shrink-0 px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t('col_risk')}</div>
              <div className="w-[150px] flex-shrink-0 px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t('col_amount')}</div>
              <div className="w-[100px] flex-shrink-0 px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t('col_status')}</div>
              <div className={`w-12 flex-shrink-0 sticky right-0 z-20 transition-all duration-500 ${isInvestigating ? 'bg-slate-50 border-l border-slate-100/50 backdrop-blur-sm' : 'bg-transparent border-transparent'}`}></div>
            </div>

            {/* List Body Flex (Stretches to fill) */}
            <div className="flex flex-col w-full min-w-[800px] relative">
              {alerts.map((alert: APIAlert) => (
                <div 
                  key={alert.id} 
                  className={`flex items-stretch transition-colors cursor-pointer group border-b border-slate-50 last:border-b-0 bg-white ${selectedAlert?.id === alert.id ? 'bg-indigo-50' : 'hover:bg-slate-50'}`}
                  onClick={() => handleSelectAlert(alert)}
                >
                  <div className={`w-1 flex-shrink-0 transition-colors ${selectedAlert?.id === alert.id ? 'bg-indigo-500' : 'bg-transparent'}`} />
                  
                  {/* Columna Elástica (Nombre) - Ocupa el espacio sobrante */}
                  <div className="flex items-center gap-3 px-3 py-3 flex-1 min-w-[280px] overflow-hidden whitespace-nowrap">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors flex-shrink-0 ${selectedAlert?.id === alert.id ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                      <CreditCard size={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className={`text-xs font-bold truncate transition-colors ${selectedAlert?.id === alert.id ? 'text-indigo-900' : 'text-slate-900'}`}>{alert.user?.name}</p>
                      <p className="text-[10px] text-slate-400 flex items-center gap-1 uppercase font-medium">
                        {t('online_tx')} • {new Date(alert.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>

                  {/* Columnas Estáticas (Son recortadas por el padre) */}
                  <div className="w-[150px] flex-shrink-0 px-4 py-3 flex items-center">
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${alert.risk_level === 'High' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'}`}>
                      {Math.round((alert.user?.risk_score || 0) * 100)}% {alert.risk_level === 'High' ? t('high_risk') : t('medium_risk')}
                    </span>
                  </div>
                  <div className="w-[150px] flex-shrink-0 px-4 py-3 flex items-center font-bold text-xs text-slate-600">$---</div>
                  <div className="w-[100px] flex-shrink-0 px-4 py-3 flex items-center">
                    <div className={`w-2 h-2 rounded-full ${alert.status === 'FLAGGED' ? 'bg-red-500' : 'bg-amber-500'}`} />
                  </div>

                  {/* Chevron Mágico Inteligente */}
                  <div className={`w-12 flex-shrink-0 sticky right-0 flex items-center justify-center transition-all duration-300 z-20 ${
                    isInvestigating 
                      ? (selectedAlert?.id === alert.id 
                          ? 'bg-indigo-50 shadow-[-8px_0_12px_-4px_rgba(238,242,255,1)]' 
                          : 'bg-white group-hover:bg-slate-50 shadow-[-8px_0_12px_-4px_rgba(255,255,255,1)]')
                      : 'bg-transparent shadow-none'
                  }`}>
                    <ChevronRight size={14} className={`transition-all duration-300 ${
                      isInvestigating 
                        ? (selectedAlert?.id === alert.id ? 'translate-x-1 text-indigo-500' : 'text-slate-300')
                        : 'text-slate-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1'
                    }`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* COLUMN 2: Investigation Center (Elastic Layout) */}
      <div 
        className={`transition-[width,opacity,margin,padding] duration-500 ease-in-out overflow-hidden flex flex-col flex-shrink-0 h-full ${
          isInvestigating && selectedAlert 
            ? 'w-full lg:w-[calc(100%-640px-2rem)] opacity-100 translate-x-0' 
            : 'w-0 opacity-0 invisible'
        }`}
      >
        <div className="min-w-[600px] flex flex-col gap-4 pr-2 custom-scrollbar overflow-y-auto pb-4">
          {selectedAlert && (
            <>
              {/* Header Area */}
              <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setIsInvestigating(false)}
                    className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors"
                  >
                    <X size={20} />
                  </button>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="title-h2">{t('incident_details')}</h2>
                      <span className="px-2 py-0.5 bg-red-50 text-red-600 text-[10px] font-bold rounded uppercase border border-red-100">
                        {t('severity')}: {selectedAlert.risk_level}
                      </span>
                    </div>
                    <p className="body-text mt-1">{t('case_id')}: {selectedAlert.user_id}-{selectedAlert.id}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">{t('col_status')}:</span>
                  <span className="px-2 py-1 bg-amber-50 text-amber-600 text-[10px] font-bold rounded-lg border border-amber-100">
                    {t('pending_review')}
                  </span>
                </div>
              </div>

              <div className="bg-[hsl(var(--surface))] p-4 rounded-[var(--radius)] border border-[hsl(var(--border))] border-l-4 border-l-[hsl(var(--primary))] shadow-sm">
                <RiskDonut 
                  score={selectedAlert.risk_score} 
                  dynamicFactor={selectedAlert.risk_level === 'High' ? "Red de contactos de alto riesgo" : "Comportamiento inusual detectado"}
                />
              </div>

              {/* Payment Section */}
              <div className="card !p-6">
                <div className="flex items-center gap-2 mb-6">
                  <CreditCard className="text-slate-400" size={18} />
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">{t('payment_info')}</h3>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t('created_date')}</p>
                    <p className="text-xs font-bold text-slate-900">{new Date(selectedAlert.created_at).toLocaleString()}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t('tx_type')}</p>
                    <p className="text-xs font-bold text-slate-900">{t('intra_bank')}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t('remittance_info')}</p>
                    <p className="text-xs font-bold text-slate-900">{t('online_tx')}</p>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600">
                      <UserIcon size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{t('from_sender')}</p>
                      <p className="text-sm font-bold text-slate-900">{selectedAlert.user?.name}</p>
                      <p className="text-[10px] font-mono text-slate-400">{t('iban_label')}: US782103...</p>
                    </div>
                  </div>
                  <div className="flex-1 flex justify-center text-slate-200">
                    <ArrowRightLeft size={24} />
                  </div>
                  <div className="flex items-center gap-4 text-right">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{t('to_beneficiary')}</p>
                      <p className="text-sm font-bold text-slate-900">Sindicato de Fraude X</p>
                      <p className="text-[10px] font-mono text-slate-400">{t('iban_label')}: IT027112...</p>
                    </div>
                    <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center text-red-600">
                      <Globe size={20} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Session Section (Map Placeholder) */}
              <div className="card !p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Globe className="text-slate-400" size={18} />
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">{t('session_geo')}</h3>
                </div>
                
                <div className="relative h-48 bg-slate-200 rounded-xl border border-slate-300 overflow-hidden group">
                  {/* iFrame de Mapa Real Interactivo (OpenStreetMap) */}
                  <iframe 
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    scrolling="yes" 
                    marginHeight={0} 
                    marginWidth={0} 
                    src={mapUrl}
                    className="absolute inset-0 w-full h-full z-0 opacity-70 filter contrast-125 saturate-50"
                  ></iframe>
                  
                  {/* Etiqueta IP (Esquina) */}
                  <div className="absolute top-3 right-3 z-10 pointer-events-none">
                    <div className="px-3 py-1 bg-slate-900 border border-slate-700 text-white text-[10px] font-bold rounded-lg shadow-xl whitespace-nowrap">
                      IP: {geo.ip}
                    </div>
                  </div>

                  {/* Coordenadas en Pantalla */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between pointer-events-none z-10">
                    <div className="bg-white/90 p-2 rounded-lg backdrop-blur text-[10px] font-bold shadow-sm border border-slate-100 flex items-center gap-1.5">
                      <MapPin size={12} className="text-red-500" />
                      <span className="text-slate-400">LOC:</span> {geo.name}
                    </div>
                    <div className="bg-white/90 p-2 rounded-lg backdrop-blur text-[10px] font-bold shadow-sm border border-slate-100 flex items-center gap-1.5">
                      <Monitor size={12} className="text-slate-500" />
                      <span className="text-slate-400">{t('os')}:</span> WIN 11 
                    </div>
                  </div>
                </div>
              </div>

              {/* Network Graph Section */}
              <div className="space-y-4 pb-8">
                <div className="flex items-center gap-2">
                  <Zap className="text-indigo-600" size={20} />
                  <h3 className="text-sm font-bold text-slate-900 tracking-tight">{t('network_explorer')}</h3>
                </div>
                <NetworkExplorer userId={selectedAlert.user_id} />
                <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
                  <p className="text-xs text-indigo-700 leading-relaxed">
                    <strong className="block mb-1 underline">{t('graph_context_title')}</strong>
                    {t('graph_context_desc')}
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* COLUMN 3: Unified Constant Right Sidebar */}
      <div className="w-full lg:w-[320px] flex-shrink-0 relative overflow-hidden flex flex-col transition-all duration-500 ease-in-out">
        {/* State A: Decision Panel (Investigation Mode) */}
        <div 
          className={`absolute inset-0 transition-all duration-500 ease-in-out flex flex-col ${
            isInvestigating 
              ? 'opacity-100 translate-x-0 pointer-events-auto z-10' 
              : 'opacity-0 translate-x-12 pointer-events-none z-0'
          }`}
        >
          {selectedAlert && <DecisionPanel alertStatus={selectedAlert?.status} />}
        </div>

        {/* State B: Summary Card (List Mode) */}
        <div 
          className={`absolute inset-0 transition-all duration-500 ease-in-out overflow-y-auto ${
            !isInvestigating 
              ? 'opacity-100 translate-x-0 pointer-events-auto z-10' 
              : 'opacity-0 translate-x-12 pointer-events-none z-0'
          }`}
        >
          <div className="card-institucional !p-6 min-h-full flex flex-col">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 bg-[hsla(var(--primary),0.05)] rounded-xl flex items-center justify-center text-[hsl(var(--primary))]">
                <Shield size={20} />
              </div>
              <div>
                <h2 className="title-h2 text-sm">{t('active_analysis')}</h2>
                <p className="label-sm mt-1">Sincronización Regional Activa</p>
              </div>
            </div>

            {/* Risk Summary Block - Standardized */}
            <div className="bg-[hsl(var(--background))] p-5 rounded-[var(--radius)] border border-[hsl(var(--border))] mb-8 group/risk hover:border-[hsla(var(--primary),0.2)] transition-all">
              <div className="flex justify-between items-center mb-3">
                <span className="label-sm">{t('system_risk')}</span>
                <span className="text-xl font-black text-[hsl(var(--accent-destructive))]">84%</span>
              </div>
              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden mb-3">
                <div className="h-full bg-[hsl(var(--accent-destructive))] group-hover:brightness-110 transition-all" style={{ width: '84%' }} />
              </div>
              <p className="body-text italic">
                 Detección de anomalías por encima del umbral crítico bancario.
              </p>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-[hsla(var(--primary),0.03)] rounded-[var(--radius)] border border-[hsla(var(--primary),0.1)]">
                <h4 className="title-h2 text-[11px] text-[hsl(var(--primary))] mb-1">{t('analyst_manual')}</h4>
                <p className="body-text">
                  {t('analyst_manual_desc')}
                </p>
              </div>
              
              <div className="flex items-center justify-center p-8 text-center bg-slate-50 border border-dashed border-slate-200 rounded-[var(--radius)] opacity-70 flex-1">
                <div>
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-300 mx-auto mb-3 shadow-sm">
                    <Clock size={20} />
                  </div>
                  <p className="label-sm text-center">{t('waiting_investigation')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
