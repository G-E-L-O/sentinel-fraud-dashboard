import React from 'react';
import { LucideIcon } from 'lucide-react';

interface SettingsSectionProps {
  title: string;
  description: string;
  icon: LucideIcon;
  children: React.ReactNode;
  badge?: string;
  badgeColor?: string;
}

export default function SettingsSection({ 
  title, 
  description, 
  icon: Icon, 
  children, 
  badge,
  badgeColor = "bg-[hsl(var(--primary))]"
}: SettingsSectionProps) {
  return (
    <div className="group relative bg-white rounded-[var(--radius)] border border-[hsl(var(--border))] p-8 shadow-sm hover:shadow-xl hover:border-[hsla(var(--primary),0.2)] transition-all duration-500 overflow-hidden">
      {/* Decorative Glow */}
      <div className={`absolute -right-10 -top-10 w-32 h-32 ${badgeColor} opacity-[0.03] rounded-full blur-3xl group-hover:opacity-[0.07] transition-opacity`} />
      
      <div className="flex flex-col md:flex-row md:items-start gap-8 relative z-10">
        {/* Left Side: Info */}
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-12 h-12 bg-[hsla(var(--primary),0.05)] rounded-2xl flex items-center justify-center text-[hsl(var(--primary))]`}>
              <Icon size={24} />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-black text-slate-900 tracking-tight uppercase italic">{title}</h3>
                {badge && (
                  <span className={`px-2 py-0.5 ${badgeColor} text-[hsl(var(--primary-foreground))] text-[8px] font-black rounded-lg uppercase tracking-widest`}>
                    {badge}
                  </span>
                )}
              </div>
              <p className="text-[11px] font-bold text-slate-400 mt-1 uppercase tracking-wider">{description}</p>
            </div>
          </div>
          
          <div className="h-px w-full bg-slate-50 my-6" />
          
          {/* Right Side: Controls */}
          <div className="space-y-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
