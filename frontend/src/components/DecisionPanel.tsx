"use client";

import React from 'react';
import { 
  CheckCircle2, AlertOctagon, UserMinus, 
  MessageSquare, History, ShieldInfo
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface DecisionPanelProps {
  alertStatus?: string;
}

export default function DecisionPanel({ alertStatus }: DecisionPanelProps) {
  const { t } = useLanguage();
  
  return (
    <div className="card-institucional h-full flex flex-col !p-0">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
        <div className="flex items-center gap-3">
           <div className="w-2 h-2 rounded-full bg-[hsl(var(--primary))] animate-pulse" />
           <h3 className="text-sm font-black text-slate-900 uppercase tracking-tighter italic">{t('analyst_decision')}</h3>
        </div>
        <History className="text-slate-400" size={16} />
      </div>

      <div className="p-8 flex-1 space-y-8 overflow-y-auto custom-scrollbar">
        {/* Action Buttons */}
        <div className="space-y-4">
          <button className="w-full py-4 px-6 bg-[hsl(var(--accent-success))] hover:brightness-110 text-white rounded-[calc(var(--radius)-1rem)] font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-[hsla(var(--accent-success),0.2)] transition-all group active:scale-95">
            <CheckCircle2 size={18} className="group-hover:scale-110 transition-transform" />
            {t('resolve_approve')}
          </button>
          
          <button className="w-full py-4 px-6 bg-[hsla(var(--accent-destructive),0.05)] text-[hsl(var(--accent-destructive))] hover:bg-[hsla(var(--accent-destructive),0.1)] rounded-[calc(var(--radius)-1rem)] font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 border border-[hsla(var(--accent-destructive),0.15)] transition-all active:scale-95">
            <UserMinus size={18} />
            {t('suspend_account')}
          </button>

          <button className="w-full py-4 px-6 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-[calc(var(--radius)-1rem)] font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-3 border border-slate-200 transition-all active:scale-95">
            <AlertOctagon size={18} />
            {t('escalate_supervisor')}
          </button>
        </div>

        {/* Notes Area */}
        <div className="space-y-4">
          <div className="flex items-center gap-3 border-l-4 border-[hsl(var(--primary))] pl-3">
            <MessageSquare className="text-[hsl(var(--primary))]" size={16} />
            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest italic">{t('ai_notes')}</h4>
          </div>
          <div className="p-5 bg-slate-50 rounded-[var(--radius)] border border-slate-100 shadow-inner">
            <p className="text-[11px] text-slate-500 leading-relaxed font-medium italic">
              {t('ai_desc')}
            </p>
          </div>
          <textarea 
            className="w-full h-36 p-5 bg-white border border-slate-200 rounded-[var(--radius)] text-xs font-medium focus:ring-4 focus:ring-[hsla(var(--primary),0.05)] focus:border-[hsl(var(--primary))] focus:outline-none resize-none transition-all placeholder:text-slate-300 shadow-sm"
            placeholder={t('placeholder_notes')}
          />
        </div>
      </div>
    </div>
  );
}
