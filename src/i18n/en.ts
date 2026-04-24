import type { Translations } from "../types/i18n";

export const en: Translations = {
  lang: "en",
  landing: {
    badge: "Powered by Gemini AI",
    heroTitle: "Your documents,",
    heroTitleAccent: "intelligently queried.",
    heroSubtitle:
      "Contextry is a Retrieval-Augmented Generation engine. Upload files, configure projects and get precise AI answers — all secured by roles.",
    loginButton: "Continue with Google",
    learnMore: "Learn more ↓",
    answerText: "Based on the indexed documents, the Q1 report highlights a ",
    answerText_bold: "23% revenue increase",
    answerText_2: ", primarily driven by enterprise adoption...",
    questionText: "What are the main conclusions from the Q1 report?",
    featuresTitle: "Everything you need for enterprise RAG",
    featuresSubtitle:
      "A production-ready stack combining vector search, semantic caching and per-project LLM configuration.",
    features: {
      rag: {
        title: "RAG Pipeline",
        desc: "Ingest documents via Unstructured.io, generate embeddings with Gemini and index them in Turso for lightning-fast vector search.",
      },
      gemini: {
        title: "Per-project Gemini LLM",
        desc: "Each project has its own model, temperature, top-k and system prompt — isolated, configurable and swappable.",
      },
      cache: {
        title: "Semantic Cache (2 layers)",
        desc: "Exact match first, then cosine similarity ≥ 0.95 before hitting the LLM. Zero token cost for repeated or near-identical queries.",
      },
      roles: {
        title: "Role-based access",
        desc: "Three-tier hierarchy: viewer < editor < admin. JWT cookie auth with short-lived access tokens and rotating refresh tokens.",
      },
      files: {
        title: "File management",
        desc: "Store originals in MinIO, track metadata (checksum, size, MIME) and soft-delete. 500 MB max per upload.",
      },
      projects: {
        title: "Multi-project",
        desc: "Organise knowledge bases by project. Independent settings, files and vector indexes per workspace.",
      },
    },
    howTitle: "How it works",
    howSteps: [
      {
        step: "01",
        title: "Upload",
        desc: "Drop your PDFs, Word docs or any file — Unstructured.io extracts clean text.",
      },
      {
        step: "02",
        title: "Index",
        desc: "Gemini embeddings are generated and stored in Turso's vector database.",
      },
      {
        step: "03",
        title: "Ask",
        desc: "Your question hits the semantic cache first; if not cached, vector search retrieves the best chunks and Gemini answers.",
      },
    ],
    ctaTitle: "Ready to query your documents?",
    ctaSubtitle: "Sign in with Google and start in seconds.",
    ctaButton: "Get started — it's free",
    footer: "© 2026 Contextry · Built with Hono, Bun & Gemini AI",
  },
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
  auth: {
    processingLogin: "Processing login...",
    loginSuccessful: "Login successful! Redirecting…",
    loginFailed: "Login failed. Please try again.",
  },
};
