export const translations = {
  es: {
    // Sidebar
    dashboard: "Panel de Control",
    risk_analysis: "Análisis de Riesgo",
    settings: "Configuración",
    alert_status: "Estado de Alertas",
    high_risk: "Riesgo Alto",
    medium_risk: "Riesgo Medio",
    under_review: "En Revisión",

    // Header
    search_placeholder: "Buscar transacciones, IDs...",
    admin_user: "Usuario Administrador",
    super_analyst: "Analista Senior",

    // Main Dashboard
    stats_flagged: "Transacciones Marcadas",
    stats_high_risk: "Alertas de Riesgo Alto",
    stats_under_review: "En Revisión",
    stats_avg_risk: "Puntuación de Riesgo Promedio",
    stats_trend_up: "más que ayer",
    stats_trend_down: "menos que ayer",

    // Table
    table_title: "Transacciones Detectadas",
    table_all: "Todas",
    table_flagged: "Marcadas",
    table_review: "En Revisión",
    table_approved: "Aprobadas",
    col_transaction: "Transacción",
    col_risk: "Riesgo",
    col_amount: "Monto",
    col_status: "Estado",
    col_time: "Hora",
    online_tx: "Transacción en Línea",

    // Investigation Room
    incident_details: "Detalles del Incidente",
    severity: "Severidad",
    case_id: "ID de Caso",
    pending_review: "PENDIENTE DE REVISIÓN",
    risk_factors: "Factores de Riesgo y Anomalías",
    risk_score_label: "Puntuación de Riesgo",
    
    // Payment Info
    payment_info: "Información del Pago",
    created_date: "Fecha de Creación",
    tx_type: "Tipo de Transacción",
    remittance_info: "Información de Remesa",
    intra_bank: "TRANSFERENCIA INTRA-BANCARIA",
    from_sender: "Emisor",
    to_beneficiary: "Beneficiario",
    iban_label: "IBAN",

    // Session & Geo
    session_geo: "Detalles de Sesión y Geo",
    location: "Ubicación",
    os: "Sistema Operativo",

    // Graph
    network_explorer: "Explorador de Red Financiera",
    graph_context_title: "Contexto del Grafo:",
    graph_context_desc: "Visualización de relaciones hasta 2 niveles. Los nodos azules representan al sospechoso actual, los nodos rojos representan entidades de fraude identificadas.",
    related_nodes: "Nodos Relacionados",
    money_paths: "Rutas de Dinero",

    // Decision Panel
    analyst_decision: "Decisión del Analista",
    resolve_approve: "Resolver y Aprobar",
    suspend_account: "Suspender Cuenta",
    escalate_supervisor: "Escalar a Supervisor",
    ai_notes: "Notas de Investigación de IA",
    ai_desc: "Basado en el análisis de grafos, este usuario muestra patrones de **Identidad Sintética**. Se detectó coincidencia de IP con el grupo de alto riesgo 'Sindicato-X'.",
    placeholder_notes: "Añade tus notas de investigación aquí...",
    active_analysis: "Análisis Activo",
    system_risk: "Riesgo Global del Sistema",
    analyst_manual: "Manual del Analista",
    analyst_manual_desc: "Selecciona cualquier transacción para abrir la **Sala de Investigación**. Monitorea los flujos y confirma las predicciones antes de actuar.",
    waiting_investigation: "Esperando investigación...",

    // Risk Page
    strategic_analysis: "Análisis Estratégico",
    ai_tuning: "Ajuste del Motor IA",
    sensitivity_title: "Sensibilidad de Red",
    blast_radius_title: "Radio de Impacto",
    biometrics_title: "Entropía Biométrica",
    fiat_leak_title: "Fuga de Capital Fiat-to-Crypto",
    compliance_audit: "Auditoría de Cumplimiento",
    node_jump_threshold: "Umbral de Salto de Nodo",
    llm_strictness: "Rigor de Razonamiento LLM",
    anomaly_detection: "Detección de Anomalías",
    human_cadence: "Cadencia Humana",
    bot_pattern: "Patrón de Bot",
    crypto_fleeing_paths: "Rutas de Escape Cripto",
    automatic_sar: "Reportes SAR Automáticos",
    compliance_health: "Salud del Cumplimiento",
    elite_monitoring: "Monitoreo de Élite",
    label_awaiting_desc: "En espera de archivo",
    
    // Educational Descriptions (Simplified)
    desc_ai_tuning: "Ajusta la sensibilidad de los algoritmos para equilibrar la detección de fraude con la experiencia del cliente.",
    desc_blast_radius: "Calcula qué tan profundo se propagaría una infección financiera si la cuenta sospechosa no se bloquea a tiempo.",
    desc_biometrics: "Analiza patrones de conducta física (tecleo, inclinación) para diferenciar humanos reales de bots automatizados.",
    desc_fiat_leak: "Rastrea flujos de dinero que intentan salir del sistema bancario hacia billeteras de criptomonedas anónimas.",
    desc_compliance: "Monitorea la generación automática de reportes legales ante las autoridades, asegurando el cumplimiento normativo.",
    
    // Extra
    nav_network: "Red Global",
    nav_settings: "Ajustes",
    
    // Technical Labels
    label_projection: "PROYECCIÓN",
    label_projection_desc: "Aplicar estos ajustes aumentará la detección en un {val}% pero podría incrementar la cola de revisión manual en un 3%.",
    label_liquid_damage: "Daño Líquido",
    label_nodes_at_risk: "Nodos en Riesgo",
    label_avg_hops: "saltos promedio",
    label_bank_fiat: "Banco Fiat",
    label_defi_crypto: "DeFi / Cripto",
    label_awaiting_sar: "En espera de Auto-Filing",
    label_success_sar: "Total de SAR Exitosos",
    label_download_log: "Descargar Registro de Auditoría",
    
    // Hybrid View
    view_global: "Global",
    view_individual: "Individual",
    waiting_selection_title: "Enfoque en Sujeto Desactivado",
    waiting_selection_desc: "Por favor, selecciona una transacción en el Dashboard principal para activar el análisis forense profundo de este individuo.",
    back_to_dashboard: "Ir al Dashboard",

    // Analytics & KPIs
    nav_analytics: "Analytics & KPIs",
    analytics_title: "Inteligencia Institucional",
    health_index: "Índice de Salud Sentinel",
    ai_briefing: "Briefing Ejecutivo de IA",
    predictive_forecast: "Proyección Predictiva",
    attack_vectors: "Vectores de Ataque",
    self_healing_velocity: "Velocidad de Auto-Sanación",
    kpi_fraud_prevented: "Fraude Prevenido",
    kpi_false_positive_ratio: "Ratio Falsos Positivos",
    kpi_mttd: "Tiempo Medio de Detección (MTTD)",
    kpi_volume: "Volumen Auditado",
    health_status: "Estado de Salud",
    resilience_desc: "Capacidad del sistema para bloquear amenazas sin intervención humana.",

    // New Analytics Descriptions
    desc_health_index: "Mide la integridad institucional basándose en la tasa de detección y falsos positivos.",
    desc_predictive: "Comparativa entre la detección real y la proyección de riesgo para los próximos 30 días.",
    desc_attack_radar: "Distribución multivariada de los orígenes de las amenazas detectadas.",
    desc_operational_efficiency: "Relación entre el volumen auditado y el tiempo promedio de respuesta del sistema.",

    // Network & Global Route
    network_title: "Red Nacional de Riesgo (Perú)",
    network_desc: "Monitorización en tiempo real de flujos de capital interno y exposición por departamento.",
    threat_map: "Mapa Táctico Nacional",
    regional_exposure: "Exposición por Región",
    active_nodes: "Sedes Activas",
    capital_flight: "Flujo de Capital Interno",
    highest_risk_region: "Departamento de Mayor Riesgo",
    inter_border_flows: "Flujos Inter-Regionales"
  },
  en: {
    // Sidebar
    dashboard: "Dashboard",
    risk_analysis: "Risk Analysis",
    settings: "Settings",
    alert_status: "Alert Status",
    high_risk: "High Risk",
    medium_risk: "Medium Risk",
    under_review: "Under Review",

    // Header
    search_placeholder: "Search transactions, IDs...",
    admin_user: "Admin User",
    super_analyst: "Super Analyst",

    // Main Dashboard
    stats_flagged: "Flagged Transactions",
    stats_high_risk: "High Risk Alerts",
    stats_under_review: "Under Review",
    stats_avg_risk: "Avg Risk Score",
    stats_trend_up: "from yesterday",
    stats_trend_down: "from yesterday",

    // Table
    table_title: "Flagged Transactions",
    table_all: "All",
    table_flagged: "Flagged",
    table_review: "Under Review",
    table_approved: "Approved",
    col_transaction: "Transaction",
    col_risk: "Risk",
    col_amount: "Amount",
    col_status: "Status",
    col_time: "Time",
    online_tx: "Online Transaction",

    // Investigation Room
    incident_details: "Incident Details",
    severity: "Severity",
    case_id: "Case ID",
    pending_review: "PENDING REVIEW",
    risk_factors: "Risk Factors & Anomalies",
    risk_score_label: "Risk Score",
    
    // Payment Info
    payment_info: "Payment Information",
    created_date: "Created Date",
    tx_type: "Transaction Type",
    remittance_info: "Remittance Info",
    intra_bank: "INTRA-BANK TRANSFER",
    from_sender: "From Sender",
    to_beneficiary: "To Beneficiary",
    iban_label: "IBAN",

    // Session & Geo
    session_geo: "Session & Geo Details",
    location: "Location",
    os: "OS",

    // Graph
    network_explorer: "Financial Network Explorer",
    graph_context_title: "Graph Context:",
    graph_context_desc: "Visualizing relationships up to 2 nodes deep. Blue nodes represent your current suspect, red nodes represent identified fraud entities.",
    related_nodes: "Related Nodes",
    money_paths: "Money Paths",

    // Decision Panel
    analyst_decision: "Analyst Decision",
    resolve_approve: "Resolve & Approve",
    suspend_account: "Suspend Account",
    escalate_supervisor: "Escalate to Supervisor",
    ai_notes: "AI Investigation Notes",
    ai_desc: "Based on graph analysis, this user exhibits **Synthetic Identity** patterns. Co-occurrence of IP with high-risk cluster 'Sindicato-X' detected.",
    placeholder_notes: "Add your investigation notes here...",
    active_analysis: "Active Analysis",
    system_risk: "Global System Risk",
    analyst_manual: "Analyst Manual",
    analyst_manual_desc: "Select any transaction from the list to open the **Investigation Room**. Monitor network flows and confirm AI predictions.",
    waiting_investigation: "Waiting for investigation...",

    // Risk Page
    strategic_analysis: "Strategic Analysis",
    ai_tuning: "AI Engine Tuning",
    sensitivity_title: "Network Sensitivity",
    blast_radius_title: "Blast Radius",
    biometrics_title: "Biometric Entropy",
    fiat_leak_title: "Fiat-to-Crypto Leaks",
    compliance_audit: "Compliance Audit",
    node_jump_threshold: "Node Jump Threshold",
    llm_strictness: "LLM Strictness",
    anomaly_detection: "Anomaly Detection",
    human_cadence: "Human Cadence",
    bot_pattern: "Bot Pattern",
    crypto_fleeing_paths: "Crypto Escape Paths",
    automatic_sar: "Automatic SAR Reports",
    compliance_health: "Compliance Health",
    elite_monitoring: "Elite Monitoring",
    label_awaiting_desc: "Awaiting Auto-Filing",

    // Educational Descriptions (Simplified)
    desc_ai_tuning: "Adjusts algorithm sensitivity to balance fraud detection with a smooth customer experience.",
    desc_blast_radius: "Calculates how deep a financial infection would spread if the suspect account is not blocked in time.",
    desc_biometrics: "Analyzes physical behavior patterns (typing, tilt) to differentiate real humans from automated bots.",
    desc_fiat_leak: "Tracks money flows attempting to exit the banking system toward anonymous cryptocurrency wallets.",
    desc_compliance: "Monitors the automatic generation of legal reports to authorities, ensuring regulatory compliance.",
    
    // Extra
    nav_network: "Global Network",
    nav_settings: "Settings",

    // Technical Labels
    label_projection: "PROJECTION",
    label_projection_desc: "Applying these settings will increase detection by {val}% but might raise manual review queue by 3%.",
    label_liquid_damage: "Liquid Damage",
    label_nodes_at_risk: "Nodes at Risk",
    label_avg_hops: "avg hops",
    label_bank_fiat: "Bank Fiat",
    label_defi_crypto: "DeFi / Crypto",
    label_awaiting_sar: "Awaiting Auto-Filing",
    label_success_sar: "Total Success SAR",
    label_download_log: "Download Audit Log",

    // Hybrid View
    view_global: "Global",
    view_individual: "Individual",
    waiting_selection_title: "Individual Focus Inactive",
    waiting_selection_desc: "Please select a transaction in the main Dashboard to activate the deep forensic analysis of this individual.",
    back_to_dashboard: "Back to Dashboard",

    // Analytics & KPIs
    nav_analytics: "Analytics & KPIs",
    analytics_title: "Institutional Intelligence",
    health_index: "Sentinel Health Index",
    ai_briefing: "AI Executive Briefing",
    predictive_forecast: "Predictive Forecast",
    attack_vectors: "Attack Vectors",
    self_healing_velocity: "Self-Healing Velocity",
    kpi_fraud_prevented: "Fraud Prevented",
    kpi_false_positive_ratio: "False Positive Ratio",
    kpi_mttd: "Mean Time to Detect (MTTD)",
    kpi_volume: "Audited Volume",
    health_status: "Health Status",
    resilience_desc: "System capability to block threats without human intervention.",

    // New Analytics Descriptions
    desc_health_index: "Measures institutional integrity based on detection rates and false positive balance.",
    desc_predictive: "Comparison between real-time detection and risk projection for the next 30 days.",
    desc_attack_radar: "Multivariate distribution of the origins of detected threats.",
    desc_operational_efficiency: "Relationship between audited volume and the system's average response time.",

    // Network & Global Route
    network_title: "National Risk Network (Peru)",
    network_desc: "Real-time monitoring of internal capital flows and departmental exposure.",
    threat_map: "National Tactical Map",
    regional_exposure: "Regional Exposure",
    active_nodes: "Active Branches",
    capital_flight: "Internal Capital Flows",
    highest_risk_region: "Highest Risk Department",
    inter_border_flows: "Inter-Regional Flows"
  }
};

export type Language = 'es' | 'en';
export type TranslationKey = keyof typeof translations.en;
