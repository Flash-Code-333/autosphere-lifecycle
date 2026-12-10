import { apiRequest, state } from "../api.js";
import {
  closeModal,
  esc,
  formatINR,
  openModal,
  renderBadge,
  renderEmptyState,
  renderPartsDiagramSvg,
  renderStatusBadge,
  showToast,
} from "../components.js";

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
        <span class="eyebrow-label"><span class="status-dot"></span> Compatibility &amp; OEM Fitment</span>
        <h1 class="h1" style="margin-top:10px;">Smart Parts Finder</h1>
        <p class="muted">Auto-filter from My Garage, compare OEM vs Aftermarket vs Used prices, inspect system zones, or check assistive image cues.</p>
      </div>
      <a href="/reverse-auction" data-link class="btn btn-primary">Can't find it? Post Reverse Auction Request</a>
    </div>

    <div class="grid grid-2 section-block" style="grid-template-columns:1.2fr 1fr;align-items:start;">
      <form id="parts-filter-form" class="card form-grid">
        <div class="field full">
          <label for="p-gv">Auto-Filter by My Garage Vehicle</label>
          <select id="p-gv" name="garage_vehicle_id">
            <option value="">-- Optional: Select from My Garage --</option>
            ${garageVehicles
              .map(
                (gv) => `<option value="${gv.garage_vehicle.id}" ${String(gv.garage_vehicle.id) === qs.get("garage_vehicle_id") ? "selected" : ""}>
                  ${esc(gv.vehicle.year)} ${esc(gv.vehicle.make)} ${esc(gv.vehicle.model)} (${esc(gv.vehicle.category)})
                </option>`
              )
              .join("")}
          </select>
        </div>
        <div class="field">
          <label for="p-cat">Vehicle Category</label>
          <select id="p-cat" name="vehicle_category">
            <option value="">Cars &amp; Bikes</option>
            <option value="car" ${qs.get("vehicle_category") === "car" ? "selected" : ""}>Car</option>
            <option value="bike" ${qs.get("vehicle_category") === "bike" ? "selected" : ""}>Bike</option>
          </select>
        </div>
        <div class="field"><label for="p-make">Make</label><input id="p-make" name="make" value="${esc(qs.get("make") || "")}" placeholder="e.g. Maruti Suzuki" /></div>
        <div class="field"><label for="p-model">Model</label><input id="p-model" name="model" value="${esc(qs.get("model") || "")}" placeholder="e.g. Swift" /></div>
        <div class="field"><label for="p-year">Year</label><input id="p-year" name="year" type="number" value="${esc(qs.get("year") || "")}" placeholder="e.g. 2021" /></div>
        <div class="field"><label for="p-oem">OEM Part Number</label><input id="p-oem" name="oem_number" placeholder="e.g. 55810M75J00" /></div>
        <div class="field">
          <label for="p-cond">Condition</label>
          <select id="p-cond" name="condition">
            <option value="">All Conditions</option>
            <option value="new_oem">New OEM</option>
            <option value="new_aftermarket">New Aftermarket</option>
            <option value="refurbished">Refurbished</option>
            <option value="used">Used</option>
          </select>
        </div>
        <div class="field full"><label for="p-q">Part Name / Keyword</label><input id="p-q" name="q" placeholder="e.g. Brake Pad, Oil Filter, Chain Kit" /></div>
        <div class="field full flex-row">
          <button type="submit" class="btn btn-primary btn-sm">Search Compatible Parts</button>
          <button type="button" id="btn-parts-reset" class="btn btn-ghost btn-sm">Reset Filters</button>
          <button type="button" id="btn-img-identify" class="btn btn-secondary btn-sm">📷 Assistive Part-Image Helper</button>
        </div>
      </form>

      <div id="parts-diagram-host"></div>
    </div>

    <div id="parts-results" class="stack">
      <div class="state-box"><div class="spinner"></div><p>Searching spare parts...</p></div>
    </div>
  `;

  const renderDiagram = () => {
    const cat = document.getElementById("p-cat").value || "car";
    const host = document.getElementById("parts-diagram-host");
    host.innerHTML = renderPartsDiagramSvg(cat, activeZone);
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
    const fd = new FormData(document.getElementById("parts-filter-form"));
    const params = new URLSearchParams();
    for (const [k, v] of fd.entries()) {
      if (String(v).trim()) params.set(k, String(v).trim());
    }
    if (activeZone) params.set("system_zone", activeZone);

    try {
      const data = await apiRequest(`/api/parts?${params.toString()}`);
      if (!data.parts.length) {
        resEl.innerHTML = renderEmptyState(
          "No matching parts found",
          "Try clearing filters or post a Reverse Auction request so parts sellers can quote you directly.",
          `<a href="/reverse-auction" data-link class="btn btn-primary btn-sm">Post Reverse Auction Request</a>`
        );
        return;
      }

      resEl.innerHTML = data.parts
        .map((p) => {
          const fitBadge =
            p.fitment_status === "confirmed_fit"
              ? renderBadge("Confirmed fit", "accent", "✓")
              : renderBadge("Possible match — verify before purchase", "warn", "?");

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
                ${p.min_price !== null ? `<div class="price-tag">${formatINR(p.min_price)}${p.max_price > p.min_price ? " – " + formatINR(p.max_price) : ""}</div>` : ""}
                <button type="button" class="btn btn-ghost btn-sm alert-part-btn" data-part-id="${p.id}">🔔 Availability Alert</button>
              </div>
            </div>

            <p class="small-text muted" style="margin-top:8px;">${esc(p.fitment_reason)} ${esc(p.description || "")}</p>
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
                        <td>${l.stock_qty}</td>
                        <td class="small-text">${esc(l.warranty_terms)}<div class="muted">${esc(l.return_terms)}</div></td>
                        <td>
                          <button type="button" class="btn btn-primary btn-sm buy-part-btn" data-listing-id="${l.id}" data-part-name="${esc(p.name)}" data-price="${l.price}">
                            Order (Simulated)
                          </button>
                        </td>
                      </tr>`
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>` : `<p class="small-text muted">Out of stock across active sellers — set an Availability Alert or post a Reverse Auction request.</p>`}

            ${p.alternatives && p.alternatives.length ? `
              <div class="small-text muted" style="margin-top:8px;">
                <strong>Alternative / Related Parts in ${esc(p.system_zone)}:</strong>
                ${p.alternatives.map((a) => `${esc(a.name)} (${esc(a.brand)})`).join(" • ")}
              </div>` : ""}
          </article>`;
        })
        .join("");

      resEl.querySelectorAll(".alert-part-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          if (!state.user) {
            showToast("Sign in to enable availability alerts.", "error");
            return;
          }
          try {
            const gvId = document.getElementById("p-gv")?.value;
            const qsAlert = gvId ? `?garage_vehicle_id=${encodeURIComponent(gvId)}` : "";
            await apiRequest(`/api/parts/${btn.dataset.partId}/alerts${qsAlert}`, { method: "POST" });
            showToast("Availability alert enabled!", "success");
          } catch (err) {
            showToast(err.message, "error");
          }
        });
      });

      resEl.querySelectorAll(".buy-part-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!state.user) {
            showToast("Please sign in to place a simulated parts order.", "error");
            window.appNavigate("/account");
            return;
          }
          openModal("Confirm Simulated Part Order", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>Academic Prototype Notice:</strong> This creates a simulated demo order only. No real charge occurs.
            </div>
            <p>Item: <strong>${esc(btn.dataset.partName)}</strong> — Unit Price: <strong>${formatINR(btn.dataset.price)}</strong></p>
            <form id="sim-part-order-form" class="form-grid">
              <div class="field"><label>Quantity</label><input name="quantity" type="number" min="1" max="10" value="1" required/></div>
              <div class="field"><label>Simulated Method</label><select name="payment_method"><option value="simulated_upi">Simulated UPI</option><option value="simulated_card">Simulated Card</option><option value="direct_agreed">Direct Offline Agreed</option></select></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Confirm Simulated Order</button></div>
            </form>
          `, (m) => {
            m.querySelector("#sim-part-order-form").addEventListener("submit", async (e) => {
              e.preventDefault();
              const fd = new FormData(e.target);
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
                showToast(`Simulated Order #${res.order.id} created!`, "success");
                loadParts();
              } catch (err) {
                showToast(err.message, "error");
              }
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
    document.getElementById("parts-filter-form").reset();
    activeZone = "";
    renderDiagram();
    loadParts();
  });
  document.getElementById("p-cat").addEventListener("change", renderDiagram);
  document.getElementById("p-gv").addEventListener("change", loadParts);

  document.getElementById("btn-img-identify").addEventListener("click", () => {
    if (!state.user) {
      showToast("Sign in to use the assistive part-image helper.", "error");
      return;
    }
    openModal("Assistive Part-Image Identification Helper", `
      <div class="alert alert-warn small-text" style="margin-bottom:10px;">
        <strong>Limitation:</strong> Image-based recognition provides assistive category cues only. An image alone NEVER confirms vehicle fitment.
      </div>
      <form id="part-img-form" class="form-grid">
        <div class="field full"><label>Upload Part Photo (JPEG/PNG/WEBP)</label><input id="pi-file" type="file" accept="image/jpeg,image/png,image/webp" required/></div>
        <div class="field full"><label>Optional Hint (text/label on box)</label><input id="pi-hint" placeholder="e.g. brake pad, oil filter"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Analyze Image Cues</button></div>
      </form>
      <div id="pi-out" style="margin-top:12px;"></div>
    `, (m) => {
      m.querySelector("#part-img-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData();
        fd.append("file", m.querySelector("#pi-file").files[0]);
        fd.append("hint_text", m.querySelector("#pi-hint").value || "");
        try {
          const out = await apiRequest("/api/parts/identify-image", { method: "POST", body: fd });
          m.querySelector("#pi-out").innerHTML = `
            <div class="alert alert-info small-text">
              <strong>${esc(out.fitment_label)}</strong><br/>
              ${out.suggestions.map((s) => `• <strong>${esc(s.suggested_category)}</strong>: ${esc(s.label)} (${esc(s.confidence_note)})`).join("<br/>")}
              <hr style="border:none;border-top:1px solid var(--border);margin:8px 0;"/>
              ${esc(out.disclaimer)}
            </div>`;
        } catch (err) {
          showToast(err.message, "error");
        }
      });
    });
  });

  renderDiagram();
  await loadParts();
}
