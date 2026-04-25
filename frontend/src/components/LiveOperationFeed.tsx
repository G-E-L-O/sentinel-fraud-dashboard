import React from 'react';
import { ChevronRight, CreditCard, Landmark, UserCheck, AlertTriangle } from 'lucide-react';

export default function LiveOperationFeed() {
  const alerts = [
    { id: 1, type: "Wire", from: "LIM", to: "PUN", amount: "$14,200", status: "Critical", icon: AlertTriangle, color: "text-red-400" },
    { id: 2, type: "P2P", from: "CUZ", to: "LIM", amount: "$2,150", status: "Monitor", icon: UserCheck, color: "text-indigo-400" },
    { id: 3, type: "ATM", from: "AQP", to: "AQP", amount: "$800", status: "Blocked", icon: CreditCard, color: "text-amber-400" },
    { id: 4, type: "Swift", from: "LOR", to: "LIM", amount: "$45,000", status: "Investigating", icon: Landmark, color: "text-purple-400" },
    { id: 5, type: "Wire", from: "PIU", to: "LIM", amount: "$1,200", status: "Safe", icon: UserCheck, color: "text-green-400" },
  ];

  return (
    <div className="card-institucional !p-6 flex flex-col h-full relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-indigo-500 to-purple-500" />
      
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="title-h2">Live Operation Pulse</h3>
          <p className="label-sm mt-0.5">Real-time Transaction Stream</p>
        </div>
        <div className="flex h-2 w-2">
           <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-red-400 opacity-75"></span>
           <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
        </div>
      </div>

      <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar flex-1">
        {alerts.map((alert) => (
          <div key={alert.id} className="flex items-center justify-between p-3 bg-slate-50 hover:bg-indigo-50/50 rounded-2xl border border-slate-100 hover:border-indigo-100 transition-all cursor-crosshair group">
            <div className="flex items-center gap-4">
              <div className={`p-2 bg-white/5 ${alert.color} rounded-lg group-hover:scale-110 transition-transform`}>
                <alert.icon size={14} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-black text-slate-900 uppercase tracking-tighter">{alert.from}</span>
                  <ChevronRight size={8} className="text-slate-400" />
                  <span className="text-[9px] font-black text-slate-900 uppercase tracking-tighter">{alert.to}</span>
                </div>
                <p className="label-sm mt-0.5">{alert.type} • {alert.status}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-black text-slate-900 tracking-tighter">{alert.amount}</p>
              <div className="h-0.5 w-8 bg-slate-200 mt-1 ml-auto rounded-full overflow-hidden">
                <div className={`h-full ${alert.color.replace('text', 'bg')} animate-pulse`} style={{ width: '40%' }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="mt-4 w-full py-2.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 text-[8px] font-black uppercase tracking-[0.2em] rounded-xl border border-indigo-500/20 transition-all">
        View Full System Log
      </button>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
}
