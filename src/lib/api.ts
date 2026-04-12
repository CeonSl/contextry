import { hc } from "hono/client";
import type { AppRoutes } from "@backend/index";

const BASE_URL = import.meta.env.BACKEND_URL || "http://localhost:3000";
const client = hc<AppRoutes>(BASE_URL);

export const apiCall = async <T>(request: Promise<any>): Promise<T> => {
  console.log("🖥️  [API-HELPER] Iniciando petición...");

  try {
    const response = await request;

    // Verificamos si es una respuesta válida de fetch
    if (!response || typeof response.json !== "function") {
      console.error("❌ Respuesta inválida recibida");
      throw new Error("Invalid response object");
    }

    const data = await response.json();

    if (!response.ok) {
      console.error(`❌ [API ERROR] Status ${response.status}:`, data);
      throw data;
    }

    console.log("✅ [API SUCCESS]:", data);
    return data as T;
  } catch (err) {
    console.error("💥 [API CRITICAL ERROR]:", err);
    throw err;
  }
};

export const api = client;
