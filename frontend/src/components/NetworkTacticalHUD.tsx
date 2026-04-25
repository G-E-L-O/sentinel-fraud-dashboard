import React from 'react';
import { ShieldAlert, TrendingUp, Activity, Database, Zap } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function NetworkTacticalHUD() {
  const { t } = useLanguage();

  const stats = [
    { 
      label: "Índice de Riesgo Nacional", 
      value: "68.4%", 
      trend: "+2.1%", 
      icon: ShieldAlert, 
      color: "text-red-400",
      bg: "bg-red-500/10"
    },
    { 
      label: "Capital Monitorizado (PE)", 
      value: "$14.2M", 
      trend: "+$1.2M", 
      icon: TrendingUp, 
      color: "text-[hsl(var(--primary))]",
      bg: "bg-[hsla(var(--primary),0.1)]"
    },
    { 
      label: "Amenazas Activas", 
      value: "142", 
      trend: "+12h", 
      icon: Activity, 
      color: "text-amber-400",
      bg: "bg-amber-500/10"
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {stats.map((stat, i) => (
        <div key={i} className="card-institucional !p-4 group flex flex-col justify-between relative overflow-hidden">
          {/* Subtle Glow Background */}
          <div className={`absolute -right-4 -top-4 w-16 h-16 ${stat.bg} rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity`} />
          
          <div className="flex items-center justify-between mb-2">
            <div className={`p-2 ${stat.bg} ${stat.color} rounded-xl`}>
              <stat.icon size={18} />
            </div>
            <div className="flex flex-col items-end">
               <span className={`text-[10px] font-black ${stat.trend.startsWith('+') ? 'text-red-400' : 'text-green-400'} uppercase tracking-tight`}>
                 {stat.trend}
               </span>
               <div className="h-0.5 w-8 bg-white/5 mt-1 rounded-full overflow-hidden">
                  <div className={`h-full ${stat.color.replace('text', 'bg')} animate-pulse`} style={{ width: '60%' }} />
               </div>
            </div>
          </div>
          
          <div>
            <p className="label-sm mb-1">{stat.label}</p>
            <h3 className="text-kpi text-3xl leading-none">{stat.value}</h3>
          </div>

          {/* Interactive Sparkline simulation */}
          <div className="mt-3 flex items-end gap-1 h-3 opacity-20 group-hover:opacity-100 transition-opacity">
            {[40, 70, 45, 90, 65, 80, 55].map((h, j) => (
              <div key={j} className={`flex-1 rounded-full ${stat.color.replace('text', 'bg')}`} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
