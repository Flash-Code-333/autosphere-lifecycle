import { apiRequest, state } from "../api.js";
import {
  closeModal,
  esc,
  formatDate,
  formatINR,
  formatKm,
  openModal,
  renderBadge,
  renderEmptyState,
  renderTrustBadges,
  renderVehicleCard,
  showToast,
  vehiclePlaceholderSvg,
} from "../components.js";

export async function renderMarketplace(container, category) {
  const title = category === "bike" ? "Used Bikes & Motorcycles" : "Used Cars Marketplace";
  const urlParams = new URLSearchParams(window.location.search);

  container.innerHTML = `
    <div class="flex-between section-block">
      <div>
        <h1 class="h1">${esc(title)}</h1>
        <p class="muted">Filter by make, model, budget, year, kilometres, fuel, transmission, and location.</p>
      </div>
      <div class="flex-row">
        <a href="/vehicle-want" data-link class="btn btn-secondary">Found a ${category} elsewhere? Evaluate it</a>
      </div>
    </div>

    <form id="market-filter-form" class="card section-block">
      <div class="form-grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));">
        <div class="field">
          <label for="f-q">Keyword</label>
          <input id="f-q" name="q" value="${esc(urlParams.get("q") || "")}" placeholder="e.g. Swift, Classic 350" />
        </div>
        <div class="field">
          <label for="f-make">Make</label>
          <input id="f-make" name="make" value="${esc(urlParams.get("make") || "")}" placeholder="e.g. Hyundai, Honda" />
        </div>
        <div class="field">
          <label for="f-min-price">Min Price (₹)</label>
          <input id="f-min-price" name="min_price" type="number" min="0" value="${esc(urlParams.get("min_price") || "")}" />
        </div>
        <div class="field">
          <label for="f-max-price">Max Price (₹)</label>
          <input id="f-max-price" name="max_price" type="number" min="0" value="${esc(urlParams.get("max_price") || "")}" />
        </div>
        <div class="field">
          <label for="f-min-year">Min Year</label>
          <input id="f-min-year" name="min_year" type="number" min="1980" max="2027" value="${esc(urlParams.get("min_year") || "")}" />
        </div>
        <div class="field">
          <label for="f-max-km">Max Km</label>
          <input id="f-max-km" name="max_km" type="number" min="0" value="${esc(urlParams.get("max_km") || "")}" />
        </div>
        <div class="field">
          <label for="f-fuel">Fuel</label>
          <select id="f-fuel" name="fuel_type">
            <option value="">Any Fuel</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="CNG">CNG</option>
            <option value="Electric">Electric</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>
        <div class="field">
          <label for="f-trans">Transmission</label>
          <select id="f-trans" name="transmission">
            <option value="">Any</option>
            <option value="Manual">Manual</option>
            <option value="Automatic">Automatic</option>
            <option value="CVT">CVT</option>
            <option value="AMT">AMT</option>
          </select>
        </div>
        <div class="field">
          <label for="f-location">City / State</label>
          <input id="f-location" name="location" placeholder="e.g. Pune, Bengaluru" />
        </div>
        <div class="field">
          <label for="f-sort">Sort</label>
          <select id="f-sort" name="sort">
            <option value="newest">Featured / Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="year_desc">Newest Model Year</option>
            <option value="km_asc">Lowest Odometer</option>
          </select>
        </div>
      </div>
      <div class="flex-row" style="margin-top:12px;">
        <button type="submit" class="btn btn-primary btn-sm">Apply Filters</button>
        <button type="button" id="reset-filters-btn" class="btn btn-ghost btn-sm">Reset</button>
      </div>
    </form>

    <div id="market-results" class="grid grid-3">
      <div class="state-box"><div class="spinner"></div><p>Loading ${esc(category)}s...</p></div>
    </div>
  `;

  const form = document.getElementById("market-filter-form");
  const load = async () => {
    const resEl = document.getElementById("market-results");
    const fd = new FormData(form);
    const qs = new URLSearchParams({ category, page_size: "24" });
    for (const [k, v] of fd.entries()) {
      if (String(v).trim()) qs.set(k, String(v).trim());
    }
    try {
      const data = await apiRequest(`/api/listings?${qs.toString()}`);
      if (!data.items.length) {
        resEl.innerHTML = renderEmptyState("No matching vehicles found", "Try broadening your price, year, or location filters.");
        return;
      }
      resEl.innerHTML = data.items.map(renderVehicleCard).join("");
    } catch (err) {
      resEl.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
    }
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    load();
  });
  document.getElementById("reset-filters-btn").addEventListener("click", () => {
    form.reset();
    load();
  });
  await load();
}

export async function renderListingDetail(container, listingId) {
  container.innerHTML = `<div class="state-box"><div class="spinner"></div><p>Loading vehicle details...</p></div>`;
  try {
    const data = await apiRequest(`/api/listings/${listingId}`);
    const item = data.listing;
    const v = item.vehicle;
    const fee = v.category === "bike" ? state.publicSettings.inspection_fee_bike : state.publicSettings.inspection_fee_car;

    const galleryHtml = item.gallery && item.gallery.length
      ? `<div class="grid grid-2">${item.gallery.map((g) => `<img src="${esc(g.url)}" alt="Vehicle photo" style="width:100%;max-height:280px;object-fit:cover;border-radius:8px;border:1px solid var(--border);" />`).join("")}</div>`
      : `<div class="card" style="text-align:center;padding:32px;">${vehiclePlaceholderSvg(v.category)}<p class="small-text muted">No photos uploaded for this listing.</p></div>`;

    container.innerHTML = `
      <div class="flex-between section-block">
        <div>
          <a href="/${v.category === "bike" ? "bikes" : "cars"}" data-link class="small-text">← Back to ${v.category === "bike" ? "Bikes" : "Cars"}</a>
          <h1 class="h1" style="margin-top:4px;">${esc(v.year)} ${esc(v.make)} ${esc(v.model)} ${esc(v.variant || "")}</h1>
          <div class="flex-row">
            ${item.is_demo ? renderBadge("DEMO DATA", "demo", "◈") : ""}
            ${renderBadge(item.listing_state, "info", "•")}
            ${renderBadge(`Docs: ${item.document_review_state.replaceAll("_", " ")}`, item.document_review_state === "reviewed" ? "success" : "warn", "📄")}
          </div>
        </div>
        <div style="text-align:right;">
          <div class="price-tag" style="font-size:1.6rem;">${formatINR(item.asking_price)}</div>
          <span class="small-text muted">${item.negotiable ? "Price negotiable" : "Fixed asking price"}</span>
        </div>
      </div>

      <div class="grid grid-2 section-block">
        <div class="stack">
          ${galleryHtml}
          <div class="card">
            <h2 class="h2">Specifications &amp; Description</h2>
            <div class="grid grid-2 small-text" style="margin-bottom:10px;">
              <div><strong>Category:</strong> ${esc(v.category.toUpperCase())}</div>
              <div><strong>Odometer:</strong> ${formatKm(v.odometer_km)}</div>
              <div><strong>Fuel:</strong> ${esc(v.fuel_type)}</div>
              <div><strong>Transmission:</strong> ${esc(v.transmission)}</div>
              <div><strong>Engine:</strong> ${esc(v.engine_spec || "Not specified")}</div>
              <div><strong>Reg Prefix:</strong> ${esc(v.reg_prefix_masked || "Hidden/Not provided")}</div>
              <div><strong>Location:</strong> ${esc(v.city || "")}, ${esc(v.state || "")}</div>
              <div><strong>Listed on:</strong> ${formatDate(item.created_at)}</div>
            </div>
            <p>${esc(item.description)}</p>
          </div>
        </div>

        <div class="stack">
          <div class="card">
            <h2 class="h2">Seller Verification &amp; Reputation</h2>
            <p class="small-text muted">Verification badges describe strictly what has been checked — separate from seller reputation.</p>
            <p><strong>${esc(item.seller.display_name)}</strong> (${esc(item.seller.seller_type.replaceAll("_", " "))}) — ${esc(item.seller.city || "")}</p>
            <div class="flex-row" style="margin-bottom:10px;">${renderTrustBadges(item.seller.verified_badges)}</div>
            <p class="small-text">
              Reputation: <strong>${item.seller.reputation.rating_avg ? item.seller.reputation.rating_avg + " / 5" : "No ratings yet"}</strong>
              (${item.seller.reputation.review_count} reviews, ${item.seller.reputation.completed_orders} simulated orders)
            </p>
            <div class="flex-row" style="margin-top:12px;">
              <button type="button" id="btn-chat-seller" class="btn btn-secondary">💬 Message Seller</button>
              <button type="button" id="btn-book-ppi" class="btn btn-primary">🔍 Book PPI Inspection (from ${formatINR(fee)})</button>
            </div>
          </div>

          <div class="card">
            <h2 class="h2">Listing Completeness Indicator</h2>
            <p class="small-text muted">${esc(item.completeness.disclaimer)}</p>
            <p><strong>Completeness Score:</strong> ${item.completeness.completeness_score} / 100</p>
            <ul class="small-text muted" style="padding-left:18px;margin:0;">
              ${item.completeness.factors.map((f) => `<li>${esc(f)}</li>`).join("")}
            </ul>
          </div>

          ${item.approved_inspection ? `
            <div class="alert alert-success">
              <strong>Approved PPI Report Available (v${item.approved_inspection.version})</strong><br/>
              Recommendation: <strong>${esc(item.approved_inspection.recommendation)}</strong> (${esc(item.approved_inspection.report_date)})<br/>
              <a href="/inspections?booking=${item.approved_inspection.booking_id}" data-link class="btn btn-secondary btn-sm" style="margin-top:8px;">Open Inspection Details</a>
            </div>` : ""}

          <div class="card">
            <h3 class="h3">Ownership &amp; Parts Actions</h3>
            <div class="flex-row">
              <button type="button" id="btn-add-to-garage" class="btn btn-secondary btn-sm">+ Add to My Garage</button>
              <a href="/parts?vehicle_category=${esc(v.category)}&make=${encodeURIComponent(v.make)}&model=${encodeURIComponent(v.model)}&year=${v.year}" data-link class="btn btn-secondary btn-sm">⚙ Compatible Spare Parts</a>
              <button type="button" id="btn-report-listing" class="btn btn-ghost btn-sm">⚑ Report Listing</button>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById("btn-book-ppi").addEventListener("click", () => {
      if (!state.user) {
        showToast("Please sign in first to book an inspection.", "error");
        window.appNavigate("/account");
        return;
      }
      openModal("Book Pre-Purchase Inspection (PPI/PDI)", `
        <div class="alert alert-demo" style="margin-bottom:12px;">
          <strong>Simulated Academic Checkout:</strong> Standard fee ${formatINR(fee)} (Comprehensive 1.4x). No real money is charged.
        </div>
        <form id="ppi-book-form" class="form-grid">
          <div class="field">
            <label for="ppi-pkg">Inspection Package</label>
            <select id="ppi-pkg" name="package_type">
              <option value="ppi_standard">PPI Standard (${formatINR(fee)})</option>
              <option value="ppi_comprehensive">PPI Comprehensive (${formatINR(Math.round(fee * 1.4))})</option>
            </select>
          </div>
          <div class="field">
            <label for="ppi-date">Preferred Date</label>
            <input id="ppi-date" name="preferred_date" type="date" required value="${new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10)}" />
          </div>
          <div class="field full">
            <label for="ppi-loc">Inspection Location</label>
            <input id="ppi-loc" name="location" required value="${esc((v.city || "") + (v.state ? ", " + v.state : ""))}" />
          </div>
          <div class="field">
            <label for="ppi-pay">Simulated Payment Method</label>
            <select id="ppi-pay" name="payment_method">
              <option value="simulated_upi">Simulated UPI</option>
              <option value="simulated_card">Simulated Card</option>
              <option value="simulated_netbanking">Simulated Netbanking</option>
            </select>
          </div>
          <div class="field full">
            <label for="ppi-notes">Focus Notes (optional)</label>
            <textarea id="ppi-notes" name="notes" placeholder="Any specific checks requested (e.g. cold start, suspension noise)"></textarea>
          </div>
          <div class="field full">
            <button type="submit" class="btn btn-primary">Confirm Simulated PPI Booking</button>
          </div>
        </form>
      `, (root) => {
        root.querySelector("#ppi-book-form").addEventListener("submit", async (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          try {
            const resp = await apiRequest("/api/inspections/bookings", {
              method: "POST",
              body: {
                listing_id: item.id,
                package_type: fd.get("package_type"),
                preferred_date: fd.get("preferred_date"),
                location: fd.get("location"),
                payment_method: fd.get("payment_method"),
                notes: fd.get("notes") || null,
              },
            });
            closeModal();
            showToast(`Simulated PPI Booking #${resp.booking.id} created!`, "success");
            window.appNavigate(`/inspections?booking=${resp.booking.id}`);
          } catch (err) {
            showToast(err.message, "error");
          }
        });
      });
    });

    document.getElementById("btn-chat-seller").addEventListener("click", async () => {
      if (!state.user) {
        showToast("Please sign in to message the seller.", "error");
        window.appNavigate("/account");
        return;
      }
      if (state.user.id === item.seller_id) {
        showToast("This is your own listing.", "info");
        return;
      }
      try {
        const res = await apiRequest("/api/conversations", {
          method: "POST",
          body: {
            context_type: "listing",
            context_id: item.id,
            recipient_user_id: item.seller_id,
            initial_message: `Hi, I am interested in your ${v.year} ${v.make} ${v.model} (Listing #${item.id}).`,
          },
        });
        window.appNavigate(`/messages?conv=${res.conversation.id}`);
      } catch (err) {
        showToast(err.message, "error");
      }
    });

    document.getElementById("btn-add-to-garage").addEventListener("click", async () => {
      if (!state.user) {
        showToast("Sign in to add vehicles to My Garage.", "error");
        window.appNavigate("/account");
        return;
      }
      try {
        await apiRequest("/api/garage/vehicles", {
          method: "POST",
          body: { listing_id: item.id, current_odometer: v.odometer_km, purchase_price: item.asking_price },
        });
        showToast("Added to My Garage with smart maintenance reminders!", "success");
        window.appNavigate("/garage");
      } catch (err) {
        showToast(err.message, "error");
      }
    });

    document.getElementById("btn-report-listing").addEventListener("click", () => {
      if (!state.user) {
        showToast("Sign in to report a listing.", "error");
        return;
      }
      openModal("Report Listing", `
        <form id="report-listing-form" class="form-grid">
          <div class="field full">
            <label for="rep-reason">Reason</label>
            <input id="rep-reason" name="reason" required placeholder="e.g. Misleading odometer or suspicious details" />
          </div>
          <div class="field full">
            <label for="rep-details">Details</label>
            <textarea id="rep-details" name="details" required></textarea>
          </div>
          <div class="field full"><button type="submit" class="btn btn-danger">Submit Report</button></div>
        </form>
      `, (root) => {
        root.querySelector("#report-listing-form").addEventListener("submit", async (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          try {
            await apiRequest("/api/complaints", {
              method: "POST",
              body: { target_type: "listing", target_id: item.id, reason: fd.get("reason"), details: fd.get("details") },
            });
            closeModal();
            showToast("Complaint submitted for admin moderation.", "success");
          } catch (err) {
            showToast(err.message, "error");
          }
        });
      });
    });
  } catch (err) {
    container.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
  }
}
