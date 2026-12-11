import React from "react";
import { apiRequest, state } from "../api.js";
import { mountReact } from "../../react/mount.js";
import BikeDetailsBento from "../../react/components/BikeDetailsBento.jsx";
import {
  closeModal,
  esc,
  formatDate,
  formatINR,
  formatKm,
  getCompareIds,
  openModal,
  renderBadge,
  renderEmptyState,
  renderTrustBadges,
  renderVehicleCard,
  showToast,
  toggleCompareId,
  vehiclePlaceholderSvg,
  wireCompareButtons,
  wireFavoriteButtons,
} from "../components.js";

export async function renderMarketplace(container) {
  const category = "bike";
  const title = "Motorcycles & Touring";
  const urlParams = new URLSearchParams(window.location.search);

  container.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Marketplace · 2-Wheelers</span>
        <h1 class="h1" style="margin-top:10px;">${esc(title)}</h1>
        <p class="muted">Filter motorcycles by make, model, budget, year, kilometres, fuel, transmission, and city. Add up to 3 bikes to compare side-by-side.</p>
      </div>
      <div class="flex-row">
        <a href="/compare" data-link class="btn btn-primary">Compare Bikes (${getCompareIds().length}) →</a>
        <a href="/vehicle-want" data-link class="btn btn-secondary">Found a bike elsewhere? Evaluate it</a>
      </div>
    </div>

    <form id="market-filter-form" class="card section-block">
      <div class="form-grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));">
        <div class="field">
          <label for="f-q">Keyword</label>
          <input id="f-q" name="q" value="${esc(urlParams.get("q") || "")}" placeholder="e.g. KTM, Triumph, Classic 350" />
        </div>
        <div class="field">
          <label for="f-make">Make</label>
          <input id="f-make" name="make" value="${esc(urlParams.get("make") || "")}" placeholder="e.g. KTM, Royal Enfield, Yamaha" />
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
            ${["Petrol", "Diesel", "CNG", "Electric", "Hybrid"]
              .map((ft) => `<option value="${ft}" ${urlParams.get("fuel_type") === ft ? "selected" : ""}>${ft}</option>`)
              .join("")}
          </select>
        </div>
        <div class="field">
          <label for="f-trans">Transmission</label>
          <select id="f-trans" name="transmission">
            <option value="">Any</option>
            ${["Manual", "Automatic", "CVT", "AMT"]
              .map((tr) => `<option value="${tr}" ${urlParams.get("transmission") === tr ? "selected" : ""}>${tr}</option>`)
              .join("")}
          </select>
        </div>
        <div class="field">
          <label for="f-location">City / State</label>
          <input id="f-location" name="location" value="${esc(urlParams.get("location") || "")}" placeholder="e.g. Pune, Bengaluru" />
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
      <div class="flex-row" style="margin-top:16px;">
        <button type="submit" class="btn btn-primary btn-sm">Apply Filters</button>
        <button type="button" id="reset-filters-btn" class="btn btn-ghost btn-sm">Reset Filters</button>
      </div>
    </form>

    <div id="market-results" class="other-grid">
      <div class="state-box"><div class="spinner"></div><p>Loading ${esc(category)}s...</p></div>
    </div>
  `;

  const form = document.getElementById("market-filter-form");
  const load = async () => {
    const resEl = document.getElementById("market-results");
    const fd = new FormData(form);
    const qs = new URLSearchParams({ category, page_size: "60" });
    for (const [k, v] of fd.entries()) {
      if (String(v).trim()) qs.set(k, String(v).trim());
    }
    try {
      const data = await apiRequest(`/api/listings?${qs.toString()}`);
      if (!data.items.length) {
        resEl.innerHTML = `<div style="grid-column:1/-1;">${renderEmptyState("No matching vehicles found", "Try broadening your price, year, or location filters.")}</div>`;
        return;
      }
      const qVal = String(fd.get("q") || "").trim();
      resEl.innerHTML = data.items.map((item) => renderVehicleCard(item, { highlightQuery: qVal })).join("");
      wireFavoriteButtons(resEl);
      wireCompareButtons(resEl);
    } catch (err) {
      resEl.innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${esc(err.message)}</div>`;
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
  container.innerHTML = `<div class="state-box"><div class="spinner"></div><p>Loading vehicle showcase...</p></div>`;
  try {
    const data = await apiRequest(`/api/listings/${listingId}`);
    const item = data.listing;
    const v = item.vehicle;
    const fee = state.publicSettings.inspection_fee_bike;

    const mainVisual = item.gallery && item.gallery.length
      ? `<img src="${esc(item.gallery[0].url)}" alt="${esc(v.year + ' ' + v.make + ' ' + v.model)}" />`
      : vehiclePlaceholderSvg();

    const isInCompare = getCompareIds().includes(Number(item.id));

    const extraThumbs = item.gallery && item.gallery.length > 1
      ? `<div class="grid grid-2" style="margin-top:16px;">${item.gallery.slice(1).map((g) => `<img src="${esc(g.url)}" alt="Additional vehicle view" style="width:100%;max-height:200px;object-fit:contain;border-radius:10px;background:var(--bg-deep);padding:8px;border:1px solid var(--border);" />`).join("")}</div>`
      : "";

    const sellerInitials = (item.seller?.display_name || "AS")
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("") || "AS";

    container.innerHTML = `
      <section class="top-surface" aria-label="Vehicle Showroom Stage">
        <div class="showcase-inner">
          <div class="flex-between">
            <nav class="breadcrumb-line" aria-label="Breadcrumb">
              <a href="/" data-link>Home</a>
              <span>/</span>
              <a href="/bikes" data-link>Motorcycles</a>
              <span>/</span>
              <span>${esc(v.year)} ${esc(v.make)} ${esc(v.model)}</span>
            </nav>
            <div class="flex-row">
              ${item.is_demo ? renderBadge("DEMO DATA", "demo", "◈") : ""}
              ${renderBadge(item.listing_state, "info", "•")}
              ${renderBadge(`Docs: ${item.document_review_state.replaceAll("_", " ")}`, item.document_review_state === "reviewed" ? "success" : "warn", "✓")}
            </div>
          </div>

          <div class="poster-heading">
            <span class="eyebrow-label" style="justify-content:center;margin-bottom:10px;">
              <span class="status-dot"></span> ${esc(v.city || "India")}${v.state ? `, ${esc(v.state)}` : ""} · ${esc(v.color || "Studio Edition")}
            </span>
            <small>${esc(v.make)} · ${esc(v.year)}</small>
            <h1>${esc(v.model)} ${esc(v.variant || "")}</h1>
          </div>

          <div class="photo-stage-box" id="detail-model-stage">
            ${mainVisual}
          </div>
        </div>

        <div class="spec-strip">
          <div class="spec-strip-cell spec-strip-price">
            <span class="label">${item.negotiable ? "Asking Price (Negotiable)" : "Fixed Asking Price"}</span>
            <span class="spec-value">${formatINR(item.asking_price)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Year</span>
            <span class="spec-value">${esc(v.year)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Odometer</span>
            <span class="spec-value">${formatKm(v.odometer_km)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Fuel</span>
            <span class="spec-value">${esc(v.fuel_type)}</span>
          </div>
          <div class="spec-strip-cell">
            <span class="label">Transmission</span>
            <span class="spec-value">${esc(v.transmission)}</span>
          </div>
          <div class="spec-strip-actions">
            <button type="button" id="btn-book-ppi" class="btn btn-accent btn-sm">Book PPI (${formatINR(fee)})</button>
            <button type="button" id="btn-toggle-compare" class="btn btn-secondary btn-sm">${isInCompare ? "✓ In Comparison" : "+ Compare Bike"}</button>
            <button type="button" id="btn-chat-seller" class="btn btn-secondary btn-sm">Message Seller</button>
          </div>
        </div>
      </section>

      <section id="detail-magic-bento" class="section-block" aria-label="Technical Details, Inspection, and Seller Trust"></section>
    `;

    const handleToggleCompare = () => {
      const res = toggleCompareId(item.id);
      if (res.limitHit) {
        showToast("Compare up to 3 motorcycles at once. Remove one from the comparison bar first.", "error");
        return res;
      }
      const btn = document.getElementById("btn-toggle-compare");
      if (btn) btn.textContent = res.selected ? "✓ In Comparison" : "+ Compare Bike";
      renderBento(res.selected);
      return res;
    };

    const openBookPpiModal = () => {
      if (!state.user) {
        showToast("Please sign in first to book an inspection.", "error");
        window.appNavigate("/account");
        return;
      }
      openModal("Book Pre-Purchase Inspection (PPI/PDI)", `
        <div class="alert alert-demo" style="margin-bottom:14px;">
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
    };

    const handleChatSeller = async () => {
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
    };

    const handleAddToGarage = async () => {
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
    };

    const openReportModal = () => {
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
    };

    const bentoHost = document.getElementById("detail-magic-bento");
    function renderBento(cmpSelected) {
      if (!bentoHost) return;
      mountReact(
        bentoHost,
        React.createElement(BikeDetailsBento, {
          item,
          fee,
          isInCompare: cmpSelected,
          onBookPpi: openBookPpiModal,
          onToggleCompare: handleToggleCompare,
          onChatSeller: handleChatSeller,
          onAddToGarage: handleAddToGarage,
          onReportListing: openReportModal,
          onNavigate: (to) => window.appNavigate?.(to),
        })
      );
    }
    renderBento(isInCompare);

    document.getElementById("btn-toggle-compare").addEventListener("click", handleToggleCompare);
    document.getElementById("btn-book-ppi").addEventListener("click", openBookPpiModal);
    document.getElementById("btn-chat-seller").addEventListener("click", handleChatSeller);
  } catch (err) {
    container.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
  }
}
