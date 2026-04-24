import { DEFAULT_BACKEND_URL, ENV_KEYS } from "../config/constants";

const BASE_URL =
  import.meta.env[ENV_KEYS.PUBLIC_BACKEND_URL] ?? DEFAULT_BACKEND_URL;

type JsonBody =
  | Record<string, unknown>
  | Array<unknown>
  | string
  | number
  | boolean
  | null;

export type ApiClient = ReturnType<typeof createApi>;

export function createApi(baseUrl = BASE_URL) {
  const buildUrl = (path: string) =>
    path.startsWith("http") ? path : `${baseUrl}${path}`;

  async function request(
    path: string,
    init: RequestInit & { json?: JsonBody } = {},
  ) {
    const url = buildUrl(path);
    const opts: RequestInit = { ...init };

    // JSON helper: pass { json: obj } to set JSON body + header
    if (init.json !== undefined) {
      opts.body =
        typeof init.json === "string"
          ? String(init.json)
          : JSON.stringify(init.json);
      opts.headers = {
        ...(opts.headers as Record<string, string>),
        "Content-Type": "application/json",
      };
    }

    // Important: include credentials so HttpOnly cookies are sent to backend
    opts.credentials = "include";

    const res = await fetch(url, opts);
    return res;
  }

  return {
    request,
    get: (path: string, init?: RequestInit) =>
      request(path, { ...init, method: "GET" }),
    post: (path: string, body?: JsonBody, init?: RequestInit) =>
      request(path, { ...init, method: "POST", json: body }),
    put: (path: string, body?: JsonBody, init?: RequestInit) =>
      request(path, { ...init, method: "PUT", json: body }),
    delete: (path: string, init?: RequestInit) =>
      request(path, { ...init, method: "DELETE" }),
    // Convenience: fetch and parse JSON, throwing on non-OK
    fetchJson: async <T = any>(
      path: string,
      init?: RequestInit & { json?: JsonBody },
    ): Promise<T> => {
      const res = await request(path, init);
      const data = await res.json().catch(() => null);
      if (!res.ok) throw data || new Error(`Request failed: ${res.status}`);
      return data as T;
    },
  } as const;
}

// Default singleton client for convenience
export const api = createApi();

// Usage notes (quick):
// - If auth uses HttpOnly cookies, cookies are sent automatically (`credentials: 'include'`).
// - Example: const data = await api.fetchJson<HealthResponse>('/health');
