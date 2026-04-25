"use client";

import React, { useEffect, useState, useRef, useCallback } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { Loader2, Zap, Users, ArrowRightLeft, Maximize2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface NetworkExplorerProps {
  userId?: string;
}

export default function NetworkExplorer({ userId }: NetworkExplorerProps) {
  const { t } = useLanguage();
  const [data, setData] = useState({ nodes: [], links: [] });
  const [loading, setLoading] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<any>();

  // Medir el contenedor dinámicamente
  useEffect(() => {
    if (containerRef.current) {
      const resizeObserver = new ResizeObserver((entries) => {
        for (let entry of entries) {
          setDimensions({
            width: entry.contentRect.width,
            height: entry.contentRect.height
          });
        }
      });

      resizeObserver.observe(containerRef.current);
      return () => resizeObserver.disconnect();
    }
  }, []);

  const fetchGraph = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8000/graph/user/${userId}`);
      const result = await response.json();
      
      if (result && result.nodes && result.links) {
        setData(result);
      } else {
        setData({ nodes: [], links: [] });
      }
      
      // Forzar el centrado después de un tiempo para que la animación termine
      setTimeout(() => {
        if (fgRef.current) {
          fgRef.current.zoomToFit(600, 50);
          fgRef.current.centerAt(0, 0, 400);
        }
      }, 1000);
    } catch (error) {
      console.error("Error fetching graph:", error);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchGraph();
  }, [fetchGraph]);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-[500px]">
      {/* Header */}
      <div className="p-4 border-b border-slate-50 flex items-center justify-between bg-white z-10">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-amber-50 rounded-lg">
            <Zap className="text-amber-500" size={14} />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-widest leading-none">{t('network_explorer')}</h3>
            <p className="text-[10px] text-slate-400 font-medium tracking-tight">Neo4j Real-time Graph</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {loading && <Loader2 className="animate-spin text-slate-400" size={14} />}
          <button 
            onClick={() => fgRef.current?.zoomToFit(400)}
            className="p-1.5 hover:bg-slate-50 rounded-lg text-slate-400 transition-colors"
            title="Recenter Camera"
          >
            <Maximize2 size={14} />
          </button>
        </div>
      </div>
      
      {/* Canvas Area */}
      <div 
        ref={containerRef}
        className="flex-1 relative cursor-grab active:cursor-grabbing bg-slate-50/30"
      >
        {!userId ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 gap-2">
            <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
              <Users size={20} className="text-slate-300" />
            </div>
            <p className="text-xs italic font-medium tracking-tight">{t('analyst_manual_desc')}</p>
          </div>
        ) : (
          <ForceGraph2D
            ref={fgRef}
            graphData={data}
            width={dimensions.width}
            height={dimensions.height}
            nodeLabel={(n: any) => `User: ${n.id}\nRisk: ${Math.round(n.risk_score * 100)}%`}
            nodeColor={(n: any) => {
              if (n.id === userId) return '#6366f1'; // Investigated User (Indigo)
              if (n.risk_score > 0.8) return '#ef4444'; // Extreme Risk (Red)
              if (n.risk_score > 0.4) return '#f59e0b'; // Medium Risk (Amber)
              return '#10b981'; // Low Risk (Green)
            }}
            nodeRelSize={6}
            linkColor={() => '#cbd5e1'}
            linkWidth={1}
            linkDirectionalArrowLength={3}
            linkDirectionalArrowRelPos={1}
            linkDirectionalParticles={1}
            linkDirectionalParticleSpeed={0.005}
            nodeCanvasObject={(node: any, ctx, globalScale) => {
              const label = node.id;
              const fontSize = 10/globalScale;
              ctx.font = `${fontSize}px Inter, sans-serif`;
              
              // Draw Circle
              const r = node.id === userId ? 8 : 5;
              ctx.fillStyle = node.id === userId ? '#6366f1' : node.risk_score > 0.8 ? '#ef4444' : node.risk_score > 0.4 ? '#f59e0b' : '#10b981';
              ctx.beginPath();
              ctx.arc(node.x, node.y, r, 0, 2 * Math.PI, false);
              ctx.fill();
              
              // Shadow/Stroke for main node
              if (node.id === userId) {
                ctx.strokeStyle = '#fff';
                ctx.lineWidth = 2/globalScale;
                ctx.stroke();
              }

              // Text Label
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillStyle = '#64748b';
              ctx.fillText(label, node.x, node.y + (r + 5));
            }}
          />
        )}
      </div>

      {/* Footer / Stats */}
      <div className="p-3 bg-white border-t border-slate-100 grid grid-cols-2 gap-4 text-slate-600">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-tighter">
          <Users size={12} className="text-indigo-400" />
          <span>{(data?.nodes?.length || 0)} {t('related_nodes')}</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-tighter">
          <ArrowRightLeft size={12} className="text-indigo-400" />
          <span>{(data?.links?.length || 0)} {t('money_paths')}</span>
        </div>
      </div>
    </div>
  );
}
