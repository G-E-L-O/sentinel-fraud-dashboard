"use client";

import React, { useEffect, useRef, useState } from 'react';
import ForceGraph2D from 'react-force-graph-2d';

export default function GraphView({ userId }: { userId?: string }) {
  const [data, setData] = useState({ nodes: [], links: [] });

  useEffect(() => {
    // Simulación de carga de datos de grafo
    const mockData = {
      nodes: [
        { id: '1', name: 'User 1', val: 10, color: '#ef4444' }, // Red (High Risk)
        { id: '2', name: 'User 2', val: 5, color: '#10b981' },  // Green
        { id: '3', name: 'User 3', val: 5, color: '#10b981' },
        { id: '4', name: 'User 4', val: 7, color: '#f59e0b' },  // Yellow
      ],
      links: [
        { source: '1', target: '2' },
        { source: '1', target: '3' },
        { source: '4', target: '1' },
      ]
    };
    setData(mockData);
  }, [userId]);

  return (
    <div className="w-full h-full bg-slate-50 rounded-xl border border-dashed border-slate-300 flex flex-col items-center justify-center min-h-[400px]">
      <div className="p-4 text-center">
        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Graph Investigation View</p>
        <p className="text-xs text-slate-400">Waiting for display location instructions...</p>
      </div>
      <div className="flex-1 w-full">
        <ForceGraph2D
          graphData={data}
          nodeLabel="name"
          nodeColor={n => n.color}
          linkColor={() => '#cbd5e1'}
          linkDirectionalParticles={2}
          linkDirectionalParticleSpeed={0.01}
        />
      </div>
    </div>
  );
}
