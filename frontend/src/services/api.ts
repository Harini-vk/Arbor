import type {
  TreeResponse,
  TreeStats,
  TraversalOrder,
} from "../types/tree";

const BASE_URL =
  import.meta.env.VITE_API_URL ||
  "http://127.0.0.1:8000";

async function request<T>(
  endpoint: string,
  method = "GET",
  body?: object
): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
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