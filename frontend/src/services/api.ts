import type {
  TreeResponse,
  TreeStats,
  TraversalOrder,
} from "../types/tree";

const BASE_URL = (
  import.meta.env.VITE_API_URL ||
  "http://127.0.0.1:8000"
).replace(/\/+$/, "");

const SESSION_KEY = "arbor-session-id";

function getSessionId(): string {
  let sessionId = sessionStorage.getItem(SESSION_KEY);

  if (!sessionId) {
    sessionId = crypto.randomUUID();
    sessionStorage.setItem(SESSION_KEY, sessionId);
  }

  return sessionId;
}

async function request<T>(
  endpoint: string,
  method = "GET",
  body?: object
): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      "X-Session-ID": getSessionId(),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    throw new Error(
      `API request failed: ${response.status}`
    );
  }

  return response.json() as Promise<T>;
}

export const treeAPI = {
  getTree: () =>
    request<TreeResponse>("/tree"),

  insert: (value: number) =>
    request<TreeResponse>("/insert", "POST", { value }),

  search: (value: number) =>
    request<TreeResponse>("/search", "POST", { value }),

  delete: (value: number) =>
    request<TreeResponse>(`/delete/${value}`, "DELETE"),

  traverse: (order: TraversalOrder) =>
    request<TreeResponse>(`/traverse/${order}`),

  getStats: () =>
    request<TreeStats>("/stats"),

  clear: () =>
    request<TreeResponse>("/clear", "DELETE"),
};