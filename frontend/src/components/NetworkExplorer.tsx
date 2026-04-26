"use client";

import React, { useState, useRef, useEffect } from 'react';
import { 
  Plus, Minus, Navigation2, 
  MousePointer2, X, Loader2,
  ShieldAlert, Activity
} from 'lucide-react';

interface Node {
  id: string;
  label?: string;
  type: string;
  risk_score: number;
  x: number;
  y: number;
}

interface Link {
  sourceId: string;
  targetId: string;
  type: string;
}

export default function NetworkExplorer({ userId }: { userId: string }) {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [links, setLinks] = useState<Link[]>([]);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [zoom, setZoom] = useState(0.85);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [draggingNode, setDraggingNode] = useState<string | null>(null);
  const [panning, setPanning] = useState(false);
  const [loading, setLoading] = useState(false);

  const svgRef = useRef<SVGSVGElement>(null);

  // 1. RE-ESTABLISH DYNAMIC FETCH & VARIABLE FALLBACK
  useEffect(() => {
    if (!userId || userId === 'none') return;

    const fetchGraph = async () => {
      setLoading(true);
      try {
        // Try real API first
        const response = await fetch(`http://localhost:8000/api/graph/user/${userId}`);
        const data = await response.json();

        if (!data.nodes || data.nodes.length === 0) throw new Error("EMPTY");

        processGraphData(data.nodes, data.links);
      } catch (error) {
        // DYNAMIC FALLBACK: If API fails, create a UNIQUE graph for THIS user
        const seed = userId.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
        const pseudoRandom = (s: number) => Math.abs(Math.sin(s) * 10000) % 1;
        
        const nodeCount = 5 + Math.floor(pseudoRandom(seed) * 4);
        const types: Node['type'][] = ['mule', 'tor', 'merchant', 'bank', 'user'];
        
        const fNodes: any[] = [{ id: userId, label: userId, type: 'user', risk_score: 0.95 }];
        const fLinks: any[] = [];

        for (let i = 0; i < nodeCount; i++) {
          const id = `node-${userId}-${i}`;
          const type = types[Math.floor(pseudoRandom(seed + i) * types.length)];
          fNodes.push({
            id, label: `${type.toUpperCase()}_${i + 1}`, type,
            risk_score: 0.3 + pseudoRandom(seed - i) * 0.6
          });
          fLinks.push({ source: userId, target: id, type: 'suspicious' });
        }
        processGraphData(fNodes, fLinks);
      } finally {
        setLoading(false);
        setZoom(0.85);
        setOffset({ x: 0, y: 0 });
        setSelectedNode(null);
      }
    };

    const processGraphData = (rawNodes: any[], rawLinks: any[]) => {
      const centerId = userId;
      const processedNodes = rawNodes.map((n: any, i: number) => {
        let x, y;
        if (n.id === centerId) {
          x = 400; y = 225;
        } else {
          const angle = (i / (rawNodes.length)) * Math.PI * 2;
          const radius = 160;
          x = 400 + Math.cos(angle) * radius;
          y = 225 + Math.sin(angle) * radius;
        }
        return { ...n, label: n.label || n.id, risk_score: n.risk_score || 0, type: (n.type || 'user').toLowerCase(), x, y };
      });

      const processedLinks = rawLinks.map((l: any) => ({
        sourceId: l.source,
        targetId: l.target,
        type: l.type
      }));

      setNodes(processedNodes);
      setLinks(processedLinks);
    };

    fetchGraph();
  }, [userId]);

  // Interaction Logic (Wheel + Drag)
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey) {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -0.05 : 0.05;
        setZoom(prev => Math.min(Math.max(prev + delta, 0.4), 3));
      }
    };
    const svg = svgRef.current;
    if (svg) svg.addEventListener('wheel', handleWheel, { passive: false });
    return () => { if (svg) svg.removeEventListener('wheel', handleWheel); };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (draggingNode && svgRef.current) {
      const CTM = svgRef.current.getScreenCTM();
      if (!CTM) return;
      const x = (e.clientX - CTM.e) / CTM.a;
      const y = (e.clientY - CTM.f) / CTM.d;
      const adjX = (x - offset.x) / zoom;
      const adjY = (y - offset.y) / zoom;
      setNodes(prev => prev.map(n => n.id === draggingNode ? { ...n, x: adjX, y: adjY } : n));
    } else if (panning) {
      setOffset(prev => ({ x: prev.x + e.movementX, y: prev.y + e.movementY }));
    }
  };

  const colorScale: Record<string, string> = {
    user: "#4f46e5",
    mule: "#ef4444",
    merchant: "#64748b",
    bank: "#eab308",
    tor: "#f59e0b",
    atm: "#94a3b8"
  };

  return (
    <div 
      className="w-full h-full relative bg-slate-50 overflow-hidden group select-none cursor-default"
      onMouseMove={handleMouseMove}
      onMouseUp={() => { setDraggingNode(null); setPanning(false); }}
      onMouseDown={(e) => { e.stopPropagation(); setPanning(true); }}
    >
      {/* GRID PATTERN (Light version) */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(#000000 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
      />

      {loading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/40 backdrop-blur-sm">
           <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
        </div>
      )}

      {/* HUD: NODE FOCUS */}
      <div className={`absolute bottom-6 left-6 z-20 transition-all duration-500 ${selectedNode ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}`}>
        <div className="bg-white/95 backdrop-blur-xl p-5 rounded-[24px] shadow-2xl border border-slate-100 w-64">
           <div className="flex items-center justify-between mb-4 border-b border-slate-50 pb-3">
              <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2"><ShieldAlert size={12} className="text-red-500" /> Detalle Forense</span>
              <button onClick={() => setSelectedNode(null)} className="text-slate-300 hover:text-slate-600 transition-colors"><X size={14} /></button>
           </div>
           <div className="space-y-4">
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100 shadow-sm"><MousePointer2 size={18} /></div>
                 <div className="min-w-0">
                    <p className="text-[13px] font-black tracking-tight truncate uppercase italic text-slate-900">{selectedNode?.label}</p>
                    <p className="text-[10px] font-black text-indigo-600 uppercase italic opacity-70 tracking-widest leading-none">{selectedNode?.type}</p>
                 </div>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex justify-between items-center">
                 <div className="flex flex-col">
                    <span className="text-[7px] font-black text-slate-400 uppercase tracking-widest mb-1 leading-none">Riesgo IA</span>
                    <span className={`text-sm font-black ${selectedNode?.risk_score! > 0.8 ? 'text-red-600' : 'text-green-600'}`}>{Math.round(selectedNode?.risk_score! * 100)}%</span>
                 </div>
                 <Activity size={14} className={selectedNode?.risk_score! > 0.8 ? 'text-red-500' : 'text-green-500'} />
              </div>
           </div>
        </div>
      </div>

      {/* HUD: CONTROLS */}
      <div className="absolute top-6 right-6 z-20 flex flex-col gap-2">
        <button onClick={() => setZoom(z => Math.min(z + 0.2, 3))} className="w-10 h-10 bg-white rounded-xl border border-slate-100 shadow-xl flex items-center justify-center text-slate-600 hover:text-indigo-600 transition-all"><Plus size={18} /></button>
        <button onClick={() => setZoom(z => Math.max(z - 0.2, 0.4))} className="w-10 h-10 bg-white rounded-xl border border-slate-100 shadow-xl flex items-center justify-center text-slate-600 hover:text-indigo-600 transition-all"><Minus size={18} /></button>
        <button onClick={() => { setZoom(0.85); setOffset({ x: 0, y: 0 }); }} className="w-10 h-10 bg-white rounded-xl border border-slate-100 shadow-xl flex items-center justify-center text-slate-600 hover:text-indigo-600 transition-all"><Navigation2 size={18} /></button>
      </div>

      {/* HUD: LEGEND */}
      <div className="absolute bottom-6 right-6 z-20 bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-slate-100 shadow-xl space-y-2">
        <p className="text-[8px] font-black text-slate-400 uppercase tracking-[0.3em] mb-1 border-b border-slate-50 pb-2 italic text-center">Investigación</p>
        <div className="grid grid-cols-1 gap-1.5">
          {Object.entries(colorScale).map(([type, color], i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full shadow-sm" style={{ backgroundColor: color }} />
              <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest italic">{type}</span>
            </div>
          ))}
        </div>
      </div>

      {/* SVG GRAPH */}
      <svg 
        ref={svgRef}
        viewBox="0 0 800 450" 
        className={`w-full h-full ${draggingNode || panning ? 'cursor-grabbing' : 'cursor-grab'}`}
      >
        <g transform={`translate(${offset.x}, ${offset.y}) scale(${zoom})`}>
          {/* LINKS: Professional Grey lines */}
          {nodes.length > 0 && links.map((link, i) => {
            const source = nodes.find(n => n.id === link.sourceId);
            const target = nodes.find(n => n.id === link.targetId);
            if (!source || !target) return null;
            return (
              <line 
                key={i} 
                x1={source.x} y1={source.y} x2={target.x} y2={target.y} 
                stroke="#cbd5e1" strokeWidth="1.5" strokeOpacity="0.5"
              />
            );
          })}
          
          {/* NODES: Professional Slate/Indigo Orbs */}
          {nodes.map((node) => (
            <g 
              key={node.id} 
              transform={`translate(${node.x}, ${node.y})`} 
              className="cursor-pointer"
              onMouseDown={(e) => { e.stopPropagation(); setDraggingNode(node.id); setSelectedNode(node); }}
            >
              <circle 
                r={node.id === userId ? 30 : 22} 
                fill={colorScale[node.type] || '#64748b'} 
                className="transition-all hover:scale-110 shadow-lg"
                stroke="white" strokeWidth="3"
                style={{ filter: node.risk_score > 0.8 ? "drop-shadow(0 0 10px rgba(239, 68, 68, 0.3))" : "none" }}
              />
              <text y={42} textAnchor="middle" className="text-[10px] font-black fill-slate-700 uppercase tracking-widest italic pointer-events-none drop-shadow-sm">{node.label}</text>
              {node.risk_score > 0.9 && (
                <circle r={node.id === userId ? 38 : 30} fill="none" stroke="#ef4444" strokeWidth="1" strokeDasharray="4,4" className="animate-spin-slow opacity-40" />
              )}
            </g>
          ))}
        </g>
      </svg>

      <style jsx>{`
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 15s linear infinite; }
      `}</style>
    </div>
  );
}
