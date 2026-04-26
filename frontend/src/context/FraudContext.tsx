"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// API Types
export interface APIUser {
  id: string;
  name: string;
  email: string;
  risk_score: number;
  connections_count: number;
}

export interface APIAlert {
  id: number;
  user_id: string;
  risk_score: number;
  risk_level: string;
  reason: string;
  status: string;
  created_at: string;
  user: APIUser;
}

export interface APITransaction {
  id: string;
  user_id: string;
  merchant_name: string;
  location: string;
  amount: number;
  currency: string;
  status: string;
  risk_score: number;
  timestamp: string;
  user?: APIUser;
}

export interface APIStats {
  total_alerts: number;
  high_risk_alerts: number;
  under_review: number;
  avg_risk_score: number;
}

export interface AIConfig {
  node_jump: number;
  llm_strictness: number;
  anomaly_threshold: number;
}

interface FraudContextType {
  alerts: APIAlert[];
  transactions: APITransaction[];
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
  aiConfig: AIConfig;
  updateAIConfig: (newConfig: Partial<AIConfig>) => Promise<void>;
  resolveAlert: (alertId: number, status: string) => Promise<void>;
  fetchData: () => Promise<void>;
}

const FraudContext = createContext<FraudContextType | undefined>(undefined);

export function FraudProvider({ children }: { children: ReactNode }) {
  const [alerts, setAlerts] = useState<APIAlert[]>([]);
  const [transactions, setTransactions] = useState<APITransaction[]>([]);
  const [stats, setStats] = useState<APIStats | null>(null);
  const [selectedAlert, setSelectedAlert] = useState<APIAlert | null>(null);
  const [isInvestigating, setIsInvestigating] = useState(false);
  const [loading, setLoading] = useState(true);
  const [wsMessage, setWsMessage] = useState<{title: string, desc: string} | null>(null);
  
  const [aiConfig, setAiConfig] = useState<AIConfig>({
    node_jump: 74,
    llm_strictness: 88,
    anomaly_threshold: 62
  });

  // Fetch data function
  const fetchData = async () => {
    try {
      const [alertsRes, statsRes, txRes, configRes] = await Promise.all([
        fetch('http://localhost:8000/alerts/'),
        fetch('http://localhost:8000/alerts/stats'),
        fetch('http://localhost:8000/transactions/'),
        fetch('http://localhost:8000/config/ai')
      ]);
      
      const alertsData = await alertsRes.json();
      const statsData = await statsRes.json();
      const txData = await txRes.json();
      const configData = await configRes.json();
      
      setAlerts(alertsData);
      setStats(statsData);
      setTransactions(txData);
      setAiConfig(configData);
      
      if (alertsData.length > 0 && !selectedAlert) {
        // Option to pre-select first alert? 
      }
    } catch (error) {
      console.error("Error fetching global fraud data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateAIConfig = async (newConfig: Partial<AIConfig>) => {
    setAiConfig(prev => ({ ...prev, ...newConfig }));
    try {
      const res = await fetch('http://localhost:8000/config/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newConfig)
      });
      if (!res.ok) throw new Error("Failed to update AI config");
    } catch (err) {
      console.error("Error updating AI config:", err);
    }
  };

  const resolveAlert = async (alertId: number, status: string) => {
    try {
      const res = await fetch(`http://localhost:8000/alerts/${alertId}/status?status=${status}`, {
        method: 'PATCH'
      });
      if (!res.ok) throw new Error("Failed to resolve alert");
      
      // Refresh all data to sync counts and lists
      await fetchData();
      
      if (selectedAlert?.id === alertId) {
        setSelectedAlert(null);
        setIsInvestigating(false);
      }
      
    } catch (err) {
      console.error("Error resolving alert:", err);
    }
  };

  return (
    <FraudContext.Provider value={{ 
      alerts, setAlerts, transactions,
      selectedAlert, setSelectedAlert, 
      isInvestigating, setIsInvestigating, 
      loading, setLoading,
      wsMessage, setWsMessage,
      stats, setStats,
      aiConfig, updateAIConfig,
      resolveAlert, fetchData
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
