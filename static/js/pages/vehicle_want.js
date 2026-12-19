import { apiRequest, state, uploadFile } from "../api.js";
import {
  authReturnHref,
  esc,
  formatDate,
  formatINR,
  formatKm,
  renderBadge,
  renderVehicleCard,
  showToast,
  wireCompareButtons,
  wireFavoriteButtons,
  withSubmitLock,
} from "../components.js";

const EVAL_YEARS = Array.from({ length: 2026 - 2005 + 1 }, (_, i) => 2026 - i);

const EVAL_ODOMETER_OPTIONS = [
  { value: 500, label: "Up to 1,000 km (~500 km)" },
  { value: 2000, label: "1,000 – 3,000 km (~2,000 km)" },
  { value: 5000, label: "3,000 – 7,000 km (~5,000 km)" },
  { value: 8500, label: "7,000 – 10,000 km (~8,500 km)" },
  { value: 12500, label: "10,000 – 15,000 km (~12,500 km)" },
  { value: 18000, label: "15,000 – 20,000 km (~18,000 km)" },
  { value: 25000, label: "20,000 – 30,000 km (~25,000 km)" },
  { value: 35000, label: "30,000 – 45,000 km (~35,000 km)" },
  { value: 50000, label: "45,000 – 60,000 km (~50,000 km)" },
  { value: 75000, label: "60,000+ km (~75,000 km)" },
];

const EVAL_PRICE_OPTIONS = [
  75000, 100000, 125000, 150000, 175000, 200000, 245000, 275000, 300000,
  350000, 400000, 500000, 650000, 850000, 1000000, 1250000, 1500000,
  1800000, 2200000, 2600000, 3000000, 3500000, 5000000,
];

const EVAL_CITIES = [
  "Ahmedabad", "Bengaluru", "Chandigarh", "Chennai", "Delhi NCR",
  "Gurugram", "Hyderabad", "Jaipur", "Kochi", "Kolkata",
  "Mumbai", "New Delhi", "Pune", "Surat",
];

const FALLBACK_CATALOG_BY_CATEGORY = {
  bike: [
    { make: "Aprilia", model: "RS 457", variant: "Racing Stripes", asking_price: 410000 },
    { make: "BMW", model: "G 310 RR", variant: "Style Sport", asking_price: 295000 },
    { make: "Bajaj", model: "Pulsar NS200", variant: "ABS", asking_price: 102000 },
    { make: "Ducati", model: "Monster SP", variant: "Ohlins Edition", asking_price: 1590000 },
    { make: "Honda", model: "CB350", variant: "DLX Pro", asking_price: 179000 },
    { make: "KTM", model: "390 Duke", variant: "Gen-3 LC4c", asking_price: 288000 },
    { make: "KTM", model: "250 Duke", variant: "Gen-3 SOHC", asking_price: 226000 },
    { make: "Kawasaki", model: "Ninja ZX-6R", variant: "636 Supersport", asking_price: 1095000 },
    { make: "Royal Enfield", model: "Classic 350", variant: "Signals Marsh Grey", asking_price: 196000 },
    { make: "Royal Enfield", model: "Meteor 350", variant: "Supernova", asking_price: 182000 },
    { make: "Suzuki", model: "Gixxer SF 250", variant: "MotoGP Edition", asking_price: 186000 },
    { make: "TVS", model: "Apache RTR 160", variant: "4V Dual Disc", asking_price: 94000 },
    { make: "Triumph", model: "Speed 400", variant: "TR-Series", asking_price: 254000 },
    { make: "Yamaha", model: "R15 V4", variant: "MotoGP Edition", asking_price: 156000 },
  ],
};

function nearestOptionValue(values, target) {
  let best = values[0];
  let bestDist = Infinity;
  for (const val of values) {
    const dist = Math.abs(val - target);
    if (dist < bestDist) {
      bestDist = dist;
      best = val;
    }
  }
  return best;
}

function renderValuationResult(res, fee) {
  const val = res.valuation;
  const req = res.request;
  const isSaved = Boolean(res.saved && req?.id);
  const comparables = Array.isArray(val.comparables) ? val.comparables : [];

  return `
    <div class="card">
      <div class="flex-between">
        <div>
          <h2 class="h2">Indicative Valuation Result</h2>
          <p class="small-text muted" style="margin:2px 0 0;">
            ${esc(req.year)} ${esc(req.make)} ${esc(req.model)} ${esc(req.variant || "")}
          </p>
        </div>
        <div class="flex-row">
          ${isSaved ? renderBadge(`Saved #${req.id}`, "success", "✓") : renderBadge("Guest Preview", "warn", "◐")}
          ${renderBadge(`Confidence: ${val.confidence}`, val.confidence === "medium" ? "info" : "warn", "◐")}
        </div>
      </div>

      ${req.photo_url ? `
        <div style="margin:12px 0;">
          <img src="${esc(req.photo_url)}" alt="Uploaded motorcycle reference" style="max-height:170px;border-radius:8px;border:1px solid var(--border);object-fit:contain;background:var(--bg-deep);padding:4px;" />
        </div>` : ""}

      <div class="price-tag" style="font-size:1.55rem;margin:10px 0 6px;color:var(--accent-text);">
        ${formatINR(val.estimate_low)} – ${formatINR(val.estimate_high)}
      </div>
      <p class="small-text muted">
        Estimate Date: ${esc(val.estimate_date)} • Asking Price: ${formatINR(req.asking_price)} • Odometer: ${formatKm(req.odometer_km)}
      </p>

      ${val.asking_assessment ? `<p class="alert alert-info small-text" style="margin:10px 0;">${esc(val.asking_assessment)}</p>` : ""}

      <p class="small-text"><strong>Data Basis (${val.comparables_count ?? comparables.length} comparables):</strong> ${esc(val.data_basis)}</p>

      ${comparables.length ? `
        <div class="table-wrap" style="margin:10px 0 12px;">
          <table>
            <thead>
              <tr>
                <th>Comparable Bike</th>
                <th>Year</th>
                <th>Odometer</th>
                <th>Price</th>
                <th>Source</th>
              </tr>
            </thead>
            <tbody>
              ${comparables
                .map(
                  (c) => `
                <tr>
                  <td>${c.listing_id ? `<a href="/listings/${c.listing_id}" data-link><strong>${esc(c.make)} ${esc(c.model)}</strong></a>` : `${esc(c.make)} ${esc(c.model)}`}</td>
                  <td class="tabular">${esc(c.year)}</td>
                  <td class="tabular">${formatKm(c.odometer_km)}</td>
                  <td class="tabular"><strong>${formatINR(c.price)}</strong></td>
                  <td class="small-text muted">${esc(String(c.source || "").replaceAll("_", " "))}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>` : ""}

      <p class="small-text"><strong>Missing / Unverified Factors:</strong></p>
      <ul class="small-text muted" style="padding-left:18px;margin-bottom:10px;">
        ${(val.missing_info || []).map((m) => `<li>${esc(m)}</li>`).join("")}
      </ul>
      <div class="alert alert-warn small-text">${esc(val.limitations)}</div>

      <div style="border-top:1px solid var(--border);margin-top:14px;padding-top:14px;">
        ${isSaved ? `
          <div class="form-grid" style="margin-bottom:10px;">
            <div class="field">
              <label for="vw-ppi-pkg">PPI Package</label>
              <select id="vw-ppi-pkg">
                <option value="ppi_standard">PPI Standard (${formatINR(fee)})</option>
                <option value="ppi_comprehensive">PPI Comprehensive (${formatINR(Math.round(fee * 1.4))})</option>
              </select>
            </div>
            <div class="field">
              <label for="vw-ppi-date">Preferred Date</label>
              <input id="vw-ppi-date" type="date" value="${new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10)}" />
            </div>
          </div>
          <div class="flex-row">
            <button type="button" id="vw-book-ppi-btn" class="btn btn-primary btn-sm">🔍 Book PPI Inspection</button>
            <a href="/bikes?make=${encodeURIComponent(req.make)}" data-link class="btn btn-secondary btn-sm">Browse Similar Bikes</a>
            <a href="/parts?vehicle_category=bike&make=${encodeURIComponent(req.make)}&model=${encodeURIComponent(req.model)}&year=${encodeURIComponent(req.year)}" data-link class="btn btn-ghost btn-sm">Check Parts</a>
          </div>
        ` : `
          <div class="flex-row">
            <a href="${esc(authReturnHref())}" data-link class="btn btn-primary btn-sm">Sign In to Save &amp; Book PPI →</a>
            <a href="/bikes?make=${encodeURIComponent(req.make)}" data-link class="btn btn-secondary btn-sm">Browse Similar Bikes</a>
          </div>
        `}
      </div>
    </div>

    ${res.similar_listings?.length ? `
      <div class="card">
        <h3 class="h3">Similar Platform Motorcycles</h3>
        <div id="vw-similar-grid" class="similar-bikes-grid" style="padding-top:12px;">
          ${res.similar_listings.map(renderVehicleCard).join("")}
        </div>
      </div>` : ""}
  `;
}

export async function renderVehicleWant(container) {
  container.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> External Motorcycle Evaluation</span>
        <h1 class="h1" style="margin-top:10px;">Evaluate a Bike</h1>
        <p class="muted">
          Found a motorcycle offline or on another portal? Enter its details to get an <strong>indicative estimate range</strong>
          (not a certified valuation), inspect real comparable bikes, or book an independent PPI/PDI inspection.
        </p>
      </div>
      <a href="/bikes" data-link class="btn btn-secondary btn-sm">Browse Platform Bikes</a>
    </div>

    <div class="grid grid-2 section-block" style="align-items:start;">
      <form id="vehicle-want-form" class="card form-grid">
        <h2 class="h2 full">External Motorcycle Details</h2>
        <div class="field">
          <label for="vw-cat">Category</label>
          <select id="vw-cat" name="category" required>
            <option value="bike" selected>Motorcycle (2-Wheeler)</option>
          </select>
        </div>
        <div class="field">
          <label for="vw-year">Year</label>
          <select id="vw-year" name="year" required>
            ${EVAL_YEARS.map((y) => `<option value="${y}" ${y === 2022 ? "selected" : ""}>${y}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="vw-make">Make</label>
          <select id="vw-make" name="make" required></select>
        </div>
        <div class="field">
          <label for="vw-model">Model</label>
          <select id="vw-model" name="model" required></select>
        </div>
        <div class="field">
          <label for="vw-variant">Variant (optional)</label>
          <select id="vw-variant" name="variant">
            <option value="">-- Any / Standard Variant --</option>
          </select>
        </div>
        <div class="field">
          <label for="vw-km">Odometer (km)</label>
          <select id="vw-km" name="odometer_km" required>
            ${EVAL_ODOMETER_OPTIONS.map((opt) => `<option value="${opt.value}" ${opt.value === 8500 ? "selected" : ""}>${esc(opt.label)}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label for="vw-price">Seller Asking Price (₹)</label>
          <select id="vw-price" name="asking_price" required>
            ${EVAL_PRICE_OPTIONS.map((amt, idx) => {
              const label = idx === 0
                ? `Under ₹1,00,000 (~${formatINR(amt)})`
                : idx === EVAL_PRICE_OPTIONS.length - 1
                  ? `${formatINR(amt)}+`
                  : formatINR(amt);
              return `<option value="${amt}" ${amt === 245000 ? "selected" : ""}>${esc(label)}</option>`;
            }).join("")}
          </select>
        </div>
        <div class="field">
          <label for="vw-loc">City / Location</label>
          <select id="vw-loc" name="location" required></select>
        </div>
        <div class="field full">
          <label for="vw-photo">Optional Reference Photo (JPEG/PNG/WEBP${state.user ? "" : " — sign in to attach"})</label>
          <input id="vw-photo" type="file" accept="image/jpeg,image/png,image/webp" ${state.user ? "" : "disabled"} />
        </div>
        <div class="field full">
          <label for="vw-notes">Notes</label>
          <textarea id="vw-notes" name="notes" placeholder="Condition notes, known service history, or seller claims"></textarea>
        </div>
        <div class="field full">
          <label style="display:flex;align-items:center;gap:8px;font-weight:500;">
            <input type="checkbox" id="vw-consent" name="seller_contact_consent" style="width:auto;" />
            I have consent to provide seller appointment/contact note for PPI scheduling
          </label>
        </div>
        <div class="field full hidden" id="vw-contact-wrap">
          <label for="vw-contact">Seller Appointment / Contact Note (stored only with consent)</label>
          <input id="vw-contact" name="seller_contact_note" placeholder="Preferred call window or dealership branch" />
        </div>
        <div class="field full">
          <button type="submit" class="btn btn-primary">
            ${state.user ? "Generate &amp; Save Indicative Estimate" : "Preview Indicative Estimate"}
          </button>
        </div>
      </form>

      <div class="stack">
        <div id="vw-result-box" class="stack">
          <div class="card">
            <h2 class="h2">How Indicative Valuation Works</h2>
            <p class="small-text muted">
              The estimator matches your target motorcycle against approved platform listings and synthetic academic reference points,
              adjusting transparently for age and odometer mileage. Missing condition/document details are flagged explicitly.
            </p>
            ${!state.user ? `
              <div class="alert alert-info small-text" style="margin-top:8px;">
                Visitors can preview instant estimates immediately. <a href="${esc(authReturnHref())}" data-link><strong>Sign in</strong></a> to save evaluations and convert any request into a PPI booking.
              </div>` : ""}
          </div>
        </div>

        <div id="vw-history-box" class="card">
          <div class="flex-between" style="margin-bottom:8px;">
            <h3 class="h3" style="margin:0;">Your Saved Evaluations</h3>
            ${!state.user ? `<a href="${esc(authReturnHref())}" data-link class="btn btn-ghost btn-sm">Sign In</a>` : ""}
          </div>
          <div id="vw-history-list" class="small-text muted">
            ${state.user ? "Loading saved evaluations..." : "Sign in to save evaluations and revisit them anytime."}
          </div>
        </div>
      </div>
    </div>
  `;

  // Populate cascading dropdown selections (Category -> Make -> Model -> Variant, plus Cities & Suggested Price)
  const catSelect = document.getElementById("vw-cat");
  const makeSelect = document.getElementById("vw-make");
  const modelSelect = document.getElementById("vw-model");
  const variantSelect = document.getElementById("vw-variant");
  const priceSelect = document.getElementById("vw-price");
  const locSelect = document.getElementById("vw-loc");
  let catalogEntries = [];
  let priceTouched = false;
  let catalogSeq = 0;

  priceSelect.addEventListener("change", () => {
    priceTouched = true;
  });

  const syncCities = (extraCities = []) => {
    const preferred = locSelect.value || state.user?.city || "Pune";
    const citySet = new Set([...EVAL_CITIES, ...extraCities.filter(Boolean)]);
    if (preferred) citySet.add(preferred);
    const sorted = [...citySet].sort((a, b) => a.localeCompare(b));
    locSelect.innerHTML = sorted.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    locSelect.value = citySet.has(preferred) ? preferred : (sorted[0] || "Pune");
  };

  const suggestPriceForSelection = () => {
    if (priceTouched) return;
    const mk = makeSelect.value;
    const md = modelSelect.value;
    const match = catalogEntries.find(
      (entry) => entry.make === mk && entry.model === md && Number(entry.asking_price) > 0
    );
    if (match) {
      priceSelect.value = String(nearestOptionValue(EVAL_PRICE_OPTIONS, Number(match.asking_price)));
    }
  };

  const syncVariants = () => {
    const prevVariant = variantSelect.value;
    const mk = makeSelect.value;
    const md = modelSelect.value;
    const variants = [
      ...new Set(
        catalogEntries
          .filter((e) => e.make === mk && e.model === md && e.variant)
          .map((e) => String(e.variant).trim())
      ),
    ].sort((a, b) => a.localeCompare(b));

    variantSelect.innerHTML = [
      `<option value="">-- Any / Standard Variant --</option>`,
      ...variants.map((vr) => `<option value="${esc(vr)}">${esc(vr)}</option>`),
    ].join("");
    variantSelect.value = variants.includes(prevVariant) ? prevVariant : "";
  };

  const syncModels = () => {
    const prevModel = modelSelect.value;
    const mk = makeSelect.value;
    const models = [
      ...new Set(catalogEntries.filter((e) => e.make === mk).map((e) => e.model)),
    ].sort((a, b) => a.localeCompare(b));

    modelSelect.innerHTML = models.map((md) => `<option value="${esc(md)}">${esc(md)}</option>`).join("");
    if (models.includes(prevModel)) {
      modelSelect.value = prevModel;
    } else if (mk === "KTM" && models.includes("390 Duke")) {
      modelSelect.value = "390 Duke";
    } else if (models.length) {
      modelSelect.value = models[0];
    }
    syncVariants();
    suggestPriceForSelection();
  };

  const syncMakes = () => {
    const prevMake = makeSelect.value;
    const makes = [...new Set(catalogEntries.map((e) => e.make))].sort((a, b) => a.localeCompare(b));
    makeSelect.innerHTML = makes.map((m) => `<option value="${esc(m)}">${esc(m)}</option>`).join("");
    if (makes.includes(prevMake)) {
      makeSelect.value = prevMake;
    } else if (makes.includes("KTM")) {
      makeSelect.value = "KTM";
    } else if (makes.length) {
      makeSelect.value = makes[0];
    }
    syncModels();
  };

  const loadCatalogForCategory = async (category) => {
    const seq = ++catalogSeq;
    const fallback = FALLBACK_CATALOG_BY_CATEGORY[category] || FALLBACK_CATALOG_BY_CATEGORY.bike;
    catalogEntries = [...fallback];
    syncMakes();

    try {
      const data = await apiRequest(`/api/listings?category=${encodeURIComponent(category)}&page_size=100`);
      if (seq !== catalogSeq || !container.isConnected) return;
      const live = (data.items || []).map((i) => ({
        make: i.vehicle.make,
        model: i.vehicle.model,
        variant: i.vehicle.variant || "",
        asking_price: Number(i.asking_price) || 0,
        city: i.vehicle.city || "",
      }));
      const mergedMap = new Map();
      [...live, ...fallback].forEach((row) => {
        const key = `${row.make.toLowerCase()}|${row.model.toLowerCase()}|${String(row.variant || "").toLowerCase()}`;
        if (!mergedMap.has(key)) mergedMap.set(key, row);
      });
      catalogEntries = [...mergedMap.values()];
      syncCities(live.map((r) => r.city));
      syncMakes();
    } catch {
      // Fallback catalog already populates Make/Model/Variant selects cleanly
    }
  };

  syncCities();
  loadCatalogForCategory(catSelect.value);
  catSelect.addEventListener("change", () => {
    priceTouched = false;
    loadCatalogForCategory(catSelect.value);
  });
  makeSelect.addEventListener("change", syncModels);
  modelSelect.addEventListener("change", () => {
    syncVariants();
    suggestPriceForSelection();
  });

  const consentBox = document.getElementById("vw-consent");
  const contactWrap = document.getElementById("vw-contact-wrap");
  consentBox.addEventListener("change", () => {
    contactWrap.classList.toggle("hidden", !consentBox.checked);
  });

  const bindResultActions = (req) => {
    const simGrid = document.getElementById("vw-similar-grid");
    if (simGrid) {
      wireFavoriteButtons(simGrid);
      wireCompareButtons(simGrid);
    }
    const bookBtn = document.getElementById("vw-book-ppi-btn");
    if (bookBtn && req?.id) {
      bookBtn.addEventListener("click", () => {
        withSubmitLock(bookBtn, async () => {
          try {
            const pkg = document.getElementById("vw-ppi-pkg")?.value || "ppi_standard";
            const prefDate = document.getElementById("vw-ppi-date")?.value || new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10);
            const bk = await apiRequest("/api/inspections/bookings", {
              method: "POST",
              body: {
                vehicle_request_id: req.id,
                package_type: pkg,
                preferred_date: prefDate,
                location: req.location,
                notes: `External vehicle evaluation #${req.id}: ${req.year} ${req.make} ${req.model}`,
                payment_method: "simulated_upi",
              },
            });
            showToast(`Simulated PPI Booking #${bk.booking.id} created!`, "success");
            window.appNavigate(`/inspections?booking=${bk.booking.id}`);
          } catch (err) {
            showToast(err.message, "error");
          }
        });
      });
    }
  };

  const displayEvaluation = (res) => {
    const resultBox = document.getElementById("vw-result-box");
    const fee = state.publicSettings.inspection_fee_bike;
    resultBox.innerHTML = renderValuationResult(res, fee);
    bindResultActions(res.request);
  };

  const loadHistory = async () => {
    if (!state.user) return;
    const list = document.getElementById("vw-history-list");
    try {
      const data = await apiRequest("/api/vehicle-want");
      if (!data.requests.length) {
        list.textContent = "No saved evaluations yet. Submit the form to generate one.";
        return;
      }
      list.innerHTML = data.requests
        .map(
          (r) => `
          <div style="border-top:1px solid var(--border);padding:10px 0;" class="flex-between">
            <div>
              <strong>${esc(r.year)} ${esc(r.make)} ${esc(r.model)}</strong> — Asking ${formatINR(r.asking_price)}
              <div class="small-text muted">
                Indicative: ${formatINR(r.estimate_low)} – ${formatINR(r.estimate_high)} (${formatDate(r.estimate_date)})
              </div>
              <div style="margin-top:4px;">${renderBadge(r.status.replaceAll("_", " "), r.status === "inspection_requested" ? "success" : "info", "•")}</div>
            </div>
            <div class="flex-row">
              <button type="button" class="btn btn-secondary btn-sm vw-view-btn" data-id="${r.id}">Open</button>
              <button type="button" class="btn btn-ghost btn-sm vw-del-btn" data-id="${r.id}" title="Delete evaluation">✕</button>
            </div>
          </div>`
        )
        .join("");

      list.querySelectorAll(".vw-view-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          try {
            const detail = await apiRequest(`/api/vehicle-want/${btn.dataset.id}`);
            displayEvaluation(detail);
          } catch (err) {
            showToast(err.message, "error");
          }
        });
      });
      list.querySelectorAll(".vw-del-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          try {
            await apiRequest(`/api/vehicle-want/${btn.dataset.id}`, { method: "DELETE" });
            showToast("Evaluation removed.", "info");
            loadHistory();
          } catch (err) {
            showToast(err.message, "error");
          }
        });
      });
    } catch {
      list.textContent = "Unable to load evaluation history.";
    }
  };
  await loadHistory();

  const form = document.getElementById("vehicle-want-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    withSubmitLock(form, async () => {
      const fd = new FormData(form);
      const body = {
        category: fd.get("category"),
        make: fd.get("make"),
        model: fd.get("model"),
        variant: fd.get("variant") || null,
        year: Number(fd.get("year")),
        odometer_km: Number(fd.get("odometer_km")),
        asking_price: Number(fd.get("asking_price")),
        location: fd.get("location"),
        notes: fd.get("notes") || null,
        seller_contact_consent: consentBox.checked,
        seller_contact_note: fd.get("seller_contact_note") || null,
        photo_file_id: null,
      };
      try {
        if (!state.user) {
          const previewRes = await apiRequest("/api/vehicle-want/preview", { method: "POST", body });
          displayEvaluation(previewRes);
          showToast("Indicative valuation preview generated!", "success");
          return;
        }
        const fileInput = document.getElementById("vw-photo");
        if (fileInput.files && fileInput.files[0]) {
          const up = await uploadFile(fileInput.files[0], "private_doc", "vehicle_request");
          body.photo_file_id = up.file.id;
        }
        const res = await apiRequest("/api/vehicle-want", { method: "POST", body });
        displayEvaluation(res);
        showToast("Evaluation saved!", "success");
        loadHistory();
      } catch (err) {
        showToast(err.message, "error");
      }
    });
  });
}
