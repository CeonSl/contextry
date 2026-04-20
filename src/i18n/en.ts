import type { Translations } from "../types/i18n";

export const en: Translations = {
  lang: "en",
  meta: {
    title: "Contextry — RAG Engine",
    description: "Real-time status of the Contextry RAG engine services.",
  },
  nav: {
    backToHome: "← Back to home",
    health: "System Status",
  },
  health: {
    eyebrow: "Contextry · System Status",
    title: "Engine Health",
    subtitle:
      "Real-time status of internal services. Updates every 30 seconds.",
    engineName: "Contextry Engine",
    cardDescription: "Real-time system status",
    servicesLabel: "Services",
    statusOperational: "Operational",
    statusDegraded: "Degraded",
    lastSync: "Last sync",
    refresh: "↻ Refresh",
    syncing: "Syncing…",
    evaluating: "—",
    serviceNames: {
      database: "Database",
      storage: "Storage",
      ai_model: "AI Model",
    },
  },
};
