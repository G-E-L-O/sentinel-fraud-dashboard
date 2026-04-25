"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// API Types
export interface APIAlert {
  id: number;
  user_id: string;
  risk_score: number;
  risk_level: string;
  reason: string;
  status: string;
  created_at: string;
  user: {
    id: string;
    name: string;
    email: string;
    risk_score: number;
    connections_count: number;
  };
}

export interface APIStats {
  total_alerts: number;
  high_risk_alerts: number;
  under_review: number;
  avg_risk_score: number;
}

interface FraudContextType {
  alerts: APIAlert[];
  setAlerts: React.Dispatch<React.SetStateAction<APIAlert[]>>;
  selectedAlert: APIAlert | null;
  setSelectedAlert: (alert: APIAlert | null) => void;
  isInvestigating: boolean;
  setIsInvestigating: (val: boolean) => void;
  loading: boolean;
  setLoading: (val: boolean) => void;
  wsMessage: {title: string, desc: string} | null;
  setWsMessage: (msg: {title: string, desc: string} | null) => void;
  stats: APIStats | null;
  setStats: (stats: APIStats | null) => void;
}

const FraudContext = createContext<FraudContextType | undefined>(undefined);

export function FraudProvider({ children }: { children: ReactNode }) {
  const [alerts, setAlerts] = useState<APIAlert[]>([]);
  const [stats, setStats] = useState<APIStats | null>(null);
  const [selectedAlert, setSelectedAlert] = useState<APIAlert | null>(null);
  const [isInvestigating, setIsInvestigating] = useState(false);
  const [loading, setLoading] = useState(true);
  const [wsMessage, setWsMessage] = useState<{title: string, desc: string} | null>(null);

  // Global SIMULATION logic (previously in page.tsx)
  useEffect(() => {
    if (!isInvestigating) return;

    // Simulate Neo4j graph contamination every 15 seconds
    const interval = setInterval(() => {
      setAlerts(currAlerts => {
        const candidates = currAlerts.filter(a => a.risk_score < 0.85);
        if (candidates.length === 0) return currAlerts;
        
        const target = candidates[Math.floor(Math.random() * candidates.length)];
        const newScore = Math.min(0.99, target.risk_score + 0.15);
        
        setWsMessage({
          title: "Graph Propagation 📡", 
          desc: `New network path detected. User ${target.user_id.split('-')[0]}'s risk score updated.`
        });
        setTimeout(() => setWsMessage(null), 6000);
        
        // Update selection if it matches the contaminated user
        setSelectedAlert(prev => (prev?.id === target.id) ? { ...prev, risk_score: newScore } : prev);
        
        return currAlerts.map(a => 
          a.id === target.id ? { ...a, risk_score: newScore } : a
        );
      });
    }, 15000);

    return () => clearInterval(interval);
  }, [isInvestigating]);

  // Initial Data Fetching (Moved from page.tsx)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [alertsRes, statsRes] = await Promise.all([
          fetch('http://localhost:8000/alerts/'),
          fetch('http://localhost:8000/alerts/stats')
        ]);
        
        const alertsData = await alertsRes.json();
        const statsData = await statsRes.json();
        
        setAlerts(alertsData);
        setStats(statsData);
        // Default selection if none exists
        if (alertsData.length > 0 && !selectedAlert) {
          setSelectedAlert(alertsData[0]);
        }
      } catch (error) {
        console.error("Error fetching global fraud data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <FraudContext.Provider value={{ 
      alerts, setAlerts, 
      selectedAlert, setSelectedAlert, 
      isInvestigating, setIsInvestigating, 
      loading, setLoading,
      wsMessage, setWsMessage,
      stats, setStats
    }}>
      {children}
    </FraudContext.Provider>
  );
}

export function useFraud() {
  const context = useContext(FraudContext);
  if (context === undefined) {
    throw new Error('useFraud must be used within a FraudProvider');
  }
  return context;
}
