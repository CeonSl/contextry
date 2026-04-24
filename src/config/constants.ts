// ── App ─────────────────────────────────────────────────────────────────────
export const APP_NAME = "Contextry";
export const APP_DESCRIPTION =
  "RAG Engine for intelligent document management.";
export const DEFAULT_APP_VERSION = "v1.0.0-dev";

// ── Assets ───────────────────────────────────────────────────────────────────
export const ICON_PATH = "/assets/contextryIcon.png";
export const FAVICON_SVG = "/icon.svg";
export const FAVICON_ICO = "/icon.ico";

// ── URLs / Endpoints ─────────────────────────────────────────────────────────
export const DEFAULT_BACKEND_URL = "http://localhost:3000";
export const GOOGLE_OAUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
export const AUTH_CALLBACK_PATH = "/auth/callback";

// ── OAuth scopes ─────────────────────────────────────────────────────────────
export const GOOGLE_OAUTH_SCOPE = "openid email profile";

// ── Routes (app-internal) ────────────────────────────────────────────────────
export const ROUTES = {
  HOME: "/",
  HEALTH: "/health",
  ADMIN: "/admin",
  ADMIN_PROJECTS: "/admin/projects",
  ADMIN_CHAT: "/admin/chat",
} as const;

// ── Stack pills (landing) ─────────────────────────────────────────────────────
import { HonoIcon } from "../components/icons/HonoIcon";
import { BunIcon } from "../components/icons/BunIcon";
import { LlamaIndexIcon } from "../components/icons/LlamaIndexIcon";
import { GeminiIcon } from "../components/icons/GeminiIcon";
import { TursoIcon } from "../components/icons/TursoIcon";
import { MinIOIcon } from "../components/icons/MinIOIcon";
import { UnstructuredIcon } from "../components/icons/UnstructuredIcon";
import { ZodIcon } from "../components/icons/ZodIcon";
import { TypeScriptIcon } from "../components/icons/TypeScriptIcon";

export const STACK_PILLS = [
  { name: "Hono", Icon: HonoIcon },
  { name: "Bun", Icon: BunIcon },
  { name: "LlamaIndex", Icon: LlamaIndexIcon },
  { name: "Gemini", Icon: GeminiIcon },
  { name: "Turso", Icon: TursoIcon },
  { name: "MinIO", Icon: MinIOIcon },
  { name: "Unstructured.io", Icon: UnstructuredIcon },
  { name: "Zod", Icon: ZodIcon },
  { name: "TypeScript", Icon: TypeScriptIcon },
] as const;

// ── Environment variable keys (for documentation / safety) ───────────────────
export const ENV_KEYS = {
  BACKEND_URL: "BACKEND_URL",
  PUBLIC_BACKEND_URL: "PUBLIC_BACKEND_URL",
  PUBLIC_GOOGLE_CLIENT_ID: "PUBLIC_GOOGLE_CLIENT_ID",
  PUBLIC_APP_VERSION: "PUBLIC_APP_VERSION",
} as const;
