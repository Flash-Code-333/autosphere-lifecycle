/**
 * HTTP API client and global client state store.
 */

export const state = {
  user: null,
  profiles: {},
  verifications: [],
  unreadNotifications: 0,
  publicSettings: {
    platform_title: "AutoSphere Moto",
    inspection_fee_bike: 699,
    parts_commission_rate: 0.05,
    inspection_commission_rate: 0.15,
  },
};

const _GET_CACHE = new Map();
const _INFLIGHT_GET = new Map();
const DEFAULT_GET_TTL_MS = 30000;

export function invalidateApiCache(prefix = "") {
  if (!prefix) {
    _GET_CACHE.clear();
    return;
  }
  for (const k of _GET_CACHE.keys()) {
    if (k.startsWith(prefix)) _GET_CACHE.delete(k);
  }
}

export async function apiRequest(path, options = {}) {
  const method = String(options.method || "GET").toUpperCase();
  const useCache = method === "GET" && !options.noCache && path !== "/api/auth/me";

  if (useCache) {
    const cached = _GET_CACHE.get(path);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data;
    }
    if (_INFLIGHT_GET.has(path)) {
      return _INFLIGHT_GET.get(path);
    }
  } else if (method !== "GET") {
    invalidateApiCache();
  }

  const opts = {
    credentials: "same-origin",
    headers: {},
    ...options,
  };
  delete opts.noCache;
  delete opts.cacheTtlMs;

  if (opts.body && !(opts.body instanceof FormData)) {
    opts.headers["Content-Type"] = "application/json";
    if (typeof opts.body !== "string") {
      opts.body = JSON.stringify(opts.body);
    }
  }

  const runFetch = async () => {
    const controller = new AbortController();
    const timeoutMs = Number(options.timeoutMs) || 15000;
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    let resp;
    try {
      resp = await fetch(path, { ...opts, signal: opts.signal || controller.signal });
    } catch (err) {
      if (err?.name === "AbortError") {
        throw new Error("Request timed out. Please check your connection and try again.");
      }
      throw err;
    } finally {
      clearTimeout(timer);
    }
    const contentType = resp.headers.get("content-type") || "";
    let data = null;
    if (contentType.includes("application/json")) {
      data = await resp.json();
    } else if (!resp.ok) {
      data = { detail: await resp.text() };
    }
    if (!resp.ok) {
      const errMsg = formatApiError(data, resp.status);
      const err = new Error(errMsg);
      err.status = resp.status;
      err.data = data;
      throw err;
    }
    if (useCache) {
      const ttl = Number(options.cacheTtlMs) || DEFAULT_GET_TTL_MS;
      _GET_CACHE.set(path, { data, expiresAt: Date.now() + ttl });
    }
    return data;
  };

  if (useCache) {
    const promise = runFetch().finally(() => _INFLIGHT_GET.delete(path));
    _INFLIGHT_GET.set(path, promise);
    return promise;
  }
  return runFetch();
}

function formatApiError(data, status) {
  if (!data) return `Request failed (HTTP ${status})`;
  if (typeof data.detail === "string") return data.detail;
  if (Array.isArray(data.detail)) {
    return data.detail
      .map((item) => {
        const loc = Array.isArray(item.loc) ? item.loc.slice(1).join(".") : "";
        return loc ? `${loc}: ${item.msg}` : item.msg;
      })
      .join(" | ");
  }
  return `Request failed (HTTP ${status})`;
}

export async function uploadFile(file, visibility, scopeType = null, scopeId = null) {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("visibility", visibility);
  if (scopeType) fd.append("access_scope_type", scopeType);
  if (scopeId) fd.append("access_scope_id", String(scopeId));
  return apiRequest("/api/files/upload", { method: "POST", body: fd });
}

export async function refreshSession() {
  const [pubRes, meRes] = await Promise.allSettled([
    apiRequest("/api/orders/settings/public", { cacheTtlMs: 60000 }),
    apiRequest("/api/auth/me", { noCache: true }),
  ]);

  if (pubRes.status === "fulfilled" && pubRes.value) {
    state.publicSettings = pubRes.value;
  }

  if (meRes.status === "fulfilled" && meRes.value) {
    const me = meRes.value;
    state.user = me.user;
    state.profiles = me.profiles || {};
    state.verifications = me.verifications || [];
    state.unreadNotifications = me.unread_notifications || 0;
  } else {
    state.user = null;
    state.profiles = {};
    state.verifications = [];
    state.unreadNotifications = 0;
  }
}

export function hasRole(...roles) {
  if (!state.user || !Array.isArray(state.user.roles)) return false;
  return roles.some((r) => state.user.roles.includes(r));
}
