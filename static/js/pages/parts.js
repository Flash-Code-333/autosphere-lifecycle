import { apiRequest, state } from "../api.js";
import {
  authReturnHref,
  closeModal,
  esc,
  formatINR,
  openModal,
  renderBadge,
  renderEmptyState,
  renderPartsDiagramSvg,
  showToast,
  withSubmitLock,
} from "../components.js";

const PARTS_YEARS = Array.from({ length: 2026 - 2005 + 1 }, (_, i) => 2026 - i);

const FALLBACK_BIKE_FITMENTS = [
  { make: "Aprilia", model: "RS 457" },
  { make: "Aprilia", model: "RS 660" },
  { make: "BMW", model: "R nineT" },
  { make: "BMW", model: "S 1000 RR" },
  { make: "Ducati", model: "Monster SP" },
  { make: "Ducati", model: "Panigale V4 S" },
  { make: "Ducati", model: "Scrambler Icon" },
  { make: "Honda", model: "CB350RS" },
  { make: "Honda", model: "CBR650R" },
  { make: "KTM", model: "390 Adventure" },
  { make: "KTM", model: "390 Duke" },
  { make: "KTM", model: "RC 390" },
  { make: "Kawasaki", model: "Ninja 500" },
  { make: "Kawasaki", model: "Ninja ZX-10R" },
  { make: "Kawasaki", model: "Ninja ZX-6R" },
  { make: "Kawasaki", model: "Z900" },
  { make: "Royal Enfield", model: "Classic 350" },
  { make: "Royal Enfield", model: "Himalayan 450" },
  { make: "Suzuki", model: "Gixxer SF 250" },
  { make: "Suzuki", model: "Hayabusa" },
  { make: "Triumph", model: "Scrambler 400 X" },
  { make: "Triumph", model: "Speed 400" },
  { make: "Triumph", model: "Street Triple 765" },
  { make: "Triumph", model: "Trident 660" },
  { make: "Yamaha", model: "MT-03" },
  { make: "Yamaha", model: "MT-15 V2" },
  { make: "Yamaha", model: "YZF-R15M" },
];

const FALLBACK_OEM_CODES = [
  "AS-LED-HEAD-400",
  "BRM-07BB37SA",
  "DID-520VX3-118",
  "EBC-FA630HH",
  "EVT-PRN0145",
  "KN-YA-1515",
  "KTM-93032000033",
  "MTL-7100-10W50",
  "NGK-CR9EIA-9",
  "OHL-STX46-TR",
  "PUIG-20755F",
  "RLN-428-R15",
  "WP-43570891",
  "YUA-YTX9-BS",
];

const COMMON_PART_KEYWORDS = [
  "Brake Pad",
  "Chain",
  "Air Filter",
  "Motul",
  "Spark Plug",
  "Clutch",
  "Fork Oil Seal",
  "Monoshock",
  "Battery",
  "Headlight",
  "Windscreen",
  "Mirror",
];

function setSelectValueWithFallback(selectEl, value, label = value) {
  if (!selectEl) return;
  const v = String(value ?? "");
  if (v && !Array.from(selectEl.options).some((o) => o.value === v)) {
    const opt = document.createElement("option");
    opt.value = v;
    opt.textContent = label || v;
    selectEl.appendChild(opt);
  }
  selectEl.value = v;
}

export async function renderPartsFinder(container) {
  const qs = new URLSearchParams(window.location.search);
  let activeZone = qs.get("system_zone") || "";
  let garageVehicles = [];

  if (state.user) {
    try {
      const gData = await apiRequest("/api/garage/vehicles");
      garageVehicles = gData.vehicles || [];
    } catch {
      garageVehicles = [];
    }
  }

  container.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Motorcycle Compatibility &amp; OEM Fitment</span>
        <h1 class="h1" style="margin-top:10px;">Motorcycle Parts Finder</h1>
        <p class="muted">Auto-filter from My Garage, compare OEM vs Aftermarket vs Used prices, inspect 2-wheeler system zones, or check assistive image cues.</p>
      </div>
      <a id="parts-ra-header-cta" href="/reverse-auction" data-link class="btn btn-primary">Can't find it? Post Reverse Auction Request</a>
    </div>

    <div id="parts-alerts-bar" class="section-block" hidden></div>

    <div class="parts-finder-layout section-block">
      <form id="parts-filter-form" class="card form-grid">
        <div class="field full">
          <label for="p-gv">Auto-Filter by My Garage Motorcycle</label>
          <select id="p-gv" name="garage_vehicle_id">
            <option value="">-- Optional: Select from My Garage --</option>
            ${garageVehicles
              .filter((gv) => gv.vehicle.category === "bike")
              .map(
                (gv) => `<option value="${gv.garage_vehicle.id}" ${String(gv.garage_vehicle.id) === qs.get("garage_vehicle_id") ? "selected" : ""}>
                  ${esc(gv.vehicle.year)} ${esc(gv.vehicle.make)} ${esc(gv.vehicle.model)}
                </option>`
              )
              .join("")}
          </select>
        </div>
        <div class="field">
          <label for="p-cat">Category</label>
          <select id="p-cat" name="vehicle_category">
            <option value="bike" selected>Motorcycle (2-Wheeler)</option>
          </select>
        </div>
        <div class="field">
          <label for="p-make">Make</label>
          <select id="p-make" name="make">
            <option value="">All Makes</option>
          </select>
        </div>
        <div class="field">
          <label for="p-model">Model</label>
          <select id="p-model" name="model">
            <option value="">All Models</option>
          </select>
        </div>
        <div class="field">
          <label for="p-year">Year</label>
          <select id="p-year" name="year">
            <option value="">All Years</option>
            ${PARTS_YEARS.map((y) => `<option value="${y}" ${String(y) === (qs.get("year") || "") ? "selected" : ""}>${y}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="p-oem">OEM Part Number</label>
          <select id="p-oem" name="oem_number">
            <option value="">All OEM Part Numbers</option>
          </select>
        </div>
        <div class="field">
          <label for="p-cond">Condition</label>
          <select id="p-cond" name="condition">
            <option value="">All Conditions</option>
            <option value="new_oem" ${qs.get("condition") === "new_oem" ? "selected" : ""}>New OEM</option>
            <option value="new_aftermarket" ${qs.get("condition") === "new_aftermarket" ? "selected" : ""}>New Aftermarket</option>
            <option value="refurbished" ${qs.get("condition") === "refurbished" ? "selected" : ""}>Refurbished</option>
            <option value="used" ${qs.get("condition") === "used" ? "selected" : ""}>Used</option>
          </select>
        </div>
        <div class="field full">
          <label for="p-q">Part Name / Keyword</label>
          <select id="p-q" name="q">
            <option value="">All Parts / Keywords</option>
          </select>
        </div>
        <div class="field full flex-row">
          <button type="submit" class="btn btn-primary btn-sm">Search Compatible Parts</button>
          <button type="button" id="btn-parts-reset" class="btn btn-ghost btn-sm">Reset Filters</button>
          <button type="button" id="btn-img-identify" class="btn btn-secondary btn-sm">📷 Assistive Part-Image Helper</button>
        </div>
      </form>

      <div id="parts-diagram-host"></div>
    </div>

    <div id="parts-active-banner" class="section-block" hidden></div>

    <div id="parts-results" class="stack">
      <div class="state-box"><div class="spinner"></div><p>Searching spare parts...</p></div>
    </div>
  `;

  const makeSelect = document.getElementById("p-make");
  const modelSelect = document.getElementById("p-model");
  const yearSelect = document.getElementById("p-year");
  const oemSelect = document.getElementById("p-oem");
  const querySelect = document.getElementById("p-q");

  let fitmentPairs = [...FALLBACK_BIKE_FITMENTS];

  const syncModels = (desiredModel = modelSelect.value) => {
    const mk = makeSelect.value.trim().toLowerCase();
    const models = [
      ...new Set(
        fitmentPairs
          .filter((p) => !mk || p.make.toLowerCase() === mk)
          .map((p) => p.model)
      ),
    ].sort((a, b) => a.localeCompare(b));
    modelSelect.innerHTML = [
      `<option value="">All Models</option>`,
      ...models.map((md) => `<option value="${esc(md)}">${esc(md)}</option>`),
    ].join("");
    setSelectValueWithFallback(modelSelect, desiredModel || "");
  };

  const populateMakeModelSelects = (desiredMake, desiredModel) => {
    const makes = [...new Set(fitmentPairs.map((p) => p.make))].sort((a, b) => a.localeCompare(b));
    makeSelect.innerHTML = [
      `<option value="">All Makes</option>`,
      ...makes.map((m) => `<option value="${esc(m)}">${esc(m)}</option>`),
    ].join("");
    setSelectValueWithFallback(makeSelect, desiredMake || "");
    syncModels(desiredModel);
  };

  const populateOemSelect = (codes, desiredOem) => {
    const unique = [...new Set(codes.filter(Boolean))].sort((a, b) => a.localeCompare(b));
    oemSelect.innerHTML = [
      `<option value="">All OEM Part Numbers</option>`,
      ...unique.map((code) => `<option value="${esc(code)}">${esc(code)}</option>`),
    ].join("");
    setSelectValueWithFallback(oemSelect, desiredOem || "");
  };

  const populatePartQuerySelect = (partNames, desiredQ) => {
    const names = [...new Set(partNames.filter(Boolean))].sort((a, b) => a.localeCompare(b));
    const optgroups = [
      `<option value="">All Parts / Keywords</option>`,
      `<optgroup label="Common Part Keywords">`,
      ...COMMON_PART_KEYWORDS.map((kw) => `<option value="${esc(kw)}">${esc(kw)}</option>`),
      `</optgroup>`,
      `<optgroup label="Catalog Parts">`,
      ...names.map((nm) => `<option value="${esc(nm)}">${esc(nm)}</option>`),
      `</optgroup>`,
    ];
    querySelect.innerHTML = optgroups.join("");
    setSelectValueWithFallback(querySelect, desiredQ || "");
  };

  if (qs.get("year")) setSelectValueWithFallback(yearSelect, qs.get("year"));
  populateMakeModelSelects(qs.get("make") || "", qs.get("model") || "");
  populateOemSelect(FALLBACK_OEM_CODES, qs.get("oem_number") || "");
  populatePartQuerySelect([], qs.get("q") || "");

  Promise.allSettled([
    apiRequest("/api/listings?category=bike&page_size=100"),
    apiRequest("/api/parts"),
  ]).then(([listingsRes, partsRes]) => {
    if (!container.isConnected) return;
    const extraPairs = [];
    const oemCodes = [...FALLBACK_OEM_CODES];
    const partNames = [];

    if (listingsRes.status === "fulfilled") {
      (listingsRes.value.items || []).forEach((i) => {
        if (i.vehicle?.make && i.vehicle?.model) {
          extraPairs.push({ make: i.vehicle.make, model: i.vehicle.model });
        }
      });
    }
    if (partsRes.status === "fulfilled") {
      (partsRes.value.parts || []).forEach((p) => {
        if (p.name) partNames.push(p.name);
        if (p.oem_number) oemCodes.push(p.oem_number);
        (p.fitments || []).forEach((f) => {
          if (f.make && f.model) extraPairs.push({ make: f.make, model: f.model });
        });
      });
    }

    const pairMap = new Map();
    [...fitmentPairs, ...extraPairs].forEach((p) => {
      const k = `${p.make.toLowerCase()}|${p.model.toLowerCase()}`;
      if (!pairMap.has(k)) pairMap.set(k, p);
    });
    fitmentPairs = [...pairMap.values()];

    populateMakeModelSelects(makeSelect.value, modelSelect.value);
    populateOemSelect(oemCodes, oemSelect.value);
    populatePartQuerySelect(partNames, querySelect.value);
  });

  const buildReverseAuctionHref = () => {
    const fd = new FormData(document.getElementById("parts-filter-form"));
    const raQs = new URLSearchParams({ new: "1" });
    if (fd.get("make")) raQs.set("make", String(fd.get("make")).trim());
    if (fd.get("model")) raQs.set("model", String(fd.get("model")).trim());
    if (fd.get("year")) raQs.set("year", String(fd.get("year")).trim());
    if (fd.get("q")) raQs.set("part_name", String(fd.get("q")).trim());
    if (fd.get("oem_number")) raQs.set("oem_number", String(fd.get("oem_number")).trim());
    if (fd.get("garage_vehicle_id")) raQs.set("garage_vehicle_id", String(fd.get("garage_vehicle_id")).trim());
    return `/reverse-auction?${raQs.toString()}`;
  };

  const syncHeaderAuctionLink = () => {
    const cta = document.getElementById("parts-ra-header-cta");
    if (cta) cta.setAttribute("href", buildReverseAuctionHref());
  };

  const loadAlertsBar = async () => {
    const bar = document.getElementById("parts-alerts-bar");
    if (!bar || !state.user) return;
    try {
      const data = await apiRequest("/api/parts/alerts");
      const alerts = data.alerts || [];
      if (!alerts.length) {
        bar.hidden = true;
        bar.innerHTML = "";
        return;
      }
      bar.hidden = false;
      bar.innerHTML = `
        <div class="card" style="padding:14px 18px;">
          <div class="flex-between" style="margin-bottom:8px;">
            <strong class="small-text" style="text-transform:uppercase;letter-spacing:0.1em;">🔔 Your Active Stock Alerts (${alerts.length})</strong>
            <span class="small-text muted">Click a part to filter or ✕ to mute alert</span>
          </div>
          <div class="flex-row">
            ${alerts
              .map(
                (a) => `
              <span class="compare-dock-chip">
                <button type="button" class="btn btn-ghost btn-sm jump-alert-part" data-q="${esc(a.part_name)}" style="padding:0 4px;text-transform:none;">
                  ${esc(a.part_name)} (${a.active_listings_count} seller${a.active_listings_count === 1 ? "" : "s"})
                </button>
                <button type="button" class="compare-dock-rm remove-alert-chip" data-part-id="${a.part_id}" title="Remove alert">✕</button>
              </span>`
              )
              .join("")}
          </div>
        </div>
      `;
      bar.querySelectorAll(".jump-alert-part").forEach((btn) => {
        btn.addEventListener("click", () => {
          setSelectValueWithFallback(querySelect, btn.dataset.q);
          loadParts();
        });
      });
      bar.querySelectorAll(".remove-alert-chip").forEach((btn) => {
        btn.addEventListener("click", async () => {
          try {
            await apiRequest(`/api/parts/${btn.dataset.partId}/alerts`, { method: "DELETE" });
            showToast("Availability alert removed.", "info");
            loadAlertsBar();
            loadParts();
          } catch (err) {
            showToast(err.message, "error");
          }
        });
      });
    } catch {
      bar.hidden = true;
    }
  };

  const renderDiagram = () => {
    const host = document.getElementById("parts-diagram-host");
    host.innerHTML = renderPartsDiagramSvg("bike", activeZone);
    host.querySelectorAll("[data-zone]").forEach((el) => {
      const selectZone = () => {
        activeZone = el.dataset.zone;
        renderDiagram();
        loadParts();
      };
      el.addEventListener("click", selectZone);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectZone();
        }
      });
    });
  };

  const loadParts = async () => {
    const resEl = document.getElementById("parts-results");
    const bannerEl = document.getElementById("parts-active-banner");
    const fd = new FormData(document.getElementById("parts-filter-form"));
    const params = new URLSearchParams();
    for (const [k, v] of fd.entries()) {
      if (String(v).trim()) params.set(k, String(v).trim());
    }
    if (activeZone) params.set("system_zone", activeZone);
    syncHeaderAuctionLink();

    try {
      const data = await apiRequest(`/api/parts?${params.toString()}`);

      if (data.target_vehicle || activeZone) {
        const tv = data.target_vehicle;
        bannerEl.hidden = false;
        bannerEl.innerHTML = `
          <div class="alert alert-info flex-between small-text">
            <div>
              ${tv ? `<strong>Active Fitment Target:</strong> ${esc(tv.year)} ${esc(tv.make)} ${esc(tv.model)} ${esc(tv.variant || "")}` : ""}
              ${activeZone ? ` ${tv ? "•" : ""} <strong>Zone:</strong> ${esc(activeZone.replaceAll("_", " ").toUpperCase())}` : ""}
              <span class="muted"> — Found ${data.parts.length} matching part${data.parts.length === 1 ? "" : "s"}.</span>
            </div>
            ${activeZone ? `<button type="button" id="clear-zone-banner" class="btn btn-ghost btn-sm">Clear Zone</button>` : ""}
          </div>
        `;
        bannerEl.querySelector("#clear-zone-banner")?.addEventListener("click", () => {
          activeZone = "";
          renderDiagram();
          loadParts();
        });
      } else {
        bannerEl.hidden = true;
        bannerEl.innerHTML = "";
      }

      if (!data.parts.length) {
        resEl.innerHTML = renderEmptyState(
          "No matching parts found",
          "Try clearing filters or post a Reverse Auction request so verified parts sellers can quote you directly.",
          `<a href="${esc(buildReverseAuctionHref())}" data-link class="btn btn-primary btn-sm">Post Reverse Auction Request →</a>`
        );
        return;
      }

      resEl.innerHTML = data.parts
        .map((p) => {
          const fitBadge =
            p.fitment_status === "confirmed_fit"
              ? renderBadge("Confirmed fit", "accent", "✓")
              : renderBadge("Possible match — verify before purchase", "warn", "?");

          const fitmentSummary = (p.fitments || [])
            .slice(0, 4)
            .map((f) => `${f.make} ${f.model} (${f.year_from}–${f.year_to})`)
            .join(", ");

          return `
          <article class="card">
            <div class="flex-between">
              <div>
                <h2 class="h2">${esc(p.name)} <span class="small-text muted">(${esc(p.brand)})</span></h2>
                <div class="flex-row">
                  ${fitBadge}
                  ${renderBadge(p.system_zone.replaceAll("_", " "), "info", "⚙")}
                  ${p.oem_number ? `<span class="mono-tag">OEM: ${esc(p.oem_number)}</span>` : ""}
                  ${p.is_safety_critical ? renderBadge("Safety-Critical Component", "danger", "!") : ""}
                </div>
              </div>
              <div style="text-align:right;">
                ${p.min_price !== null ? `<div class="price-tag">${formatINR(p.min_price)}${p.max_price > p.min_price ? " – " + formatINR(p.max_price) : ""}</div>` : `<div class="small-text muted">Out of stock</div>`}
                <button
                  type="button"
                  class="btn ${p.user_alert_active ? "btn-secondary" : "btn-ghost"} btn-sm alert-part-btn"
                  data-part-id="${p.id}"
                  data-active="${p.user_alert_active ? "1" : "0"}"
                >
                  ${p.user_alert_active ? "🔔 Alert Active (Mute)" : "🔔 Availability Alert"}
                </button>
              </div>
            </div>

            <p class="small-text muted" style="margin-top:8px;">
              ${esc(p.fitment_reason)} ${esc(p.description || "")}
              ${fitmentSummary ? `<br/><strong>Fits:</strong> ${esc(fitmentSummary)}${p.fitments.length > 4 ? ` +${p.fitments.length - 4} more` : ""}` : ""}
            </p>
            ${p.safety_warning ? `<div class="alert alert-danger small-text" style="margin:8px 0;">${esc(p.safety_warning)}</div>` : ""}

            ${p.listings.length ? `
              <div class="table-wrap" style="margin-top:10px;">
                <table>
                  <thead>
                    <tr>
                      <th>Seller &amp; Location</th>
                      <th>Condition</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Warranty &amp; Returns</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${p.listings
                      .map(
                        (l) => `
                      <tr>
                        <td><strong>${esc(l.seller_name)}</strong><div class="small-text muted">${esc(l.location)}</div></td>
                        <td>${renderBadge(l.condition.replaceAll("_", " "), l.condition === "new_oem" ? "success" : "info", "•")}</td>
                        <td class="tabular"><strong>${formatINR(l.price)}</strong></td>
                        <td>${l.stock_qty > 0 ? l.stock_qty : `<span class="muted">0</span>`}</td>
                        <td class="small-text">${esc(l.warranty_terms)}<div class="muted">${esc(l.return_terms)}</div></td>
                        <td>
                          ${l.stock_qty > 0 ? `
                            <button
                              type="button"
                              class="btn btn-primary btn-sm buy-part-btn"
                              data-listing-id="${l.id}"
                              data-part-name="${esc(p.name)}"
                              data-price="${l.price}"
                              data-stock="${l.stock_qty}"
                            >
                              Order (Simulated)
                            </button>` : `<span class="badge badge-warn">Out of Stock</span>`}
                        </td>
                      </tr>`
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>` : `<p class="small-text muted">Out of stock across active sellers — set an Availability Alert or post a Reverse Auction request.</p>`}

            ${p.alternatives && p.alternatives.length ? `
              <div class="flex-row small-text muted" style="margin-top:10px;">
                <strong>Alternatives in ${esc(p.system_zone.replaceAll("_", " "))}:</strong>
                ${p.alternatives
                  .map(
                    (a) => `<button type="button" class="btn btn-ghost btn-sm jump-alt-part" data-q="${esc(a.name)}" style="padding:2px 8px;text-transform:none;">${esc(a.name)} (${esc(a.brand)})</button>`
                  )
                  .join("")}
              </div>` : ""}
          </article>`;
        })
        .join("");

      resEl.querySelectorAll(".jump-alt-part").forEach((btn) => {
        btn.addEventListener("click", () => {
          document.getElementById("p-q").value = btn.dataset.q;
          document.getElementById("p-oem").value = "";
          loadParts();
        });
      });

      resEl.querySelectorAll(".alert-part-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          if (!state.user) {
            showToast("Sign in to enable availability alerts.", "error");
            window.appNavigate(authReturnHref());
            return;
          }
          const isAct = btn.dataset.active === "1";
          try {
            if (isAct) {
              await apiRequest(`/api/parts/${btn.dataset.partId}/alerts`, { method: "DELETE" });
              showToast("Availability alert muted.", "info");
            } else {
              const gvId = document.getElementById("p-gv")?.value;
              const qsAlert = gvId ? `?garage_vehicle_id=${encodeURIComponent(gvId)}` : "";
              await apiRequest(`/api/parts/${btn.dataset.partId}/alerts${qsAlert}`, { method: "POST" });
              showToast("Availability alert enabled!", "success");
            }
            loadAlertsBar();
            loadParts();
          } catch (err) {
            showToast(err.message, "error");
          }
        });
      });

      resEl.querySelectorAll(".buy-part-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!state.user) {
            showToast("Please sign in to place a simulated parts order.", "error");
            window.appNavigate(authReturnHref());
            return;
          }
          const unitPrice = Number(btn.dataset.price);
          const maxStock = Math.max(1, Number(btn.dataset.stock || 1));
          openModal("Confirm Simulated Part Order", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>Academic Prototype Notice:</strong> This creates a simulated demo order only. No real charge occurs.
            </div>
            <p>Item: <strong>${esc(btn.dataset.partName)}</strong> — Unit Price: <strong>${formatINR(unitPrice)}</strong> (Stock: ${maxStock})</p>
            <form id="sim-part-order-form" class="form-grid">
              <div class="field"><label>Quantity</label><input id="spo-qty" name="quantity" type="number" min="1" max="${maxStock}" value="1" required/></div>
              <div class="field"><label>Simulated Method</label><select name="payment_method"><option value="simulated_upi">Simulated UPI</option><option value="simulated_card">Simulated Card</option><option value="direct_agreed">Direct Offline Agreed</option></select></div>
              <div class="field full"><div class="small-text">Estimated Total: <strong id="spo-total" class="tabular">${formatINR(unitPrice)}</strong></div></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Confirm Simulated Order</button></div>
            </form>
          `, (m) => {
            const qtyInput = m.querySelector("#spo-qty");
            const totalEl = m.querySelector("#spo-total");
            qtyInput.addEventListener("input", () => {
              const q = Math.max(1, Math.min(maxStock, Number(qtyInput.value || 1)));
              totalEl.textContent = formatINR(q * unitPrice);
            });
            const form = m.querySelector("#sim-part-order-form");
            form.addEventListener("submit", (e) => {
              e.preventDefault();
              withSubmitLock(form, async () => {
                const fd = new FormData(form);
                try {
                  const res = await apiRequest("/api/parts/orders", {
                    method: "POST",
                    body: {
                      part_listing_id: Number(btn.dataset.listingId),
                      quantity: Number(fd.get("quantity")),
                      payment_method: fd.get("payment_method"),
                      confirm_simulated_order: true,
                    },
                  });
                  closeModal();
                  showToast(`Simulated Order #${res.order.id} created! Ref: ${res.order.simulated_payment?.simulated_ref || ""}`, "success");
                  loadParts();
                } catch (err) {
                  showToast(err.message, "error");
                }
              });
            });
          });
        });
      });
    } catch (err) {
      resEl.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
    }
  };

  document.getElementById("parts-filter-form").addEventListener("submit", (e) => {
    e.preventDefault();
    loadParts();
  });
  document.getElementById("btn-parts-reset").addEventListener("click", () => {
    document.getElementById("p-gv").value = "";
    document.getElementById("p-cat").value = "bike";
    makeSelect.value = "";
    syncModels("");
    yearSelect.value = "";
    oemSelect.value = "";
    document.getElementById("p-cond").value = "";
    querySelect.value = "";
    activeZone = "";
    renderDiagram();
    loadParts();
  });
  document.getElementById("p-gv").addEventListener("change", (e) => {
    if (e.target.value) {
      makeSelect.value = "";
      syncModels("");
      yearSelect.value = "";
    }
    loadParts();
  });
  makeSelect.addEventListener("change", () => {
    if (makeSelect.value) document.getElementById("p-gv").value = "";
    syncModels("");
    loadParts();
  });
  [modelSelect, yearSelect].forEach((sel) => {
    sel.addEventListener("change", () => {
      if (sel.value) document.getElementById("p-gv").value = "";
      loadParts();
    });
  });
  [oemSelect, document.getElementById("p-cond"), querySelect].forEach((sel) => {
    sel?.addEventListener("change", () => {
      loadParts();
    });
  });

  document.getElementById("btn-img-identify").addEventListener("click", () => {
    if (!state.user) {
      showToast("Sign in to use the assistive part-image helper.", "error");
      window.appNavigate(authReturnHref());
      return;
    }
    openModal("Assistive Part-Image Identification Helper", `
      <div class="alert alert-warn small-text" style="margin-bottom:10px;">
        <strong>Limitation:</strong> Image-based recognition provides assistive category cues only. An image alone NEVER confirms vehicle fitment.
      </div>
      <form id="part-img-form" class="form-grid">
        <div class="field full"><label>Upload Part Photo (JPEG/PNG/WEBP)</label><input id="pi-file" type="file" accept="image/jpeg,image/png,image/webp" required/></div>
        <div class="field full"><label>Optional Hint (text/label on box)</label><input id="pi-hint" placeholder="e.g. brake pad, oil filter, chain kit"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Analyze Image Cues</button></div>
      </form>
      <div id="pi-out" style="margin-top:12px;"></div>
    `, (m) => {
      const form = m.querySelector("#part-img-form");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        withSubmitLock(form, async () => {
          const fd = new FormData();
          fd.append("file", m.querySelector("#pi-file").files[0]);
          fd.append("hint_text", m.querySelector("#pi-hint").value || "");
          try {
            const out = await apiRequest("/api/parts/identify-image", { method: "POST", body: fd });
            m.querySelector("#pi-out").innerHTML = `
              <div class="alert alert-info small-text">
                <strong>${esc(out.fitment_label)}</strong><br/>
                ${out.suggestions.map((s) => `• <strong>${esc(s.suggested_category)}</strong>: ${esc(s.label)} (${esc(s.confidence_note)})`).join("<br/>")}
                ${out.candidate_parts?.length ? `<div style="margin-top:8px;"><strong>Candidate Catalog Parts:</strong> ${out.candidate_parts.map((cp) => `<button type="button" class="btn btn-ghost btn-sm apply-cue-part" data-zone="${esc(cp.system_zone)}" style="padding:2px 6px;text-transform:none;">${esc(cp.name)}</button>`).join(" ")}</div>` : ""}
                <hr style="border:none;border-top:1px solid var(--border);margin:8px 0;"/>
                ${esc(out.disclaimer)}
              </div>`;
            m.querySelectorAll(".apply-cue-part").forEach((btn) => {
              btn.addEventListener("click", () => {
                activeZone = btn.dataset.zone;
                closeModal();
                renderDiagram();
                loadParts();
              });
            });
          } catch (err) {
            showToast(err.message, "error");
          }
        });
      });
    });
  });

  renderDiagram();
  await Promise.all([loadAlertsBar(), loadParts()]);
}
