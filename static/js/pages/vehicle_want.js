import { apiRequest, state, uploadFile } from "../api.js";
import { esc, formatDate, formatINR, formatKm, renderBadge, renderVehicleCard, showToast, wireFavoriteButtons } from "../components.js";

export async function renderVehicleWant(container) {
  container.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> External Vehicle Evaluation</span>
        <h1 class="h1" style="margin-top:10px;">Vehicle I Want</h1>
        <p class="muted">
          Found a car or bike offline or on another portal? Enter its details to get an <strong>indicative estimate range</strong>
          (not a certified valuation), view comparable platform listings, or book an independent PPI/PDI inspection.
        </p>
      </div>
    </div>

    <div class="grid grid-2 section-block">
      <form id="vehicle-want-form" class="card form-grid">
        <h2 class="h2 full">External Vehicle Details</h2>
        <div class="field">
          <label for="vw-cat">Category</label>
          <select id="vw-cat" name="category">
            <option value="car">Car</option>
            <option value="bike">Bike</option>
          </select>
        </div>
        <div class="field">
          <label for="vw-year">Year</label>
          <input id="vw-year" name="year" type="number" min="1980" max="2027" value="2020" required />
        </div>
        <div class="field">
          <label for="vw-make">Make</label>
          <input id="vw-make" name="make" required placeholder="e.g. Hyundai, Royal Enfield" />
        </div>
        <div class="field">
          <label for="vw-model">Model</label>
          <input id="vw-model" name="model" required placeholder="e.g. i20, Classic 350" />
        </div>
        <div class="field">
          <label for="vw-variant">Variant (optional)</label>
          <input id="vw-variant" name="variant" placeholder="e.g. Sportz, Signals" />
        </div>
        <div class="field">
          <label for="vw-km">Odometer (km)</label>
          <input id="vw-km" name="odometer_km" type="number" min="0" value="35000" required />
        </div>
        <div class="field">
          <label for="vw-price">Seller Asking Price (₹)</label>
          <input id="vw-price" name="asking_price" type="number" min="1000" value="650000" required />
        </div>
        <div class="field">
          <label for="vw-loc">City / Location</label>
          <input id="vw-loc" name="location" required placeholder="e.g. Pune" />
        </div>
        <div class="field full">
          <label for="vw-photo">Optional Reference Photo (JPEG/PNG/WEBP)</label>
          <input id="vw-photo" type="file" accept="image/jpeg,image/png,image/webp" />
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
          <button type="submit" class="btn btn-primary">Generate Indicative Estimate</button>
        </div>
      </form>

      <div id="vw-result-panel" class="stack">
        <div class="card">
          <h2 class="h2">How Indicative Valuation Works</h2>
          <p class="small-text muted">
            The prototype compares your target vehicle against approved platform listings and a documented synthetic reference dataset,
            adjusting transparently for age and odometer mileage. Missing condition/document details are always flagged explicitly.
          </p>
        </div>
        <div id="vw-history-box" class="card">
          <h3 class="h3">Your Recent Evaluations</h3>
          <div id="vw-history-list" class="small-text muted">Sign in to view saved evaluations.</div>
        </div>
      </div>
    </div>
  `;

  const consentBox = document.getElementById("vw-consent");
  const contactWrap = document.getElementById("vw-contact-wrap");
  consentBox.addEventListener("change", () => {
    contactWrap.classList.toggle("hidden", !consentBox.checked);
  });

  const loadHistory = async () => {
    if (!state.user) return;
    try {
      const data = await apiRequest("/api/vehicle-want");
      const list = document.getElementById("vw-history-list");
      if (!data.requests.length) {
        list.textContent = "No evaluations submitted yet.";
        return;
      }
      list.innerHTML = data.requests
        .slice(0, 5)
        .map(
          (r) => `
          <div style="border-top:1px solid var(--border);padding:8px 0;">
            <strong>${esc(r.year)} ${esc(r.make)} ${esc(r.model)}</strong> — Asking ${formatINR(r.asking_price)}<br/>
            Indicative: ${formatINR(r.estimate_low)} – ${formatINR(r.estimate_high)} (${formatDate(r.estimate_date)})
            ${renderBadge(r.status, "info", "•")}
          </div>`
        )
        .join("");
    } catch {
      // ignore
    }
  };
  await loadHistory();

  document.getElementById("vehicle-want-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!state.user) {
      showToast("Please sign in first to evaluate and save your request.", "error");
      window.appNavigate("/account");
      return;
    }
    const fd = new FormData(e.target);
    let photoId = null;
    const fileInput = document.getElementById("vw-photo");
    try {
      if (fileInput.files && fileInput.files[0]) {
        const up = await uploadFile(fileInput.files[0], "private_doc", "vehicle_request");
        photoId = up.file.id;
      }
      const res = await apiRequest("/api/vehicle-want", {
        method: "POST",
        body: {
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
          photo_file_id: photoId,
        },
      });
      const val = res.valuation;
      const req = res.request;
      const panel = document.getElementById("vw-result-panel");
      const fee = req.category === "bike" ? state.publicSettings.inspection_fee_bike : state.publicSettings.inspection_fee_car;
      panel.innerHTML = `
        <div class="card">
          <div class="flex-between">
            <h2 class="h2">Indicative Valuation Result</h2>
            ${renderBadge(`Confidence: ${val.confidence}`, val.confidence === "medium" ? "info" : "warn", "◐")}
          </div>
          <div class="price-tag" style="font-size:1.5rem;margin:6px 0;">
            ${formatINR(val.estimate_low)} – ${formatINR(val.estimate_high)}
          </div>
          <p class="small-text muted">Estimate Date: ${esc(val.estimate_date)} • Asking Price: ${formatINR(req.asking_price)} (${formatKm(req.odometer_km)})</p>
          ${val.asking_assessment ? `<p class="alert alert-info">${esc(val.asking_assessment)}</p>` : ""}
          <p class="small-text"><strong>Data Basis:</strong> ${esc(val.data_basis)}</p>
          <p class="small-text"><strong>Missing / Unverified Factors:</strong></p>
          <ul class="small-text muted" style="padding-left:18px;">
            ${val.missing_info.map((m) => `<li>${esc(m)}</li>`).join("")}
          </ul>
          <div class="alert alert-warn small-text">${esc(val.limitations)}</div>
          <div class="flex-row" style="margin-top:12px;">
            <button type="button" id="vw-book-ppi-btn" class="btn btn-primary">🔍 Request PPI/PDI Inspection (${formatINR(fee)})</button>
            <a href="/${req.category === "bike" ? "bikes" : "cars"}?make=${encodeURIComponent(req.make)}" data-link class="btn btn-secondary">Browse Similar Listings</a>
          </div>
        </div>
        ${res.similar_listings.length ? `
          <div class="card">
            <h3 class="h3">Similar Platform Listings</h3>
            <div id="vw-similar-grid" class="other-grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));padding-top:72px;">${res.similar_listings.map(renderVehicleCard).join("")}</div>
          </div>` : ""}
      `;
      wireFavoriteButtons(document.getElementById("vw-similar-grid"));
      document.getElementById("vw-book-ppi-btn").addEventListener("click", async () => {
        try {
          const bk = await apiRequest("/api/inspections/bookings", {
            method: "POST",
            body: {
              vehicle_request_id: req.id,
              package_type: "ppi_standard",
              preferred_date: new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10),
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
    } catch (err) {
      showToast(err.message, "error");
    }
  });
}
