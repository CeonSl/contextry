import type { Translations } from "../types/i18n";

export const es: Translations = {
  lang: "es",
  landing: {
    badge: "Impulsado por Gemini AI",
    heroTitle: "Tus documentos,",
    heroTitleAccent: "consultados con inteligencia.",
    heroSubtitle:
      "Contextry es un motor de Retrieval-Augmented Generation. Sube archivos, configura proyectos y obtén respuestas precisas de la IA — todo protegido por roles.",
    loginButton: "Continuar con Google",
    learnMore: "Ver más ↓",
    answerText:
      "Basado en los documentos indexados, el informe del Q1 destaca un ",
    answerText_bold: "aumento del 23% en los ingresos",
    answerText_2: ", impulsado principalmente por la adopción empresarial...",
    questionText:
      "¿Cuáles son las principales conclusiones del informe del Q1?",
    featuresTitle: "Todo lo que necesitas para RAG empresarial",
    featuresSubtitle:
      "Un stack listo para producción que combina búsqueda vectorial, caché semántico y configuración de LLM por proyecto.",
    features: {
      rag: {
        title: "Pipeline RAG",
        desc: "Ingesta documentos con Unstructured.io, genera embeddings con Gemini e indéxalos en Turso para búsqueda vectorial ultrarrápida.",
      },
      gemini: {
        title: "Gemini LLM por proyecto",
        desc: "Cada proyecto tiene su propio modelo, temperatura, top-k y system prompt — aislado, configurable e intercambiable.",
      },
      cache: {
        title: "Caché semántico (2 capas)",
        desc: "Coincidencia exacta primero, luego similitud coseno ≥ 0.95 antes de llamar al LLM. Cero tokens en consultas repetidas o casi idénticas.",
      },
      roles: {
        title: "Acceso por roles",
        desc: "Jerarquía de tres niveles: viewer < editor < admin. Autenticación JWT en cookie con tokens cortos y refresh tokens rotativos.",
      },
      files: {
        title: "Gestión de archivos",
        desc: "Guarda los originales en MinIO, rastrea metadatos (checksum, tamaño, MIME) y hace soft-delete. Máximo 500 MB por subida.",
      },
      projects: {
        title: "Multiproyecto",
        desc: "Organiza bases de conocimiento por proyecto. Configuración, archivos e índices vectoriales independientes por workspace.",
      },
    },
    howTitle: "Cómo funciona",
    howSteps: [
      {
        step: "01",
        title: "Subir",
        desc: "Sube tus PDFs, documentos Word o cualquier archivo — Unstructured.io extrae el texto limpio.",
      },
      {
        step: "02",
        title: "Indexar",
        desc: "Los embeddings de Gemini se generan y almacenan en la base de datos vectorial de Turso.",
      },
      {
        step: "03",
        title: "Preguntar",
        desc: "Tu pregunta llega primero al caché semántico; si no está cacheada, la búsqueda vectorial recupera los mejores fragmentos y Gemini responde.",
      },
    ],
    ctaTitle: "¿Listo para consultar tus documentos?",
    ctaSubtitle: "Inicia sesión con Google y empieza en segundos.",
    ctaButton: "Empezar — es gratis",
    footer: "© 2026 Contextry · Construido con Hono, Bun & Gemini AI",
  },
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
  auth: {
    processingLogin: "Procesando inicio de sesión...",
    loginSuccessful: "¡Inicio de sesión exitoso! Redirigiendo…",
    loginFailed: "Error en el inicio de sesión. Por favor, inténtalo de nuevo.",
  },
};
