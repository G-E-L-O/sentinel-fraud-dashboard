"use client";

import React from 'react';
import { 
  LayoutDashboard, ShieldAlert, BarChart3, Settings, 
  Bell, Search, User as UserIcon, Globe, TrendingUp
} from "lucide-react";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';

export default function SentinelLayout({ children }: { children: React.ReactNode }) {
  const { language, setLanguage, t } = useLanguage();
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#f9fafb]">
      {/* STRIPE-STYLE PREMIUM DARK HEADER */}
      <header className="h-16 bg-[#0a0a0b] flex items-center justify-between px-6 flex-shrink-0 text-white z-20 shadow-md border-b border-slate-900">
        {/* Left: Logo */}
        <div className="w-48 flex items-center gap-2 font-black text-xl tracking-tighter text-[hsl(var(--primary))]">
          <ShieldAlert size={24} className="text-[hsl(var(--primary))]" />
          <span>SENTINEL</span>
        </div>

        {/* Center: Pill Navigation */}
        <div className="flex-1 flex justify-center">
          <div className="flex items-center bg-[#1e1e20] rounded-full p-1 shadow-inner border border-[#303036]/50">
            <Link 
              href="/"
              className={`px-5 py-1.5 text-xs font-bold rounded-full transition-all flex items-center gap-2 ${
                pathname === '/' 
                ? 'bg-white text-[#0a0a0b] shadow border-b border-slate-300' 
                : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutDashboard size={14} />
              {t('dashboard')}
            </Link>
            <Link 
              href="/risk"
              className={`px-5 py-1.5 text-xs font-bold rounded-full transition-all flex items-center gap-2 ${
                pathname === '/risk' 
                ? 'bg-white text-[#0a0a0b] shadow border-b border-slate-300' 
                : 'text-slate-400 hover:text-white'
              }`}
            >
              <BarChart3 size={14} />
              {t('risk_analysis')}
            </Link>
            <Link 
              href="/analytics"
              className={`px-5 py-1.5 text-xs font-bold rounded-full transition-all flex items-center gap-2 ${
                pathname === '/analytics' 
                ? 'bg-white text-[#0a0a0b] shadow border-b border-slate-300' 
                : 'text-slate-400 hover:text-white'
              }`}
            >
              <TrendingUp size={14} />
              {t('nav_analytics')}
            </Link>
            <Link 
              href="/network"
              className={`px-5 py-1.5 text-xs font-bold rounded-full transition-all flex items-center gap-2 ${
                pathname === '/network' 
                ? 'bg-white text-[#0a0a0b] shadow border-b border-slate-300' 
                : 'text-slate-400 hover:text-white'
              }`}
            >
              <Globe size={14} />
              {t('nav_network')}
            </Link>
            <Link 
              href="/settings"
              className={`px-5 py-1.5 text-xs font-bold rounded-full transition-all flex items-center gap-2 ${
                pathname === '/settings' 
                ? 'bg-white text-[#0a0a0b] shadow border-b border-slate-300' 
                : 'text-slate-400 hover:text-white'
              }`}
            >
              <Settings size={14} />
              {t('nav_settings')}
            </Link>
          </div>
        </div>

        {/* Right: Tools & Profile */}
        <div className="flex items-center gap-3 w-48 justify-end">
          {/* Language Switcher */}
          <div className="flex bg-[#1e1e20] p-1 rounded-full border border-[#303036]/50">
            <button 
              onClick={() => setLanguage('es')}
              className={`px-2 py-1 rounded-full text-[9px] font-bold uppercase transition-all ${language === 'es' ? 'bg-[hsl(var(--primary))] text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              ES
            </button>
            <button 
              onClick={() => setLanguage('en')}
              className={`px-2 py-1 rounded-full text-[9px] font-bold uppercase transition-all ${language === 'en' ? 'bg-[hsl(var(--primary))] text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              EN
            </button>
          </div>

          <button className="w-8 h-8 rounded-full bg-[#1e1e20] border border-[#303036]/50 flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700 transition-colors">
            <Search size={14} />
          </button>
          
          {/* SYSTEM PULSE INDICATORS (MOVED FROM SIDEBAR) */}
          <div className="hidden xl:flex items-center gap-4 px-4 border-l border-slate-800 ml-2">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-[10px] font-black text-slate-300">12</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-amber-500" />
              <span className="text-[10px] font-black text-slate-300">28</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-[10px] font-black text-slate-300">5</span>
            </div>
          </div>

          <div className="ml-2 w-8 h-8 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white shadow-md border-2 border-[#0a0a0b]">
            <UserIcon size={14} />
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Main Dashboard Area - Expanded Full Width */}
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50/50">
          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-4 lg:px-6 lg:py-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
