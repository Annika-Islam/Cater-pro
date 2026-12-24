"use client";

import { authClient, API_BASE_URL } from "./auth-client";
import { demoApiFetch, isDemoMode } from "./demo-api";

let cachedToken = null;
let cachedAt = 0;
const TOKEN_TTL_MS = 4 * 60 * 1000;

export function clearCachedToken() {
  cachedToken = null;
  cachedAt = 0;
}

async function getBearerToken() {
  const now = Date.now();
  if (cachedToken && now - cachedAt < TOKEN_TTL_MS) return cachedToken;
  try {
    const res = await authClient.token();
    const token = res?.data?.token || null;
    if (token) {
      cachedToken = token;
      cachedAt = now;
    }
    return token;
  } catch {
    return null;
  }
}

function isPublicDemoRead(path, method) {
  if (method !== "GET") return false;
  const pathname = String(path).split("?")[0].replace(/\/+$/, "");
  return (
    pathname === "/api/categories" ||
    pathname === "/api/packages" ||
    pathname === "/api/packages/featured" ||
    pathname.startsWith("/api/packages/") ||
    pathname === "/api/reviews/public"
  );
}

async function fetchDemoPublicRead(path) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "GET",
    headers: { Accept: "application/json" },
    credentials: "omit",
    cache: "no-store",
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || `Request failed with status ${response.status}`);
    error.status = response.status;
    error.data = data;
    throw error;
  }
  return data;
}

export async function apiFetch(path, options = {}) {
  const method = String(options.method || "GET").toUpperCase();

  if (isDemoMode()) {
    // In Demo Mode, public catalogue reads use the live Express API so search,
    // category/price filtering, sorting and pagination execute server-side.
    // Account-specific state-changing operations remain browser-local.
    if (isPublicDemoRead(path, method)) {
      try {
        return await fetchDemoPublicRead(path);
      } catch {
        // Keep the browsing experience usable during local development/offline work.
        return demoApiFetch(path, options);
      }
    }
    return demoApiFetch(path, options);
  }

  const { auth = false, body, headers = {} } = options;
  const finalHeaders = { ...headers };
  if (body !== undefined && !(body instanceof FormData)) {
    finalHeaders["Content-Type"] = "application/json";
  }
  if (auth) {
    const token = await getBearerToken();
    if (token) finalHeaders["Authorization"] = `Bearer ${token}`;
  }
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: finalHeaders,
    credentials: "include",
    body: body !== undefined ? (body instanceof FormData ? body : JSON.stringify(body)) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const error = new Error(data.message || `Request failed with status ${res.status}`);
    error.status = res.status;
    error.data = data;
    throw error;
  }
  return data;
}
