/**
 * Reusable accessible UI helpers, HTML escaping, 80k-styled vehicle cards, SVG vehicle schematics, and charts.
 */

const BADGE_LABELS = {
  identity_verified: "Identity verified",
  vehicle_documents_reviewed: "Vehicle documents reviewed",
  ownership_evidence_reviewed: "Ownership evidence reviewed",
  business_verified: "Business verified",
  address_reviewed: "Address reviewed",
  authorized_dealer: "Authorized dealer",
};

const FAV_KEY = "autosphere_favorites_v1";

export function getFavorites() {
  try {
    const raw = localStorage.getItem(FAV_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(Number) : [];
  } catch {
    return [];
  }
}

export function toggleFavorite(listingId) {
  const id = Number(listingId);
  const current = new Set(getFavorites());
  let saved = false;
  if (current.has(id)) {
    current.delete(id);
  } else {
    current.add(id);
    saved = true;
  }
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify([...current]));
  } catch {
    // ignore storage errors
  }
  return saved;
}

export function esc(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function highlightEsc(value, query = "") {
  const text = String(value ?? "");
  const q = String(query || "").trim();
  if (!q) return esc(text);
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return esc(text);
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + q.length);
  const after = text.slice(idx + q.length);
  return `${esc(before)}<mark class="hs-mark">${esc(match)}</mark>${esc(after)}`;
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
  if (s === "confirmed_fit") {
    return renderBadge(s.replaceAll("_", " "), "accent", "✓");
  }
  if (["approved", "completed", "confirmed_simulated", "simulated_paid", "simulated_settled", "buy", "good", "valid", "accepted", "resolved"].includes(s)) {
    return renderBadge(s.replaceAll("_", " "), "success", "✓");
  }
  if (["pending_review", "pending", "due_soon", "negotiate", "fair", "attention", "possible_match", "quoted", "countered", "in_progress", "assigned", "partner_accepted", "scheduled", "submitted", "reopened"].includes(s)) {
    return renderBadge(s.replaceAll("_", " "), "warn", "◐");
  }
  if (["rejected", "avoid", "overdue", "expired", "expiring_soon", "critical", "cancelled", "partner_rejected", "blocked", "revoked", "attention_required", "revision_required"].includes(s)) {
    return renderBadge(s.replaceAll("_", " "), "danger", "!");
  }
  return renderBadge(s.replaceAll("_", " "), "info", "•");
}

export function renderTrustBadges(badges = []) {
  if (!badges || badges.length === 0) {
    return renderBadge("No verified badges yet", "warn", "○");
  }
  return badges
    .map((b) => renderBadge(BADGE_LABELS[b] || b.replaceAll("_", " "), "accent", "✓"))
    .join(" ");
}

export function vehiclePlaceholderSvg(category) {
  if (category === "bike") {
    return `
      <svg width="160" height="86" viewBox="0 0 120 72" fill="none" aria-hidden="true">
        <circle cx="28" cy="50" r="14" stroke="var(--muted)" stroke-width="3.2"/>
        <circle cx="92" cy="50" r="14" stroke="var(--muted)" stroke-width="3.2"/>
        <path d="M28 50L48 28H72L92 50M54 28L46 18H36M72 28L78 18H88" stroke="var(--accent)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
  }
  return `
    <svg width="180" height="86" viewBox="0 0 136 72" fill="none" aria-hidden="true">
      <path d="M18 44L30 24C33 20 38 18 44 18H88C94 18 99 20 103 25L116 40L122 44V52H110H26H16V46L18 44Z" stroke="var(--accent)" stroke-width="2.8" fill="var(--surface-alt)"/>
      <circle cx="38" cy="52" r="10" fill="var(--bg)" stroke="var(--muted)" stroke-width="3.2"/>
      <circle cx="98" cy="52" r="10" fill="var(--bg)" stroke="var(--muted)" stroke-width="3.2"/>
    </svg>`;
}

export function renderVehicleCard(item, options = {}) {
  const { highlightQuery = "", extraClass = "" } = options;
  const v = item.vehicle;
  const thumb = item.gallery && item.gallery.length
    ? `<img src="${esc(item.gallery[0].url)}" alt="${esc(v.year + ' ' + v.make + ' ' + v.model)}" loading="lazy" />`
    : vehiclePlaceholderSvg(v.category);

  const favs = getFavorites();
  const isFav = favs.includes(Number(item.id));
  const badges = item.seller?.verified_badges || [];
  const trustLabel = badges.length
    ? `${badges.length} verified check${badges.length > 1 ? "s" : ""}`
    : (item.seller?.seller_type === "dealer" ? "Dealer listing" : "Private owner");

  const ppiTag = item.approved_inspection
    ? `<span class="badge-360 is-ppi" title="Approved PPI Report">✓ PPI ${esc(item.approved_inspection.recommendation)}</span>`
    : "";
  const demoTag = item.is_demo ? `<span class="badge-360 is-demo">DEMO</span>` : "";

  return `
    <article class="other-card ${esc(extraClass)}" data-listing-id="${item.id}">
      <div class="other-photo">${thumb}</div>
      <div class="other-body essai-carte">
        <div class="essai-tete">
          <div class="essai-titre">
            <h3>
              <a class="card-link" href="/listings/${item.id}" data-link>
                ${highlightEsc(`${v.make} ${v.model}`, highlightQuery)}
              </a>
            </h3>
            <p class="essai-lieu">
              <span>${highlightEsc(v.city || "India", highlightQuery)}${v.variant ? ` · ${highlightEsc(v.variant, highlightQuery)}` : ""}</span>
              ${ppiTag}
              ${demoTag}
            </p>
          </div>
          <div class="card-actions">
            <button
              type="button"
              class="card-act card-signet"
              data-fav-id="${item.id}"
              aria-label="Save to favorites"
              aria-pressed="${isFav ? "true" : "false"}"
              title="${isFav ? "Saved" : "Save vehicle"}"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 3.2l2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6-4.4-4.3 6.1-.9z"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="other-infos">
          <dl>
            <div><dd>${esc(v.year)}</dd><dt>Year</dt></div>
            <div><dd>${formatKm(v.odometer_km)}</dd><dt>Odometer</dt></div>
            <div><dd>${esc(v.fuel_type)} · ${esc(v.transmission)}</dd><dt>Powertrain</dt></div>
            <div><dd>${esc(trustLabel)}</dd><dt>Verification</dt></div>
          </dl>

          <div class="essai-pied">
            <div>
              <p class="other-price">${formatINR(item.asking_price)}</p>
              <span class="small-text muted">${item.negotiable ? "Negotiable" : "Fixed price"} · ${esc(item.seller?.display_name || "Seller")}</span>
            </div>
            <a class="card-contact" href="/listings/${item.id}" data-link>Inspect</a>
          </div>
        </div>
      </div>
    </article>`;
}

export function renderSpotlightCard(item) {
  if (!item) return "";
  return renderVehicleCard(item, { extraClass: "une-card" });
}

export function wireFavoriteButtons(rootEl) {
  if (!rootEl) return;
  rootEl.querySelectorAll("[data-fav-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const saved = toggleFavorite(btn.dataset.favId);
      btn.setAttribute("aria-pressed", saved ? "true" : "false");
      btn.title = saved ? "Saved" : "Save vehicle";
      showToast(saved ? "Added to saved vehicles." : "Removed from saved vehicles.", "info");
    });
  });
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
                fill="${isAct ? "var(--accent)" : "var(--surface)"}"
                stroke="${isAct ? "var(--accent)" : "var(--border-strong)"}" stroke-width="${isAct ? "2" : "1.2"}"/>
          <text x="${z.x + z.w / 2}" y="${z.y + z.h / 2 + 4}" text-anchor="middle" font-size="11" font-weight="500" fill="${isAct ? "#ffffff" : "var(--ink)"}">${z.label}</text>
        </g>`;
    })
    .join("");

  return `
    <div class="diagram-box">
      <div class="flex-between" style="margin-bottom:10px;">
        <strong style="color:var(--heading-ink);">${esc(title)}</strong>
        <button type="button" class="btn btn-ghost btn-sm" data-zone="">Clear zone filter</button>
      </div>
      <svg viewBox="0 0 460 180" width="100%" style="max-height:205px;display:block;background:var(--bg);border-radius:10px;border:1px solid var(--border);" role="img" aria-label="${esc(title)}">
        <rect x="20" y="25" width="420" height="140" rx="22" fill="var(--surface-alt)" stroke="var(--border-strong)" stroke-dasharray="5 4"/>
        <text x="230" y="42" text-anchor="middle" font-size="10.5" letter-spacing="1.2" fill="var(--muted)">${vehicleCategory === "bike" ? "2-WHEELER SYSTEM ZONES (CLICK TO FILTER)" : "4-WHEELER SYSTEM ZONES (CLICK TO FILTER)"}</text>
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
      const y = idx * 32 + 12;
      const width = Math.max(10, Math.round((Number(val) / maxVal) * 210));
      return `
        <text x="4" y="${y + 14}" font-size="11" fill="var(--muted)" font-weight="500">${esc(cat.toUpperCase())}</text>
        <rect x="108" y="${y}" width="${width}" height="18" rx="4" fill="var(--accent)"/>
        <text x="${116 + width}" y="${y + 13}" font-size="11" fill="var(--ink)" font-weight="500">${esc(formatINR(val))}</text>`;
    })
    .join("");
  const height = entries.length * 32 + 18;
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
