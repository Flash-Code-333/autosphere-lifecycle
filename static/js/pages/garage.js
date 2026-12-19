import { apiRequest, state, uploadFile } from "../api.js";
import {
  authReturnHref,
  closeModal,
  esc,
  formatDate,
  formatINR,
  formatKm,
  openModal,
  renderBadge,
  renderEmptyState,
  renderExpenseBarChartSvg,
  renderStatusBadge,
  showToast,
  withSubmitLock,
} from "../components.js";

const GARAGE_YEARS = Array.from({ length: 2026 - 2005 + 1 }, (_, i) => 2026 - i);

const GARAGE_ODO_OPTIONS = [
  { value: 0, label: "Brand New (0 km)" },
  { value: 500, label: "Up to 1,000 km (~500 km)" },
  { value: 1500, label: "1,000 – 2,500 km (~1,500 km)" },
  { value: 2500, label: "2,500 – 4,000 km (~2,500 km)" },
  { value: 4500, label: "4,000 – 6,000 km (~4,500 km)" },
  { value: 7500, label: "6,000 – 10,000 km (~7,500 km)" },
  { value: 10000, label: "10,000 – 15,000 km (~10,000 km)" },
  { value: 15000, label: "15,000 – 20,000 km (~15,000 km)" },
  { value: 20000, label: "20,000 – 30,000 km (~20,000 km)" },
  { value: 30000, label: "30,000 – 45,000 km (~30,000 km)" },
  { value: 45000, label: "45,000 – 60,000 km (~45,000 km)" },
  { value: 60000, label: "60,000+ km (~60,000 km)" },
];

const GARAGE_PRICE_OPTIONS = [
  75000, 100000, 125000, 150000, 175000, 200000, 245000, 275000, 300000,
  350000, 400000, 500000, 650000, 850000, 1000000, 1250000, 1500000,
  1800000, 2200000, 2600000, 3000000, 3500000,
];

const GARAGE_CITIES = [
  "Ahmedabad", "Bengaluru", "Chandigarh", "Chennai", "Delhi NCR",
  "Gurugram", "Hyderabad", "Jaipur", "Kochi", "Kolkata",
  "Mumbai", "New Delhi", "Pune", "Surat",
];

const FALLBACK_GARAGE_BIKES = [
  { make: "Aprilia", model: "RS 457", variant: "Racing Stripes", engine_spec: "457 cc Parallel-Twin · 6-Speed", fuel_type: "Petrol", transmission: "Manual" },
  { make: "BMW", model: "G 310 RR", variant: "Style Sport", engine_spec: "312 cc Single · 6-Speed", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Ducati", model: "Monster SP", variant: "Ohlins Edition", engine_spec: "937 cc Testastretta 11° · 6-Speed DQS", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Honda", model: "CB350RS", variant: "New Hue Edition", engine_spec: "348 cc Single · 5-Speed", fuel_type: "Petrol", transmission: "Manual" },
  { make: "KTM", model: "390 Duke", variant: "Gen-3 LC4c", engine_spec: "399 cc LC4c · 6-Speed QS", fuel_type: "Petrol", transmission: "Manual" },
  { make: "KTM", model: "250 Duke", variant: "Gen-3 SOHC", engine_spec: "249 cc Single · 6-Speed QS+", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Kawasaki", model: "Ninja ZX-6R", variant: "636 Supersport", engine_spec: "636 cc Inline-4 · 6-Speed KQS", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Royal Enfield", model: "Classic 350", variant: "Signals Marsh Grey", engine_spec: "349 cc J-Series · 5-Speed", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Suzuki", model: "Gixxer SF 250", variant: "MotoGP Edition", engine_spec: "249 cc SOCS · 6-Speed", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Triumph", model: "Speed 400", variant: "TR-Series", engine_spec: "398 cc TR-Series · 6-Speed", fuel_type: "Petrol", transmission: "Manual" },
  { make: "Yamaha", model: "YZF-R15M", variant: "World GP / Carbon", engine_spec: "155 cc VVA · 6-Speed QS", fuel_type: "Petrol", transmission: "Manual" },
];

function getGaragePurchaseDateOptions() {
  const daysAgo = (days) => new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
  return [
    { value: daysAgo(0), label: `Today (${daysAgo(0)})` },
    { value: daysAgo(30), label: `1 Month Ago (${daysAgo(30)})` },
    { value: daysAgo(90), label: `3 Months Ago (${daysAgo(90)})` },
    { value: daysAgo(180), label: `6 Months Ago (${daysAgo(180)})` },
    { value: daysAgo(365), label: `1 Year Ago (${daysAgo(365)})` },
    { value: daysAgo(730), label: `2 Years Ago (${daysAgo(730)})` },
    { value: daysAgo(1095), label: `3 Years Ago (${daysAgo(1095)})` },
    { value: daysAgo(1460), label: `4 Years Ago (${daysAgo(1460)})` },
    { value: daysAgo(1825), label: `5 Years Ago (${daysAgo(1825)})` },
  ];
}

function setGarageSelectValue(selectEl, value, label = value) {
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

export async function renderGarage(container) {
  if (!state.user) {
    container.innerHTML = renderEmptyState(
      "Sign in to access My Garage",
      "Manage your motorcycles, service records, maintenance reminders, fuel/repair expenses, RC/Insurance/PUC documents, and shareable resale summaries.",
      `<a href="${esc(authReturnHref())}" data-link class="btn btn-primary">Sign In / Register</a>`
    );
    return;
  }

  container.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Ownership &amp; Maintenance</span>
        <h1 class="h1" style="margin-top:10px;">My Bike Garage</h1>
        <p class="muted">Complete motorcycle ownership dashboard: bike health, service history, parts replacements, reminders, expenses &amp; documents.</p>
      </div>
      <button type="button" id="btn-add-garage-vehicle" class="btn btn-primary">+ Add Motorcycle to Garage</button>
    </div>
    <div id="garage-root"><div class="state-box"><div class="spinner"></div><p>Loading your motorcycles...</p></div></div>
  `;

  let selectedId = null;
  let showAllExpenses = false;

  const openAddVehicleModal = async () => {
    let platformBikes = [];
    try {
      const res = await apiRequest("/api/listings?category=bike&page_size=100");
      platformBikes = res.items || [];
    } catch {
      platformBikes = [];
    }

    const bikeSpecs = [
      ...platformBikes.map((b) => ({
        make: b.vehicle.make,
        model: b.vehicle.model,
        variant: b.vehicle.variant || "",
        engine_spec: b.vehicle.engine_spec || "",
        fuel_type: b.vehicle.fuel_type || "Petrol",
        transmission: b.vehicle.transmission || "Manual",
        city: b.vehicle.city || "",
      })),
      ...FALLBACK_GARAGE_BIKES,
    ];

    const cityList = [
      ...new Set([
        ...GARAGE_CITIES,
        ...bikeSpecs.map((b) => b.city).filter(Boolean),
        ...(state.user?.city ? [state.user.city] : []),
      ]),
    ].sort((a, b) => a.localeCompare(b));
    const defaultCity = cityList.includes(state.user?.city) ? state.user.city : "Pune";
    const engineList = [...new Set(bikeSpecs.map((b) => b.engine_spec).filter(Boolean))].sort((a, b) => a.localeCompare(b));
    const purchaseDates = getGaragePurchaseDateOptions();

    openModal(
      "Add Motorcycle to My Garage",
      `
      <form id="add-gv-form" class="form-grid">
        <div class="field full">
          <label for="gv-import-listing">Quick Import from Platform Marketplace (Optional)</label>
          <select id="gv-import-listing" name="listing_id">
            <option value="">-- Enter external motorcycle via dropdowns below --</option>
            ${platformBikes
              .map(
                (b) => `<option value="${b.id}" data-make="${esc(b.vehicle.make)}" data-model="${esc(b.vehicle.model)}" data-variant="${esc(b.vehicle.variant || "")}" data-year="${b.vehicle.year}" data-odo="${b.vehicle.odometer_km}" data-fuel="${esc(b.vehicle.fuel_type)}" data-trans="${esc(b.vehicle.transmission)}" data-engine="${esc(b.vehicle.engine_spec || "")}" data-price="${b.asking_price}" data-city="${esc(b.vehicle.city || "")}">
                  ${esc(b.vehicle.year)} ${esc(b.vehicle.make)} ${esc(b.vehicle.model)} (${formatINR(b.asking_price)})
                </option>`
              )
              .join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-cat">Category</label>
          <select id="gv-cat" name="category" required>
            <option value="bike" selected>Motorcycle (2-Wheeler)</option>
          </select>
        </div>
        <div class="field">
          <label for="gv-year">Year</label>
          <select id="gv-year" name="year" required>
            ${GARAGE_YEARS.map((y) => `<option value="${y}" ${y === 2023 ? "selected" : ""}>${y}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-make">Make</label>
          <select id="gv-make" name="make" required></select>
        </div>
        <div class="field">
          <label for="gv-model">Model</label>
          <select id="gv-model" name="model" required></select>
        </div>
        <div class="field">
          <label for="gv-variant">Variant</label>
          <select id="gv-variant" name="variant">
            <option value="">-- Any / Standard Variant --</option>
          </select>
        </div>
        <div class="field">
          <label for="gv-engine">Engine / CC</label>
          <select id="gv-engine" name="engine_spec">
            <option value="">-- Select Engine / CC --</option>
            ${engineList.map((e) => `<option value="${esc(e)}">${esc(e)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-odo">Current Odometer (km)</label>
          <select id="gv-odo" name="current_odometer" required>
            ${GARAGE_ODO_OPTIONS.map((opt) => `<option value="${opt.value}" ${opt.value === 4500 ? "selected" : ""}>${esc(opt.label)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-fuel">Fuel</label>
          <select id="gv-fuel" name="fuel_type" required>
            <option value="Petrol" selected>Petrol</option>
            <option value="Electric">Electric</option>
            <option value="Flex-Fuel / E20">Flex-Fuel / E20</option>
          </select>
        </div>
        <div class="field">
          <label for="gv-trans">Transmission</label>
          <select id="gv-trans" name="transmission" required>
            <option value="Manual" selected>Manual</option>
            <option value="Automatic">Automatic / DCT</option>
            <option value="CVT">CVT</option>
            <option value="Single-Speed">Single-Speed (Electric)</option>
          </select>
        </div>
        <div class="field">
          <label for="gv-city">City</label>
          <select id="gv-city" name="city">
            ${cityList.map((c) => `<option value="${esc(c)}" ${c === defaultCity ? "selected" : ""}>${esc(c)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-price">Purchase Price (₹, optional)</label>
          <select id="gv-price" name="purchase_price">
            <option value="">-- Optional: Select Purchase Price --</option>
            ${GARAGE_PRICE_OPTIONS.map((amt, idx) => {
              const lbl = idx === 0 ? `Under ₹1,00,000 (~${formatINR(amt)})` : formatINR(amt);
              return `<option value="${amt}">${esc(lbl)}</option>`;
            }).join("")}
          </select>
        </div>
        <div class="field">
          <label for="gv-pdate">Purchase Date (optional)</label>
          <select id="gv-pdate" name="purchase_date">
            <option value="">-- Optional: Select Purchase Date --</option>
            ${purchaseDates.map((d) => `<option value="${esc(d.value)}">${esc(d.label)}</option>`).join("")}
          </select>
        </div>
        <div class="field full"><label for="gv-nick">Nickname (optional)</label><input id="gv-nick" name="nickname" placeholder="e.g. Weekend Canyon Bike" /></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Add Motorcycle &amp; Generate Smart Reminders</button></div>
      </form>
      `,
      (m) => {
        const importSel = m.querySelector("#gv-import-listing");
        const makeSel = m.querySelector("#gv-make");
        const modelSel = m.querySelector("#gv-model");
        const variantSel = m.querySelector("#gv-variant");
        const engineSel = m.querySelector("#gv-engine");
        const yearSel = m.querySelector("#gv-year");
        const odoSel = m.querySelector("#gv-odo");
        const fuelSel = m.querySelector("#gv-fuel");
        const transSel = m.querySelector("#gv-trans");
        const citySel = m.querySelector("#gv-city");
        const priceSel = m.querySelector("#gv-price");

        const syncVariantsAndDefaults = () => {
          const mk = makeSel.value;
          const md = modelSel.value;
          const matching = bikeSpecs.filter((b) => b.make === mk && b.model === md);
          const variants = [...new Set(matching.map((b) => b.variant).filter(Boolean))].sort((a, b) => a.localeCompare(b));
          variantSel.innerHTML = [
            `<option value="">-- Any / Standard Variant --</option>`,
            ...variants.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`),
          ].join("");
          if (variants.length) variantSel.value = variants[0];
          const ref = matching[0];
          if (ref?.engine_spec) setGarageSelectValue(engineSel, ref.engine_spec);
          if (ref?.fuel_type) setGarageSelectValue(fuelSel, ref.fuel_type);
          if (ref?.transmission) setGarageSelectValue(transSel, ref.transmission);
        };

        const syncModels = () => {
          const mk = makeSel.value;
          const models = [...new Set(bikeSpecs.filter((b) => b.make === mk).map((b) => b.model))].sort((a, b) => a.localeCompare(b));
          modelSel.innerHTML = models.map((md) => `<option value="${esc(md)}">${esc(md)}</option>`).join("");
          if (mk === "KTM" && models.includes("390 Duke")) {
            modelSel.value = "390 Duke";
          } else if (models.length) {
            modelSel.value = models[0];
          }
          syncVariantsAndDefaults();
        };

        const makes = [...new Set(bikeSpecs.map((b) => b.make))].sort((a, b) => a.localeCompare(b));
        makeSel.innerHTML = makes.map((mk) => `<option value="${esc(mk)}">${esc(mk)}</option>`).join("");
        makeSel.value = makes.includes("KTM") ? "KTM" : (makes[0] || "");
        syncModels();

        makeSel.addEventListener("change", () => {
          if (importSel) importSel.value = "";
          syncModels();
        });
        modelSel.addEventListener("change", () => {
          if (importSel) importSel.value = "";
          syncVariantsAndDefaults();
        });
        [variantSel, engineSel, yearSel, fuelSel, transSel, citySel].forEach((sel) => {
          sel.addEventListener("change", () => {
            if (importSel) importSel.value = "";
          });
        });

        if (importSel) {
          importSel.addEventListener("change", () => {
            const opt = importSel.selectedOptions[0];
            if (!opt || !opt.value) return;
            setGarageSelectValue(makeSel, opt.dataset.make || "");
            syncModels();
            setGarageSelectValue(modelSel, opt.dataset.model || "");
            syncVariantsAndDefaults();
            if (opt.dataset.variant) setGarageSelectValue(variantSel, opt.dataset.variant);
            if (opt.dataset.year) setGarageSelectValue(yearSel, opt.dataset.year);
            if (opt.dataset.odo) {
              setGarageSelectValue(odoSel, opt.dataset.odo, `${Number(opt.dataset.odo).toLocaleString("en-IN")} km (Listing Odometer)`);
            }
            if (opt.dataset.fuel) setGarageSelectValue(fuelSel, opt.dataset.fuel);
            if (opt.dataset.trans) setGarageSelectValue(transSel, opt.dataset.trans);
            if (opt.dataset.engine) setGarageSelectValue(engineSel, opt.dataset.engine);
            if (opt.dataset.price) {
              setGarageSelectValue(priceSel, opt.dataset.price, `${formatINR(opt.dataset.price)} (Listing Price)`);
            }
            if (opt.dataset.city) setGarageSelectValue(citySel, opt.dataset.city);
          });
        }

        const form = m.querySelector("#add-gv-form");
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          withSubmitLock(form, async () => {
            const fd = new FormData(form);
            const listingIdVal = fd.get("listing_id");
            try {
              const created = await apiRequest("/api/garage/vehicles", {
                method: "POST",
                body: listingIdVal
                  ? {
                      listing_id: Number(listingIdVal),
                      current_odometer: Number(fd.get("current_odometer")),
                      purchase_price: fd.get("purchase_price") ? Number(fd.get("purchase_price")) : null,
                      purchase_date: fd.get("purchase_date") || null,
                      nickname: fd.get("nickname") || null,
                    }
                  : {
                      category: fd.get("category"),
                      year: Number(fd.get("year")),
                      make: fd.get("make"),
                      model: fd.get("model"),
                      variant: fd.get("variant") || null,
                      engine_spec: fd.get("engine_spec") || null,
                      current_odometer: Number(fd.get("current_odometer")),
                      fuel_type: fd.get("fuel_type"),
                      transmission: fd.get("transmission"),
                      city: fd.get("city") || null,
                      purchase_price: fd.get("purchase_price") ? Number(fd.get("purchase_price")) : null,
                      purchase_date: fd.get("purchase_date") || null,
                      nickname: fd.get("nickname") || null,
                    },
              });
              selectedId = created.garage_vehicle.id;
              closeModal();
              showToast("Motorcycle added with smart maintenance reminders!", "success");
              loadGarage();
            } catch (err) {
              showToast(err.message, "error");
            }
          });
        });
      }
    );
  };

  const loadGarage = async () => {
    const root = document.getElementById("garage-root");
    try {
      const data = await apiRequest("/api/garage/vehicles");
      if (!data.vehicles.length) {
        root.innerHTML = renderEmptyState(
          "Your garage is empty",
          "Add a motorcycle you own or import any platform bike to track services, reminders, expenses, and documents.",
          `<button type="button" id="btn-empty-add-gv" class="btn btn-primary btn-sm">+ Add Motorcycle to Garage</button>`
        );
        root.querySelector("#btn-empty-add-gv")?.addEventListener("click", openAddVehicleModal);
        return;
      }
      if (!selectedId || !data.vehicles.some((v) => v.garage_vehicle.id === selectedId)) {
        selectedId = data.vehicles[0].garage_vehicle.id;
      }
      const active = data.vehicles.find((v) => v.garage_vehicle.id === selectedId);
      const gv = active.garage_vehicle;
      const veh = active.vehicle;
      const oc = active.ownership_cost;
      const hs = active.health_summary;
      const shareUrl = gv.share_token ? `${window.location.origin}/garage/shared/${gv.share_token}` : "";
      const visibleExpenses = showAllExpenses ? active.expenses : active.expenses.slice(0, 5);
      const bikeFee = state.publicSettings.inspection_fee_bike || 699;

      root.innerHTML = `
        <div class="flex-row section-block">
          ${data.vehicles
            .map((item) => {
              const g = item.garage_vehicle;
              const v = item.vehicle;
              const isAct = g.id === selectedId;
              return `<button type="button" class="btn ${isAct ? "btn-primary" : "btn-secondary"} btn-sm garage-tab" data-id="${g.id}">
                ${esc(g.nickname || `${v.year} ${v.make} ${v.model}`)}
              </button>`;
            })
            .join("")}
        </div>

        <div class="card section-block">
          <div class="flex-between">
            <div>
              <h2 class="h2">${esc(veh.year)} ${esc(veh.make)} ${esc(veh.model)} ${esc(veh.variant || "")}</h2>
              <p class="small-text muted tabular">
                Odometer: ${formatKm(gv.current_odometer)} • ${esc(veh.fuel_type)} • ${esc(veh.transmission)}
                ${veh.engine_spec ? ` • ${esc(veh.engine_spec)}` : ""}
                • Source: ${esc(gv.acquired_source)}
              </p>
              ${gv.notes ? `<p class="small-text muted" style="margin:4px 0 0;">${esc(gv.notes)}</p>` : ""}
            </div>
            <div class="flex-row">
              ${renderStatusBadge(hs.status)}
              <a href="/parts?garage_vehicle_id=${gv.id}" data-link class="btn btn-primary btn-sm">⚙ Compatible Parts</a>
              <button type="button" id="btn-book-gv-ppi" class="btn btn-secondary btn-sm">🔍 Book Checkup</button>
              <button type="button" id="btn-edit-gv" class="btn btn-secondary btn-sm">✎ Edit Bike</button>
              <button type="button" id="btn-del-gv" class="btn btn-ghost btn-sm" title="Remove from garage">🗑 Remove</button>
            </div>
          </div>

          <div class="kpi-grid" style="margin-top:14px;">
            <div class="kpi-card">
              <div class="kpi-label">Total Ownership Cost</div>
              <div class="kpi-value">${formatINR(oc.total_cost_of_ownership)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Services &amp; Parts</div>
              <div class="kpi-value">${formatINR(oc.service_total + oc.standalone_replacement_total)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Expenses Logged</div>
              <div class="kpi-value">${formatINR(oc.expense_total)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Reminders &amp; Doc Alerts</div>
              <div class="kpi-value">${hs.overdue_reminders + hs.due_soon_reminders + hs.expiring_or_expired_docs}</div>
            </div>
          </div>

          <div class="alert ${gv.share_enabled ? "alert-info" : ""} small-text flex-between" style="margin-top:14px;">
            ${gv.share_enabled && gv.share_token ? `
              <div>
                <strong>Sanitized Resale Summary Active:</strong>
                <a href="/garage/shared/${esc(gv.share_token)}" data-link>/garage/shared/${esc(gv.share_token)}</a>
                <span class="muted"> (Private RC/Insurance files &amp; contact info remain strictly hidden.)</span>
              </div>
              <div class="flex-row">
                <button type="button" id="btn-copy-share" class="btn btn-secondary btn-sm">📋 Copy Link</button>
                <button type="button" id="btn-share-summary" class="btn btn-ghost btn-sm">Disable</button>
              </div>
            ` : `
              <span class="muted">Generate a sanitized resale-preparation link showing verified service &amp; parts history without exposing private RC/insurance docs.</span>
              <button type="button" id="btn-share-summary" class="btn btn-secondary btn-sm">🔗 Enable Resale Summary</button>
            `}
          </div>
        </div>

        <div class="grid grid-2 section-block">
          <div class="card">
            <div class="card-header">
              <h3 class="h3">Chronological Service &amp; Repair History</h3>
              <button type="button" id="btn-add-service" class="btn btn-secondary btn-sm">+ Log Service</button>
            </div>
            <p class="small-text muted">Distinguishes <code>user_entered</code> vs <code>provider_verified</code> records.</p>
            ${active.services.length ? `
              <div class="stack">
                ${active.services
                  .map(
                    (s) => `
                  <div style="border-top:1px solid var(--border);padding-top:8px;">
                    <div class="flex-between">
                      <strong>${formatDate(s.service_date)} • ${esc(s.workshop_name)}</strong>
                      <div class="flex-row">
                        ${renderBadge(s.record_source === "provider_verified" ? "Provider Verified" : "User Entered", s.record_source === "provider_verified" ? "success" : "info", s.record_source === "provider_verified" ? "✓" : "✎")}
                        <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="services" data-id="${s.id}" title="Delete service record">✕</button>
                      </div>
                    </div>
                    <div class="small-text">${esc(s.work_performed)}</div>
                    <div class="small-text muted tabular">
                      ${formatKm(s.odometer_km)} • Cost: ${formatINR(s.total_cost)}
                      ${s.attachment_url ? ` • <a href="${esc(s.attachment_url)}" target="_blank">📎 Bill</a>` : ""}
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>` : `<p class="small-text muted">No service records logged yet.</p>`}
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="h3">Smart Maintenance Reminders</h3>
              <button type="button" id="btn-add-reminder" class="btn btn-secondary btn-sm">+ Add Reminder</button>
            </div>
            ${active.reminders.length ? `
              <div class="stack">
                ${active.reminders
                  .map(
                    (r) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                    <div>
                      <strong>${esc(r.title)}</strong>
                      <div class="small-text muted">
                        ${r.due_date ? `Due: ${formatDate(r.due_date)}` : ""}
                        ${r.due_odometer ? `• ${formatKm(r.due_odometer)}` : ""}
                        (${esc(r.source)})
                      </div>
                    </div>
                    <div class="flex-row">
                      ${renderStatusBadge(r.computed_status)}
                      ${r.computed_status !== "completed"
                        ? `<button type="button" class="btn btn-ghost btn-sm toggle-rem-btn" data-id="${r.id}" data-next="completed">Done</button>`
                        : `<button type="button" class="btn btn-ghost btn-sm toggle-rem-btn" data-id="${r.id}" data-next="upcoming">Reopen</button>`}
                      <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="reminders" data-id="${r.id}" title="Delete reminder">✕</button>
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>` : `<p class="small-text muted">No maintenance reminders yet.</p>`}
          </div>
        </div>

        <div class="grid grid-2 section-block">
          <div class="card">
            <div class="card-header">
              <h3 class="h3">Ownership Cost Breakdown &amp; Expenses</h3>
              <button type="button" id="btn-add-expense" class="btn btn-secondary btn-sm">+ Log Expense</button>
            </div>
            ${renderExpenseBarChartSvg(oc.expense_by_category)}
            <div class="stack" style="margin-top:10px;">
              ${visibleExpenses
                .map(
                  (e) => `
                <div class="flex-between small-text" style="border-top:1px solid var(--border);padding-top:6px;">
                  <span>
                    ${formatDate(e.expense_date)} • <strong>${esc(e.category)}</strong>
                    ${e.description ? ` — ${esc(e.description)}` : ""}
                    ${e.attachment_url ? ` <a href="${esc(e.attachment_url)}" target="_blank">[Receipt]</a>` : ""}
                  </span>
                  <div class="flex-row">
                    <strong class="tabular">${formatINR(e.amount)}</strong>
                    <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="expenses" data-id="${e.id}" title="Delete expense">✕</button>
                  </div>
                </div>`
                )
                .join("")}
            </div>
            ${active.expenses.length > 5 ? `
              <button type="button" id="btn-toggle-expenses" class="btn btn-ghost btn-sm" style="margin-top:8px;">
                ${showAllExpenses ? "Show Recent 5" : `Show All ${active.expenses.length} Expenses`}
              </button>` : ""}
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="h3">Documents &amp; Expiry Manager (Access-Controlled)</h3>
              <button type="button" id="btn-add-doc" class="btn btn-secondary btn-sm">+ Add Document</button>
            </div>
            <p class="small-text muted">RC, Insurance, PUC &amp; bills stay strictly private to your account.</p>
            ${active.documents.length ? `
              <div class="stack">
                ${active.documents
                  .map(
                    (doc) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:8px;">
                    <div>
                      <strong>[${esc(doc.doc_type.toUpperCase())}] ${esc(doc.title)}</strong>
                      <div class="small-text muted">Ref: ${esc(doc.doc_number_masked || "—")} • Expiry: ${formatDate(doc.expiry_date)}</div>
                    </div>
                    <div class="flex-row">
                      ${renderStatusBadge(doc.expiry_status)}
                      ${doc.file_url ? `<a href="${esc(doc.file_url)}" target="_blank" class="btn btn-ghost btn-sm">Open</a>` : ""}
                      <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="documents" data-id="${doc.id}" title="Delete document">✕</button>
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>` : `<p class="small-text muted">No documents stored yet.</p>`}

            <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;"/>
            <div class="card-header">
              <h3 class="h3">Parts Replacement Tracker</h3>
              <button type="button" id="btn-add-replacement" class="btn btn-secondary btn-sm">+ Log Part</button>
            </div>
            ${active.replacements.length ? `
              <div class="stack small-text">
                ${active.replacements
                  .map(
                    (rep) => `
                  <div class="flex-between" style="border-top:1px solid var(--border);padding-top:6px;">
                    <span>
                      ${formatDate(rep.replaced_date)} • <strong>${esc(rep.part_name)}</strong> (${esc(rep.part_type)})
                      ${rep.brand ? ` • ${esc(rep.brand)}` : ""}
                    </span>
                    <div class="flex-row">
                      <span class="tabular">${formatINR(rep.cost)}</span>
                      <button type="button" class="btn btn-ghost btn-sm del-rec-btn" data-kind="replacements" data-id="${rep.id}" title="Delete replacement">✕</button>
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>` : `<p class="small-text muted">No part replacements tracked yet.</p>`}
          </div>
        </div>
      `;

      root.querySelectorAll(".garage-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedId = Number(btn.dataset.id);
          showAllExpenses = false;
          loadGarage();
        });
      });

      document.getElementById("btn-toggle-expenses")?.addEventListener("click", () => {
        showAllExpenses = !showAllExpenses;
        loadGarage();
      });

      root.querySelectorAll(".toggle-rem-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          try {
            await apiRequest(`/api/garage/reminders/${btn.dataset.id}`, {
              method: "PATCH",
              body: { status: btn.dataset.next },
            });
            showToast(`Reminder marked ${btn.dataset.next}!`, "success");
            loadGarage();
          } catch (err) {
            showToast(err.message, "error");
          }
        });
      });

      root.querySelectorAll(".del-rec-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          try {
            await apiRequest(`/api/garage/${btn.dataset.kind}/${btn.dataset.id}`, { method: "DELETE" });
            showToast("Record deleted.", "info");
            loadGarage();
          } catch (err) {
            showToast(err.message, "error");
          }
        });
      });

      document.getElementById("btn-copy-share")?.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(shareUrl);
          showToast("Resale summary link copied!", "success");
        } catch {
          showToast(shareUrl, "info");
        }
      });

      document.getElementById("btn-share-summary").addEventListener("click", async () => {
        try {
          const res = await apiRequest(`/api/garage/vehicles/${gv.id}/share?enabled=${!gv.share_enabled}`, { method: "POST" });
          showToast(res.share_enabled ? "Resale summary sharing enabled." : "Sharing disabled.", "success");
          loadGarage();
        } catch (err) {
          showToast(err.message, "error");
        }
      });

      document.getElementById("btn-book-gv-ppi").addEventListener("click", () => {
        openModal(
          "Book Garage Diagnostic Inspection (PPI / PDI)",
          `
          <div class="alert alert-demo small-text" style="margin-bottom:12px;">
            <strong>Simulated Checkout:</strong> Standard fee ${formatINR(bikeFee)} (Comprehensive ${formatINR(Math.round(bikeFee * 1.4))}).
          </div>
          <form id="gv-ppi-form" class="form-grid">
            <div class="field">
              <label>Package</label>
              <select name="package_type">
                <option value="ppi_standard">PPI Standard (${formatINR(bikeFee)})</option>
                <option value="ppi_comprehensive">PPI Comprehensive (${formatINR(Math.round(bikeFee * 1.4))})</option>
              </select>
            </div>
            <div class="field"><label>Preferred Date</label><input name="preferred_date" type="date" required value="${new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10)}" /></div>
            <div class="field full"><label>Inspection Location</label><input name="location" required value="${esc(veh.city || state.user.city || "Pune")}" /></div>
            <div class="field"><label>Payment Method</label><select name="payment_method"><option value="simulated_upi">Simulated UPI</option><option value="simulated_card">Simulated Card</option><option value="simulated_netbanking">Simulated Netbanking</option></select></div>
            <div class="field full"><label>Focus Notes</label><textarea name="notes" placeholder="e.g. Pre-resale full health certification"></textarea></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Confirm Simulated Booking</button></div>
          </form>
          `,
          (m) => {
            const form = m.querySelector("#gv-ppi-form");
            form.addEventListener("submit", (e) => {
              e.preventDefault();
              withSubmitLock(form, async () => {
                const fd = new FormData(form);
                try {
                  const bk = await apiRequest("/api/inspections/bookings", {
                    method: "POST",
                    body: {
                      garage_vehicle_id: gv.id,
                      package_type: fd.get("package_type"),
                      preferred_date: fd.get("preferred_date"),
                      location: fd.get("location"),
                      payment_method: fd.get("payment_method"),
                      notes: fd.get("notes") || null,
                    },
                  });
                  closeModal();
                  showToast(`Inspection Booking #${bk.booking.id} created!`, "success");
                  window.appNavigate(`/inspections?booking=${bk.booking.id}`);
                } catch (err) {
                  showToast(err.message, "error");
                }
              });
            });
          }
        );
      });

      document.getElementById("btn-edit-gv").addEventListener("click", () => {
        openModal(
          "Edit Garage Motorcycle",
          `
          <form id="g-edit-form" class="form-grid">
            <div class="field"><label>Nickname</label><input name="nickname" value="${esc(gv.nickname || "")}" /></div>
            <div class="field"><label>Current Odometer (km)</label><input name="current_odometer" type="number" min="0" required value="${gv.current_odometer}" /></div>
            <div class="field"><label>Purchase Price (₹)</label><input name="purchase_price" type="number" min="0" value="${gv.purchase_price ?? ""}" /></div>
            <div class="field"><label>Purchase Date</label><input name="purchase_date" type="date" value="${esc(gv.purchase_date || "")}" /></div>
            <div class="field"><label>Color</label><input name="color" value="${esc(veh.color || "")}" /></div>
            <div class="field"><label>City</label><input name="city" value="${esc(veh.city || "")}" /></div>
            <div class="field full"><label>Notes</label><textarea name="notes">${esc(gv.notes || "")}</textarea></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Changes</button></div>
          </form>
          `,
          (m) => {
            const form = m.querySelector("#g-edit-form");
            form.addEventListener("submit", (e) => {
              e.preventDefault();
              withSubmitLock(form, async () => {
                const fd = new FormData(form);
                try {
                  await apiRequest(`/api/garage/vehicles/${gv.id}`, {
                    method: "PATCH",
                    body: {
                      nickname: fd.get("nickname") || null,
                      current_odometer: Number(fd.get("current_odometer")),
                      purchase_price: fd.get("purchase_price") ? Number(fd.get("purchase_price")) : null,
                      purchase_date: fd.get("purchase_date") || null,
                      color: fd.get("color") || null,
                      city: fd.get("city") || null,
                      notes: fd.get("notes") || null,
                    },
                  });
                  closeModal();
                  showToast("Garage vehicle updated!", "success");
                  loadGarage();
                } catch (err) {
                  showToast(err.message, "error");
                }
              });
            });
          }
        );
      });

      document.getElementById("btn-del-gv").addEventListener("click", () => {
        openModal(
          "Remove Motorcycle from Garage",
          `
          <p>Are you sure you want to remove <strong>${esc(veh.year)} ${esc(veh.make)} ${esc(veh.model)}</strong> and all its associated service, reminder, expense, and document entries from My Garage?</p>
          <div class="flex-row" style="margin-top:16px;">
            <button type="button" id="confirm-del-gv" class="btn btn-danger btn-sm">Yes, Remove Vehicle</button>
            <button type="button" id="cancel-del-gv" class="btn btn-ghost btn-sm">Cancel</button>
          </div>
          `,
          (m) => {
            m.querySelector("#cancel-del-gv").addEventListener("click", closeModal);
            m.querySelector("#confirm-del-gv").addEventListener("click", async () => {
              try {
                await apiRequest(`/api/garage/vehicles/${gv.id}`, { method: "DELETE" });
                selectedId = null;
                closeModal();
                showToast("Vehicle removed from garage.", "info");
                loadGarage();
              } catch (err) {
                showToast(err.message, "error");
              }
            });
          }
        );
      });

      document.getElementById("btn-add-service").addEventListener("click", () => {
        openModal("Log Service Record", `
          <form id="g-svc-form" class="form-grid">
            <div class="field"><label>Date</label><input name="service_date" type="date" required value="${new Date().toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${gv.current_odometer}"/></div>
            <div class="field"><label>Workshop Name</label><input name="workshop_name" required placeholder="e.g. Authorized Service / Local Garage"/></div>
            <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" required min="0" value="3500"/></div>
            <div class="field full"><label>Work Performed</label><textarea name="work_performed" required placeholder="Engine oil change, filter replacement, chain tension & brake cleaning"></textarea></div>
            <div class="field"><label>Replaced Part Name (optional)</label><input name="replaced_part_name" placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Part Type</label><select name="replaced_part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field full"><label>Service Bill Attachment (optional, private)</label><input id="svc-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Service Entry</button></div>
          </form>
        `, (m) => {
          const form = m.querySelector("#g-svc-form");
          form.addEventListener("submit", (e) => {
            e.preventDefault();
            withSubmitLock(form, async () => {
              const fd = new FormData(form);
              const fileEl = m.querySelector("#svc-file-input");
              try {
                let fid = null;
                if (fileEl.files && fileEl.files[0]) {
                  const up = await uploadFile(fileEl.files[0], "garage_doc", "garage_vehicle", gv.id);
                  fid = up.file.id;
                }
                await apiRequest(`/api/garage/vehicles/${gv.id}/services`, {
                  method: "POST",
                  body: {
                    service_date: fd.get("service_date"),
                    odometer_km: Number(fd.get("odometer_km")),
                    workshop_name: fd.get("workshop_name"),
                    work_performed: fd.get("work_performed"),
                    total_cost: Number(fd.get("total_cost")),
                    replaced_part_name: fd.get("replaced_part_name") || null,
                    replaced_part_type: fd.get("replaced_part_type"),
                    attachment_file_id: fid,
                  },
                });
                closeModal();
                showToast("Service entry saved!", "success");
                loadGarage();
              } catch (err) {
                showToast(err.message, "error");
              }
            });
          });
        });
      });

      document.getElementById("btn-add-expense").addEventListener("click", () => {
        openModal("Log Vehicle Expense", `
          <form id="g-exp-form" class="form-grid">
            <div class="field"><label>Date</label><input name="expense_date" type="date" required value="${new Date().toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Category</label><select name="category"><option value="fuel">Fuel</option><option value="repair">Repair</option><option value="maintenance">Maintenance</option><option value="insurance">Insurance</option><option value="accessory">Accessory</option><option value="tax_fee">Tax / Fee</option></select></div>
            <div class="field"><label>Amount (₹)</label><input name="amount" type="number" required min="1" value="1500"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" value="${gv.current_odometer}"/></div>
            <div class="field full"><label>Description</label><input name="description" placeholder="e.g. Full tank petrol / Insurance renewal"/></div>
            <div class="field full"><label>Receipt Attachment (optional, private)</label><input id="exp-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Expense</button></div>
          </form>
        `, (m) => {
          const form = m.querySelector("#g-exp-form");
          form.addEventListener("submit", (e) => {
            e.preventDefault();
            withSubmitLock(form, async () => {
              const fd = new FormData(form);
              const fileEl = m.querySelector("#exp-file-input");
              try {
                let fid = null;
                if (fileEl.files && fileEl.files[0]) {
                  const up = await uploadFile(fileEl.files[0], "garage_doc", "garage_vehicle", gv.id);
                  fid = up.file.id;
                }
                await apiRequest(`/api/garage/vehicles/${gv.id}/expenses`, {
                  method: "POST",
                  body: {
                    expense_date: fd.get("expense_date"),
                    category: fd.get("category"),
                    amount: Number(fd.get("amount")),
                    odometer_km: fd.get("odometer_km") ? Number(fd.get("odometer_km")) : null,
                    description: fd.get("description") || null,
                    attachment_file_id: fid,
                  },
                });
                closeModal();
                showToast("Expense logged!", "success");
                loadGarage();
              } catch (err) {
                showToast(err.message, "error");
              }
            });
          });
        });
      });

      document.getElementById("btn-add-reminder").addEventListener("click", () => {
        openModal("Add Maintenance Reminder", `
          <form id="g-rem-form" class="form-grid">
            <div class="field full"><label>Title</label><input name="title" required placeholder="e.g. Coolant Flush &amp; Chain Tension Check"/></div>
            <div class="field"><label>Category</label><input name="category" required value="maintenance"/></div>
            <div class="field"><label>Due Date</label><input name="due_date" type="date"/></div>
            <div class="field"><label>Due Odometer (km)</label><input name="due_odometer" type="number" value="${gv.current_odometer + 3500}"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Create Reminder</button></div>
          </form>
        `, (m) => {
          const form = m.querySelector("#g-rem-form");
          form.addEventListener("submit", (e) => {
            e.preventDefault();
            withSubmitLock(form, async () => {
              const fd = new FormData(form);
              try {
                await apiRequest(`/api/garage/vehicles/${gv.id}/reminders`, {
                  method: "POST",
                  body: {
                    title: fd.get("title"),
                    category: fd.get("category"),
                    due_date: fd.get("due_date") || null,
                    due_odometer: fd.get("due_odometer") ? Number(fd.get("due_odometer")) : null,
                  },
                });
                closeModal();
                showToast("Reminder added!", "success");
                loadGarage();
              } catch (err) {
                showToast(err.message, "error");
              }
            });
          });
        });
      });

      document.getElementById("btn-add-doc").addEventListener("click", () => {
        openModal("Upload Private Vehicle Document", `
          <form id="g-doc-form" class="form-grid">
            <div class="field"><label>Document Type</label><select name="doc_type"><option value="rc">RC</option><option value="insurance">Insurance</option><option value="puc">PUC</option><option value="service_bill">Service Bill</option><option value="warranty">Warranty</option></select></div>
            <div class="field"><label>Title</label><input name="title" required placeholder="e.g. Comprehensive Motor Policy"/></div>
            <div class="field"><label>Masked Ref #</label><input name="doc_number_masked" placeholder="e.g. POL-****-9921"/></div>
            <div class="field"><label>Expiry Date</label><input name="expiry_date" type="date"/></div>
            <div class="field full"><label>Attachment (PDF/JPG/PNG, strictly private)</label><input id="doc-file-input" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Document</button></div>
          </form>
        `, (m) => {
          const form = m.querySelector("#g-doc-form");
          form.addEventListener("submit", (e) => {
            e.preventDefault();
            withSubmitLock(form, async () => {
              const fd = new FormData(form);
              const fileEl = m.querySelector("#doc-file-input");
              try {
                let fid = null;
                if (fileEl.files && fileEl.files[0]) {
                  const up = await uploadFile(fileEl.files[0], "garage_doc", "garage_vehicle", gv.id);
                  fid = up.file.id;
                }
                await apiRequest(`/api/garage/vehicles/${gv.id}/documents`, {
                  method: "POST",
                  body: {
                    doc_type: fd.get("doc_type"),
                    title: fd.get("title"),
                    doc_number_masked: fd.get("doc_number_masked") || null,
                    expiry_date: fd.get("expiry_date") || null,
                    file_id: fid,
                  },
                });
                closeModal();
                showToast("Private document saved!", "success");
                loadGarage();
              } catch (err) {
                showToast(err.message, "error");
              }
            });
          });
        });
      });

      document.getElementById("btn-add-replacement").addEventListener("click", () => {
        openModal("Log Replaced Part", `
          <form id="g-rep-form" class="form-grid">
            <div class="field"><label>Part Name</label><input name="part_name" required placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Brand</label><input name="brand" placeholder="e.g. Brembo, OEM"/></div>
            <div class="field"><label>Part Type</label><select name="part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field"><label>Date</label><input name="replaced_date" type="date" required value="${new Date().toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${gv.current_odometer}"/></div>
            <div class="field"><label>Cost (₹)</label><input name="cost" type="number" required min="0" value="1800"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Replacement</button></div>
          </form>
        `, (m) => {
          const form = m.querySelector("#g-rep-form");
          form.addEventListener("submit", (e) => {
            e.preventDefault();
            withSubmitLock(form, async () => {
              const fd = new FormData(form);
              try {
                await apiRequest(`/api/garage/vehicles/${gv.id}/replacements`, {
                  method: "POST",
                  body: {
                    part_name: fd.get("part_name"),
                    brand: fd.get("brand") || null,
                    part_type: fd.get("part_type"),
                    replaced_date: fd.get("replaced_date"),
                    odometer_km: Number(fd.get("odometer_km")),
                    cost: Number(fd.get("cost")),
                  },
                });
                closeModal();
                showToast("Replacement logged!", "success");
                loadGarage();
              } catch (err) {
                showToast(err.message, "error");
              }
            });
          });
        });
      });
    } catch (err) {
      root.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
    }
  };

  document.getElementById("btn-add-garage-vehicle").addEventListener("click", openAddVehicleModal);
  await loadGarage();
}

export async function renderSharedGarageSummary(container, shareToken) {
  container.innerHTML = `<div class="state-box"><div class="spinner"></div><p>Loading shared resale summary...</p></div>`;
  try {
    const data = await apiRequest(`/api/garage/shared/${encodeURIComponent(shareToken)}`);
    const v = data.vehicle;
    container.innerHTML = `
      <div class="section-block">
        <h1 class="h1">Resale-Preparation Service Summary</h1>
        <p class="alert alert-info small-text">${esc(data.privacy_notice)}</p>
      </div>
      <div class="card section-block">
        <h2 class="h2">${esc(v.year)} ${esc(v.make)} ${esc(v.model)} ${esc(v.variant || "")} (${esc(v.category.toUpperCase())})</h2>
        <p class="muted">Current Odometer: ${formatKm(data.current_odometer)} • Fuel: ${esc(v.fuel_type)} • Transmission: ${esc(v.transmission)}</p>
      </div>
      <div class="grid grid-2">
        <div class="card">
          <h3 class="h3">Recorded Service History (${data.services.length})</h3>
          ${data.services
            .map(
              (s) => `
            <div style="border-top:1px solid var(--border);padding:8px 0;">
              <div class="flex-between">
                <strong>${formatDate(s.service_date)} • ${esc(s.workshop_name)}</strong>
                ${renderBadge(s.record_source === "provider_verified" ? "Provider Verified" : "User Entered", s.record_source === "provider_verified" ? "success" : "info", "•")}
              </div>
              <div class="small-text">${esc(s.work_performed)} (${formatKm(s.odometer_km)})</div>
            </div>`
            )
            .join("") || `<p class="small-text muted">No services logged.</p>`}
        </div>
        <div class="card">
          <h3 class="h3">Parts Replaced (${data.replacements.length})</h3>
          ${data.replacements
            .map(
              (r) => `
            <div style="border-top:1px solid var(--border);padding:8px 0;" class="small-text">
              <strong>${esc(r.part_name)}</strong> (${esc(r.part_type)}) — ${formatDate(r.replaced_date)} at ${formatKm(r.odometer_km)}
            </div>`
            )
            .join("") || `<p class="small-text muted">No part replacements logged.</p>`}
        </div>
      </div>
    `;
  } catch (err) {
    container.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
  }
}
