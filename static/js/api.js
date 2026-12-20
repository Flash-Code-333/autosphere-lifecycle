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

const PUBLIC_GET_CACHE_TTL_MS = 30_000;
const _publicGetCache = new Map();
const _inFlightGets = new Map();

function isCacheablePublicGet(path, method) {
  if (method !== "GET") return false;
  return (
    path.startsWith("/api/catalog/") ||
    path.startsWith("/api/bikes/") ||
    path === "/api/listings" ||
    path.startsWith("/api/listings?") ||
    /^\/api\/listings\/\d+$/.test(path)
  );
}

export async function apiRequest(path, options = {}) {
  const opts = {
    credentials: "same-origin",
    headers: {},
    ...options,
  };
  const method = String(opts.method || "GET").toUpperCase();
  const cacheable = isCacheablePublicGet(path, method);

  if (cacheable) {
    const cached = _publicGetCache.get(path);
    if (cached && Date.now() - cached.ts < PUBLIC_GET_CACHE_TTL_MS) {
      return cached.data;
    }
    const inflight = _inFlightGets.get(path);
    if (inflight) return inflight;
  }

  if (opts.body && !(opts.body instanceof FormData)) {
    opts.headers["Content-Type"] = "application/json";
    if (typeof opts.body !== "string") {
      opts.body = JSON.stringify(opts.body);
    }
  }

  const exec = (async () => {
    const resp = await fetch(path, opts);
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
    if (cacheable) {
      _publicGetCache.set(path, { ts: Date.now(), data });
    }
    return data;
  })();

  if (cacheable) {
    _inFlightGets.set(path, exec);
    exec.finally(() => _inFlightGets.delete(path));
  }
  return exec;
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
  try {
    const pub = await apiRequest("/api/orders/settings/public");
    state.publicSettings = pub;
  } catch {
    // keep defaults
  }
  try {
    const me = await apiRequest("/api/auth/me");
    state.user = me.user;
    state.profiles = me.profiles || {};
    state.verifications = me.verifications || [];
    state.unreadNotifications = me.unread_notifications || 0;
  } catch {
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
