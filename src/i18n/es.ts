import type { Translations } from "../types/i18n";

export const es: Translations = {
  lang: "es",
  meta: {
    title: "Contextry — Motor RAG",
    description:
      "Estado en tiempo real de los servicios del motor RAG de Contextry.",
  },
  nav: {
    backToHome: "← Volver al inicio",
    health: "Estado del Sistema",
  },
  health: {
    eyebrow: "Contextry · Estado del Sistema",
    title: "Salud del Motor",
    subtitle:
      "Estado en tiempo real de los servicios internos. Se actualiza cada 30 segundos.",
    engineName: "Motor Contextry",
    cardDescription: "Estado del sistema en tiempo real",
    servicesLabel: "Servicios",
    statusOperational: "Operacional",
    statusDegraded: "Degradado",
    lastSync: "Última sincronización",
    refresh: "↻ Actualizar",
    syncing: "Actualizando…",
    evaluating: "—",
    serviceNames: {
      database: "Base de Datos",
      storage: "Almacenamiento",
      ai_model: "Modelo IA",
    },
  },
};
