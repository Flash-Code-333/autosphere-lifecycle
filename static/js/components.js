/**
 * Reusable accessible UI helpers, HTML escaping, SVG vehicle schematics, and charts.
 */

const BADGE_LABELS = {
  identity_verified: "Identity verified",
  vehicle_documents_reviewed: "Vehicle documents reviewed",
  ownership_evidence_reviewed: "Ownership evidence reviewed",
  business_verified: "Business verified",
  address_reviewed: "Address reviewed",
  authorized_dealer: "Authorized dealer",
};

export function esc(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function formatINR(amount) {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) return "—";
  return "₹" + Number(amount).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}

export function formatKm(km) {
  if (km === null || km === undefined) return "—";
  return Number(km).toLocaleString("en-IN") + " km";
}

export function formatDate(isoStr) {
  if (!isoStr) return "—";
  return String(isoStr).slice(0, 10);
}

export function renderBadge(text, variant = "info", icon = "•") {
  return `<span class="badge badge-${esc(variant)}"><span aria-hidden="true">${esc(icon)}</span> ${esc(text)}</span>`;
}

export function renderStatusBadge(status) {
  const s = String(status || "").toLowerCase();
  if (["approved", "completed", "confirmed_fit", "confirmed_simulated", "simulated_paid", "simulated_settled", "buy", "good", "valid", "accepted", "resolved"].includes(s)) {
    return renderBadge(s.replaceAll("_", " "), "success", "✓");
  }
  if (["pending_review", "pending", "due_soon", "negotiate", "fair", "attention", "possible_match", "quoted", "countered", "expiring_soon", "in_progress", "assigned", "partner_accepted", "scheduled", "submitted", "reopened"].includes(s)) {
    return renderBadge(s.replaceAll("_", " "), "warn", "◐");
  }
  if (["rejected", "avoid", "overdue", "expired", "critical", "cancelled", "partner_rejected", "blocked", "revoked", "attention_required", "revision_required"].includes(s)) {
    return renderBadge(s.replaceAll("_", " "), "danger", "!");
  }
  return renderBadge(s.replaceAll("_", " "), "info", "•");
}

export function renderTrustBadges(badges = []) {
  if (!badges || badges.length === 0) {
    return renderBadge("No verified badges yet", "warn", "○");
  }
  return badges
    .map((b) => renderBadge(BADGE_LABELS[b] || b.replaceAll("_", " "), "success", "✓"))
    .join(" ");
}

export function vehiclePlaceholderSvg(category) {
  if (category === "bike") {
    return `
      <svg width="120" height="72" viewBox="0 0 120 72" fill="none" aria-hidden="true">
        <circle cx="28" cy="50" r="14" stroke="#475569" stroke-width="4"/>
        <circle cx="92" cy="50" r="14" stroke="#475569" stroke-width="4"/>
        <path d="M28 50L48 28H72L92 50M54 28L46 18H36M72 28L78 18H88" stroke="#1d4ed8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
  }
  return `
    <svg width="136" height="72" viewBox="0 0 136 72" fill="none" aria-hidden="true">
      <path d="M18 44L30 24C33 20 38 18 44 18H88C94 18 99 20 103 25L116 40L122 44V52H110H26H16V46L18 44Z" stroke="#1d4ed8" stroke-width="3.5" fill="#eff6ff"/>
      <circle cx="38" cy="52" r="10" fill="#fff" stroke="#334155" stroke-width="4"/>
      <circle cx="98" cy="52" r="10" fill="#fff" stroke="#334155" stroke-width="4"/>
    </svg>`;
}

export function renderVehicleCard(item) {
  const v = item.vehicle;
  const thumb = item.gallery && item.gallery.length
    ? `<img src="${esc(item.gallery[0].url)}" alt="${esc(v.year + ' ' + v.make + ' ' + v.model)}" loading="lazy" />`
    : vehiclePlaceholderSvg(v.category);

  const demoTag = item.is_demo ? renderBadge("DEMO DATA", "demo", "◈") : "";
  const ppiTag = item.approved_inspection
    ? renderBadge(`PPI: ${item.approved_inspection.recommendation}`, item.approved_inspection.recommendation === "BUY" ? "success" : "warn", "★")
    : "";

  return `
    <article class="card vehicle-card">
      <div class="vehicle-thumb">${thumb}</div>
      <div class="vehicle-body">
        <div class="flex-between">
          <span class="badge badge-info">${v.category === "bike" ? "🏍 Bike" : "🚗 Car"}</span>
          <div class="flex-row">${demoTag} ${ppiTag}</div>
        </div>
        <h3 class="h3"><a href="/listings/${item.id}" data-link>${esc(v.year)} ${esc(v.make)} ${esc(v.model)} ${esc(v.variant || "")}</a></h3>
        <div class="price-tag">${formatINR(item.asking_price)} ${item.negotiable ? '<span class="small-text muted">(Negotiable)</span>' : ""}</div>
        <p class="small-text muted tabular">${formatKm(v.odometer_km)} • ${esc(v.fuel_type)} • ${esc(v.transmission)} • ${esc(v.city || "")}</p>
        <div class="flex-row">${renderTrustBadges((item.seller && item.seller.verified_badges || []).slice(0, 2))}</div>
        <div class="flex-between" style="margin-top:auto;padding-top:6px;">
          <span class="small-text muted">${esc(item.seller ? item.seller.display_name : "Seller")}</span>
          <a href="/listings/${item.id}" data-link class="btn btn-secondary btn-sm">View Details</a>
        </div>
      </div>
    </article>`;
}

export function renderPartsDiagramSvg(vehicleCategory = "car", activeZone = "") {
  const zones = [
    { id: "engine", label: "Engine", x: 65, y: 55, w: 72, h: 42 },
    { id: "filters_fluids", label: "Filters & Fluids", x: 148, y: 55, w: 86, h: 42 },
    { id: "transmission", label: "Transmission", x: 245, y: 55, w: 85, h: 42 },
    { id: "brakes", label: "Brakes", x: 65, y: 112, w: 78, h: 42 },
    { id: "suspension", label: "Suspension", x: 155, y: 112, w: 86, h: 42 },
    { id: "electrical", label: "Electrical", x: 252, y: 112, w: 78, h: 42 },
    { id: "body", label: "Body & Exterior", x: 342, y: 82, w: 92, h: 46 },
  ];
  const title = vehicleCategory === "bike" ? "Interactive Motorcycle System Explorer" : "Interactive Car System Explorer";
  const rects = zones
    .map((z) => {
      const isAct = activeZone === z.id;
      return `
        <g class="diagram-zone ${isAct ? "active" : ""}" data-zone="${z.id}" tabindex="0" role="button" aria-label="Filter ${z.label} parts">
          <rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="8"
                fill="${isAct ? "#dbeafe" : "#f8fafc"}"
                stroke="${isAct ? "#1d4ed8" : "#94a3b8"}" stroke-width="${isAct ? "2.5" : "1.5"}"/>
          <text x="${z.x + z.w / 2}" y="${z.y + z.h / 2 + 4}" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">${z.label}</text>
        </g>`;
    })
    .join("");

  return `
    <div class="diagram-box">
      <div class="flex-between" style="margin-bottom:8px;">
        <strong>${esc(title)}</strong>
        <button type="button" class="btn btn-ghost btn-sm" data-zone="">Clear zone filter</button>
      </div>
      <svg viewBox="0 0 460 180" width="100%" style="max-height:200px;display:block;background:#ffffff;border-radius:8px;border:1px solid #e2e8f0;" role="img" aria-label="${esc(title)}">
        <rect x="20" y="25" width="420" height="140" rx="22" fill="#f1f5f9" stroke="#cbd5e1" stroke-dasharray="5 4"/>
        <text x="230" y="42" text-anchor="middle" font-size="11" fill="#475569">${vehicleCategory === "bike" ? "2-WHEELER SYSTEM ZONES (CLICK TO FILTER)" : "4-WHEELER SYSTEM ZONES (CLICK TO FILTER)"}</text>
        ${rects}
      </svg>
    </div>`;
}

export function renderExpenseBarChartSvg(expenseByCategory = {}) {
  const entries = Object.entries(expenseByCategory);
  if (!entries.length) {
    return `<p class="small-text muted">No expense records logged yet to chart.</p>`;
  }
  const maxVal = Math.max(...entries.map(([, v]) => Number(v)), 1);
  const bars = entries
    .map(([cat, val], idx) => {
      const y = idx * 30 + 10;
      const width = Math.max(8, Math.round((Number(val) / maxVal) * 220));
      return `
        <text x="4" y="${y + 14}" font-size="11" fill="#334155" font-weight="600">${esc(cat.toUpperCase())}</text>
        <rect x="108" y="${y}" width="${width}" height="18" rx="4" fill="#1d4ed8"/>
        <text x="${114 + width}" y="${y + 13}" font-size="11" fill="#0f172a">${esc(formatINR(val))}</text>`;
    })
    .join("");
  const height = entries.length * 30 + 16;
  return `<svg viewBox="0 0 420 ${height}" width="100%" role="img" aria-label="Ownership expense breakdown chart">${bars}</svg>`;
}

export function showToast(message, type = "info") {
  const region = document.getElementById("toast-region");
  if (!region) return;
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = message;
  region.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 4200);
}

export function openModal(title, bodyHtml, onReady = null) {
  const root = document.getElementById("modal-root");
  const titleEl = document.getElementById("modal-title");
  const bodyEl = document.getElementById("modal-body");
  if (!root || !titleEl || !bodyEl) return;
  titleEl.textContent = title;
  bodyEl.innerHTML = bodyHtml;
  root.classList.remove("hidden");
  if (onReady) onReady(bodyEl);
}

export function closeModal() {
  const root = document.getElementById("modal-root");
  if (root) root.classList.add("hidden");
}

export function renderEmptyState(title, message, ctaHtml = "") {
  return `
    <div class="state-box">
      <h3 class="h3">${esc(title)}</h3>
      <p class="muted">${esc(message)}</p>
      ${ctaHtml}
    </div>`;
}

export function renderPermissionDenied(requiredRoles) {
  return `
    <div class="alert alert-danger">
      <h2 class="h3">Permission Denied</h2>
      <p>Your account does not currently have access to this workspace (requires: <strong>${esc(requiredRoles)}</strong>).</p>
      <a href="/account" data-link class="btn btn-secondary btn-sm">Go to Account</a>
    </div>`;
}
