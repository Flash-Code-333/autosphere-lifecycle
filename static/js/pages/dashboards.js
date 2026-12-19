import { apiRequest, hasRole, refreshSession, state, uploadFile } from "../api.js";
import {
  closeModal,
  esc,
  formatDate,
  formatINR,
  openModal,
  renderBadge,
  renderPermissionDenied,
  renderStatusBadge,
  showToast,
  withSubmitLock,
} from "../components.js";

export async function renderSellerDashboard(container) {
  if (!hasRole("individual_seller", "dealer", "admin")) {
    container.innerHTML = renderPermissionDenied("individual_seller, dealer, or admin");
    return;
  }

  container.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Vehicle Listing Operations</span>
        <h1 class="h1" style="margin-top:10px;">Seller / Dealer Workspace</h1>
        <p class="muted">Submit motorcycle listings for admin review, attach private ownership docs safely, and manage active listings.</p>
      </div>
      <button type="button" id="btn-new-listing" class="btn btn-primary">+ Submit Vehicle Listing</button>
    </div>
    <div id="seller-listings-root"><div class="spinner"></div></div>
  `;

  const load = async () => {
    const root = document.getElementById("seller-listings-root");
    try {
      const data = await apiRequest("/api/listings/mine");
      if (!data.items.length) {
        root.innerHTML = `<div class="state-box"><p>No listings submitted yet. Click "+ Submit Vehicle Listing" above.</p></div>`;
        return;
      }
      root.innerHTML = `
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID &amp; Vehicle</th><th>Price</th><th>Listing State</th><th>Doc Review</th><th>Actions</th></tr></thead>
            <tbody>
              ${data.items
                .map(
                  (l) => `
                <tr>
                  <td><a href="/listings/${l.id}" data-link><strong>#${l.id} ${esc(l.vehicle.year)} ${esc(l.vehicle.make)} ${esc(l.vehicle.model)}</strong></a></td>
                  <td class="tabular">${formatINR(l.asking_price)}</td>
                  <td>${renderStatusBadge(l.listing_state)}</td>
                  <td>${renderStatusBadge(l.document_review_state)}</td>
                  <td class="flex-row">
                    ${l.listing_state === "approved" ? `<button type="button" class="btn btn-secondary btn-sm mod-own-btn" data-id="${l.id}" data-state="paused">Pause</button>` : ""}
                    ${l.listing_state === "paused" || l.listing_state === "rejected" ? `<button type="button" class="btn btn-secondary btn-sm mod-own-btn" data-id="${l.id}" data-state="pending_review">Resubmit</button>` : ""}
                    ${l.listing_state !== "sold" && l.listing_state !== "rejected" ? `<button type="button" class="btn btn-ghost btn-sm mod-own-btn" data-id="${l.id}" data-state="sold">Mark Sold</button>` : ""}
                  </td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>`;
      root.querySelectorAll(".mod-own-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          try {
            await apiRequest(`/api/listings/${btn.dataset.id}/moderate`, {
              method: "PATCH",
              body: { listing_state: btn.dataset.state },
            });
            showToast(`Listing updated to ${btn.dataset.state}.`, "success");
            load();
          } catch (err) {
            showToast(err.message, "error");
          }
        });
      });
    } catch (err) {
      root.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
    }
  };

  document.getElementById("btn-new-listing").addEventListener("click", () => {
    openModal("Submit Motorcycle Listing (Requires Admin Review)", `
      <form id="create-listing-form" class="form-grid">
        <input type="hidden" name="category" value="bike"/>
        <div class="field"><label>Category</label><input value="Motorcycle (2-Wheeler)" disabled/></div>
        <div class="field"><label>Year</label><input name="year" type="number" min="1980" max="2027" value="2022" required/></div>
        <div class="field"><label>Make</label><input name="make" required placeholder="e.g. KTM"/></div>
        <div class="field"><label>Model</label><input name="model" required placeholder="e.g. 390 Duke"/></div>
        <div class="field"><label>Variant</label><input name="variant" placeholder="e.g. BS6 Quickshifter+"/></div>
        <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" min="0" value="8400" required/></div>
        <div class="field"><label>Fuel</label><input name="fuel_type" value="Petrol" required/></div>
        <div class="field"><label>Transmission</label><input name="transmission" value="Manual" required/></div>
        <div class="field"><label>Asking Price (₹)</label><input name="asking_price" type="number" min="1000" value="245000" required/></div>
        <div class="field"><label>City</label><input name="city" value="${esc(state.user.city || "Pune")}" required/></div>
        <div class="field"><label>State</label><input name="state" value="${esc(state.user.state || "Maharashtra")}" required/></div>
        <div class="field"><label>Masked Reg Prefix</label><input name="reg_prefix_masked" placeholder="e.g. MH-12-XX"/></div>
        <div class="field full"><label>Description</label><textarea name="description" required minlength="10" placeholder="Service history, ownership count, tyre condition..."></textarea></div>
        <div class="field"><label>Public Photo (JPG/PNG/WEBP)</label><input id="lst-photo" type="file" accept="image/jpeg,image/png,image/webp"/></div>
        <div class="field"><label>Private RC/Ownership Doc (Never Public)</label><input id="lst-priv" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Submit Listing</button></div>
      </form>
    `, (m) => {
      m.querySelector("#create-listing-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        await withSubmitLock(e.target, async () => {
          const fd = new FormData(e.target);
          try {
            const galleryIds = [];
            const privIds = [];
            const gFile = m.querySelector("#lst-photo").files[0];
            const pFile = m.querySelector("#lst-priv").files[0];
            if (gFile) galleryIds.push((await uploadFile(gFile, "public_listing", "listing")).file.id);
            if (pFile) privIds.push((await uploadFile(pFile, "private_doc", "listing")).file.id);

            const res = await apiRequest("/api/listings", {
              method: "POST",
              body: {
                category: fd.get("category"),
                year: Number(fd.get("year")),
                make: fd.get("make"),
                model: fd.get("model"),
                variant: fd.get("variant") || null,
                odometer_km: Number(fd.get("odometer_km")),
                fuel_type: fd.get("fuel_type"),
                transmission: fd.get("transmission"),
                asking_price: Number(fd.get("asking_price")),
                city: fd.get("city"),
                state: fd.get("state"),
                reg_prefix_masked: fd.get("reg_prefix_masked") || null,
                description: fd.get("description"),
                gallery_file_ids: galleryIds,
                private_doc_file_ids: privIds,
              },
            });
            closeModal();
            showToast(`Listing #${res.listing.id} submitted (${res.listing.listing_state})!`, "success");
            load();
          } catch (err) {
            showToast(err.message, "error");
          }
        });
      });
    });
  });

  await load();
}

export async function renderPartsSellerDashboard(container) {
  if (!hasRole("parts_seller", "admin")) {
    container.innerHTML = renderPermissionDenied("parts_seller or admin");
    return;
  }

  container.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Spare Parts Inventory</span>
        <h1 class="h1" style="margin-top:10px;">Parts Seller Workspace</h1>
        <p class="muted">Publish spare-part inventory with fitment metadata and quote open Reverse Auction buyer requests.</p>
      </div>
      <a href="/reverse-auction" data-link class="btn btn-primary">Open Reverse Auction Quotes</a>
    </div>

    <form id="add-part-listing-form" class="card form-grid section-block">
      <h2 class="h2 full">Create New Spare Part Listing</h2>
      <div class="field"><label>Part Name</label><input name="name" required placeholder="e.g. Ceramic Front Brake Pad Set"/></div>
      <div class="field"><label>Category</label><input name="category" required value="Brakes"/></div>
      <div class="field"><label>System Zone</label><select name="system_zone"><option value="brakes">Brakes</option><option value="engine">Engine</option><option value="filters_fluids">Filters &amp; Fluids</option><option value="suspension">Suspension</option><option value="electrical">Electrical</option><option value="transmission">Transmission</option><option value="body">Body</option></select></div>
      <div class="field"><label>Brand</label><input name="brand" required placeholder="e.g. Bosch, TVS Girling"/></div>
      <div class="field"><label>OEM Part Number</label><input name="oem_number" placeholder="e.g. 55810M75J00"/></div>
      <div class="field"><label>Condition</label><select name="condition"><option value="new_oem">New OEM</option><option value="new_aftermarket">New Aftermarket</option><option value="refurbished">Refurbished</option><option value="used">Used</option></select></div>
      <input type="hidden" name="vehicle_category" value="bike"/>
      <div class="field"><label>Vehicle Category</label><input value="Motorcycle (2-Wheeler)" disabled/></div>
      <div class="field"><label>Compatible Make</label><input name="fitment_make" required placeholder="e.g. KTM, Royal Enfield"/></div>
      <div class="field"><label>Compatible Model</label><input name="fitment_model" required placeholder="e.g. 390 Duke, Classic 350"/></div>
      <div class="field"><label>Fitment Confidence</label><select name="fitment_confidence"><option value="confirmed_fit">Confirmed fit</option><option value="possible_match">Possible match</option></select></div>
      <div class="field"><label>Year From</label><input name="year_from" type="number" value="2018" required/></div>
      <div class="field"><label>Year To</label><input name="year_to" type="number" value="2025" required/></div>
      <div class="field"><label>Price (₹)</label><input name="price" type="number" min="1" required value="1850"/></div>
      <div class="field"><label>Stock Qty</label><input name="stock_qty" type="number" min="0" required value="8"/></div>
      <div class="field"><label>Warranty Terms</label><input name="warranty_terms" required value="6 months manufacturer warranty"/></div>
      <div class="field"><label>Return Terms</label><input name="return_terms" required value="7-day unused box return"/></div>
      <div class="field"><label>Seller Location</label><input name="location" required value="${esc(state.user.city || "Pune")}"/></div>
      <div class="field" style="justify-content:center;"><label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_safety_critical" style="width:auto;"/> Safety-Critical Part</label></div>
      <div class="field full"><button type="submit" class="btn btn-primary">Publish Spare Part Listing</button></div>
    </form>
  `;

  document.getElementById("add-part-listing-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    await withSubmitLock(e.target, async () => {
      const fd = new FormData(e.target);
      try {
        await apiRequest("/api/parts/listings", {
          method: "POST",
          body: {
            name: fd.get("name"),
            category: fd.get("category"),
            system_zone: fd.get("system_zone"),
            brand: fd.get("brand"),
            oem_number: fd.get("oem_number") || null,
            condition: fd.get("condition"),
            vehicle_category: fd.get("vehicle_category"),
            fitment_make: fd.get("fitment_make"),
            fitment_model: fd.get("fitment_model"),
            fitment_confidence: fd.get("fitment_confidence"),
            year_from: Number(fd.get("year_from")),
            year_to: Number(fd.get("year_to")),
            price: Number(fd.get("price")),
            stock_qty: Number(fd.get("stock_qty")),
            warranty_terms: fd.get("warranty_terms"),
            return_terms: fd.get("return_terms"),
            location: fd.get("location"),
            is_safety_critical: fd.get("is_safety_critical") === "on",
          },
        });
        showToast("Part listing published!", "success");
        e.target.reset();
      } catch (err) {
        showToast(err.message, "error");
      }
    });
  });
}

export async function renderInspectorDashboard(container) {
  if (!hasRole("inspector", "garage_partner", "admin")) {
    container.innerHTML = renderPermissionDenied("inspector, garage_partner, or admin");
    return;
  }
  let data;
  try {
    data = await apiRequest("/api/inspections/bookings?scope=assigned");
  } catch (err) {
    container.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
    return;
  }
  container.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Inspection &amp; Workshop Queue</span>
        <h1 class="h1" style="margin-top:10px;">Inspector &amp; Garage Partner Queue</h1>
        <p class="muted">Accept/reject assigned PPI slots, record 12-section checklist findings &amp; photo evidence, or log provider-verified garage service records.</p>
      </div>
      <a href="/inspections" data-link class="btn btn-primary">Open Inspection Workbench</a>
    </div>
    <div class="table-wrap section-block">
      <table>
        <thead><tr><th>Booking</th><th>Vehicle</th><th>Location</th><th>Acceptance</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          ${data.bookings
            .map(
              (b) => `
            <tr>
              <td>#${b.id}</td>
              <td>${esc(b.year)} ${esc(b.make)} ${esc(b.model)}</td>
              <td>${esc(b.location)}</td>
              <td>${renderStatusBadge(b.acceptance_state || "assigned")}</td>
              <td>${renderStatusBadge(b.status)}</td>
              <td><a href="/inspections?booking=${b.id}" data-link class="btn btn-secondary btn-sm">Open Checklist</a></td>
            </tr>`
            )
            .join("") || `<tr><td colspan="6" class="muted">No assignments currently queued for your account.</td></tr>`}
        </tbody>
      </table>
    </div>
    ${hasRole("garage_partner", "admin") ? `
      <form id="pv-service-form" class="card form-grid">
        <h2 class="h2 full">Log Provider-Verified Service Record (For Customer Garage Vehicle)</h2>
        <div class="field"><label>Garage Vehicle ID</label><input name="garage_vehicle_id" type="number" min="1" required/></div>
        <div class="field"><label>Date</label><input name="service_date" type="date" required value="${new Date().toISOString().slice(0, 10)}"/></div>
        <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="30000"/></div>
        <div class="field"><label>Workshop Name</label><input name="workshop_name" required value="${esc(state.profiles.garage_partner ? state.profiles.garage_partner.workshop_name : state.user.full_name)}"/></div>
        <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" min="0" required value="3200"/></div>
        <div class="field full"><label>Verified Work Performed</label><textarea name="work_performed" required></textarea></div>
        <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Record Provider-Verified Service</button></div>
      </form>` : ""}
  `;
  const pvForm = document.getElementById("pv-service-form");
  if (pvForm) {
    pvForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      await withSubmitLock(pvForm, async () => {
        const fd = new FormData(e.target);
        try {
          await apiRequest(`/api/garage/vehicles/${fd.get("garage_vehicle_id")}/services/provider-verified`, {
            method: "POST",
            body: {
              service_date: fd.get("service_date"),
              odometer_km: Number(fd.get("odometer_km")),
              workshop_name: fd.get("workshop_name"),
              work_performed: fd.get("work_performed"),
              total_cost: Number(fd.get("total_cost")),
            },
          });
          showToast("Provider-verified service record saved!", "success");
          e.target.reset();
        } catch (err) {
          showToast(err.message, "error");
        }
      });
    });
  }
}

export async function renderAdminDashboard(container) {
  if (!hasRole("admin")) {
    container.innerHTML = renderPermissionDenied("admin");
    return;
  }

  let activeTab = "listings";
  container.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Platform Governance</span>
        <h1 class="h1" style="margin-top:10px;">Admin Operations Dashboard</h1>
        <p class="muted">User/role management, verification approvals, listing moderation, PPI assignment &amp; report review, complaints, configurable commissions, and audit logs.</p>
      </div>
    </div>
    <div id="admin-kpis" class="kpi-grid section-block"><div class="spinner"></div></div>
    <div class="tabs" role="tablist">
      <button type="button" class="tab-btn active" data-tab="listings">Listings</button>
      <button type="button" class="tab-btn" data-tab="inspections">Inspections</button>
      <button type="button" class="tab-btn" data-tab="verifications">Verifications</button>
      <button type="button" class="tab-btn" data-tab="users">Users &amp; Roles</button>
      <button type="button" class="tab-btn" data-tab="complaints">Complaints</button>
      <button type="button" class="tab-btn" data-tab="settings">Fees &amp; Commissions</button>
      <button type="button" class="tab-btn" data-tab="audit">Audit Logs</button>
    </div>
    <div id="admin-tab-body"><div class="spinner"></div></div>
  `;

  const loadKpis = async () => {
    try {
      const ov = (await apiRequest("/api/admin/overview")).overview;
      document.getElementById("admin-kpis").innerHTML = `
        <div class="kpi-card"><div class="kpi-label">Total Users</div><div class="kpi-value">${ov.total_users}</div></div>
        <div class="kpi-card"><div class="kpi-label">Pending Listings</div><div class="kpi-value">${ov.listings_by_state.pending_review || 0}</div></div>
        <div class="kpi-card"><div class="kpi-label">Pending Verifications</div><div class="kpi-value">${ov.pending_verifications}</div></div>
        <div class="kpi-card"><div class="kpi-label">Simulated Orders</div><div class="kpi-value">${ov.simulated_orders_count} (${formatINR(ov.simulated_gross_volume)})</div></div>
        <div class="kpi-card"><div class="kpi-label">Open Complaints</div><div class="kpi-value">${ov.open_complaints}</div></div>
      `;
    } catch (err) {
      document.getElementById("admin-kpis").innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${esc(err.message)}</div>`;
    }
  };

  const renderTab = async () => {
    const body = document.getElementById("admin-tab-body");
    body.innerHTML = `<div class="spinner"></div>`;
    try {
      if (activeTab === "listings") {
        const res = await apiRequest("/api/admin/listings");
        body.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Listing</th><th>Seller</th><th>Price</th><th>State</th><th>Docs</th><th>Actions</th></tr></thead>
              <tbody>
                ${res.items
                  .map(
                    (l) => `
                  <tr>
                    <td><a href="/listings/${l.id}" data-link>#${l.id} ${esc(l.vehicle.year)} ${esc(l.vehicle.make)} ${esc(l.vehicle.model)}</a></td>
                    <td>${esc(l.seller.display_name)}</td>
                    <td class="tabular">${formatINR(l.asking_price)}</td>
                    <td>${renderStatusBadge(l.listing_state)}</td>
                    <td>${renderStatusBadge(l.document_review_state)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-lst-btn" data-id="${l.id}" data-state="approved" data-doc="reviewed">Approve + Docs Reviewed</button>
                      <button type="button" class="btn btn-danger btn-sm adm-lst-btn" data-id="${l.id}" data-state="rejected" data-doc="flagged">Reject</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-lst-btn" data-id="${l.id}" data-state="paused">Pause</button>
                    </td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>`;
        body.querySelectorAll(".adm-lst-btn").forEach((btn) => {
          btn.addEventListener("click", async () => {
            try {
              await apiRequest(`/api/listings/${btn.dataset.id}/moderate`, {
                method: "PATCH",
                body: {
                  listing_state: btn.dataset.state,
                  document_review_state: btn.dataset.doc || null,
                  review_notes: `Admin set state=${btn.dataset.state}`,
                },
              });
              showToast(`Listing #${btn.dataset.id} -> ${btn.dataset.state}`, "success");
              await loadKpis();
              renderTab();
            } catch (err) {
              showToast(err.message, "error");
            }
          });
        });
      } else if (activeTab === "inspections") {
        const [bkRes, wfRes] = await Promise.all([
          apiRequest("/api/inspections/bookings?scope=all"),
          apiRequest("/api/inspections/workforce"),
        ]);
        const workforceOpts = [
          ...wfRes.inspectors.map((i) => ({ id: i.id, type: "inspector", label: `[Inspector] ${i.full_name} (${i.city || "Any"})` })),
          ...wfRes.garage_partners.map((g) => ({ id: g.id, type: "garage_partner", label: `[Garage] ${g.workshop_name} (${g.city || "Any"})` })),
        ];
        body.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Booking</th><th>Vehicle &amp; Customer</th><th>Status</th><th>Assign Inspector / Partner</th><th>Report Review</th></tr></thead>
              <tbody>
                ${bkRes.bookings
                  .map(
                    (b) => `
                  <tr>
                    <td><a href="/inspections?booking=${b.id}" data-link>#${b.id}</a></td>
                    <td>${esc(b.year)} ${esc(b.make)} ${esc(b.model)}<div class="small-text muted">${esc(b.customer_name)} • ${esc(b.location)}</div></td>
                    <td>${renderStatusBadge(b.status)}</td>
                    <td>
                      <div class="flex-row">
                        <select class="wf-select" data-bid="${b.id}" aria-label="Select assignee for booking #${b.id}">
                          ${workforceOpts.map((w) => {
                            const isAssigned = Number(b.assignee_user_id) === Number(w.id) && b.assignee_type === w.type;
                            return `<option value="${w.id}:${w.type}" ${isAssigned ? "selected" : ""}>${esc(w.label)}</option>`;
                          }).join("")}
                        </select>
                        <button type="button" class="btn btn-secondary btn-sm adm-assign-btn" data-bid="${b.id}">Assign</button>
                      </div>
                    </td>
                    <td class="flex-row">
                      ${b.status === "submitted" ? `
                        <button type="button" class="btn btn-success btn-sm adm-rev-btn" data-bid="${b.id}" data-status="approved">Approve Report</button>
                        <button type="button" class="btn btn-danger btn-sm adm-rev-btn" data-bid="${b.id}" data-status="revision_required">Request Revision</button>
                      ` : `<a href="/inspections?booking=${b.id}" data-link class="btn btn-ghost btn-sm">View</a>`}
                    </td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>`;
        body.querySelectorAll(".adm-assign-btn").forEach((btn) => {
          btn.addEventListener("click", async () => {
            await withSubmitLock(btn, async () => {
              const selEl = body.querySelector(`.wf-select[data-bid="${btn.dataset.bid}"]`);
              if (!selEl || !selEl.value) {
                showToast("No inspector or garage partner available to assign.", "error");
                return;
              }
              const [uid, utype] = selEl.value.split(":");
              try {
                await apiRequest(`/api/inspections/bookings/${btn.dataset.bid}/assign`, {
                  method: "POST",
                  body: { assignee_user_id: Number(uid), assignee_type: utype },
                });
                showToast(`Booking #${btn.dataset.bid} assigned!`, "success");
                renderTab();
              } catch (err) {
                showToast(err.message, "error");
              }
            });
          });
        });
        body.querySelectorAll(".adm-rev-btn").forEach((btn) => {
          btn.addEventListener("click", async () => {
            try {
              await apiRequest(`/api/inspections/bookings/${btn.dataset.bid}/review`, {
                method: "POST",
                body: { review_status: btn.dataset.status, review_notes: `Admin review decision: ${btn.dataset.status}` },
              });
              showToast(`Report #${btn.dataset.bid} marked ${btn.dataset.status}!`, "success");
              renderTab();
            } catch (err) {
              showToast(err.message, "error");
            }
          });
        });
      } else if (activeTab === "verifications") {
        const res = await apiRequest("/api/admin/verifications");
        body.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Badge Type</th><th>Evidence</th><th>Status</th><th>Decision</th></tr></thead>
              <tbody>
                ${res.verifications
                  .map(
                    (v) => `
                  <tr>
                    <td><strong>${esc(v.user_name)}</strong><div class="small-text muted">${esc(v.user_email)}</div></td>
                    <td>${renderBadge(v.badge_type.replaceAll("_", " "), "info", "•")}</td>
                    <td class="small-text">${esc(v.evidence_note || "")} ${v.evidence_url ? `<a href="${esc(v.evidence_url)}" target="_blank">[File]</a>` : ""}</td>
                    <td>${renderStatusBadge(v.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-ver-btn" data-id="${v.id}" data-status="approved">Approve</button>
                      <button type="button" class="btn btn-danger btn-sm adm-ver-btn" data-id="${v.id}" data-status="rejected">Reject</button>
                    </td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>`;
        body.querySelectorAll(".adm-ver-btn").forEach((btn) => {
          btn.addEventListener("click", async () => {
            try {
              await apiRequest(`/api/admin/verifications/${btn.dataset.id}`, {
                method: "PATCH",
                body: { status: btn.dataset.status, review_notes: `Reviewed by admin (${btn.dataset.status})` },
              });
              showToast("Verification decision saved!", "success");
              await loadKpis();
              renderTab();
            } catch (err) {
              showToast(err.message, "error");
            }
          });
        });
      } else if (activeTab === "users") {
        const res = await apiRequest("/api/admin/users");
        body.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Roles</th><th>Verified Badges</th><th>Manage Roles</th></tr></thead>
              <tbody>
                ${res.users
                  .map(
                    (u) => `
                  <tr>
                    <td><strong>${esc(u.full_name)}</strong><div class="small-text muted">${esc(u.email)}</div></td>
                    <td>${u.roles.map((r) => renderBadge(r, "info", "•")).join(" ")}</td>
                    <td>${u.verified_badges.map((b) => renderBadge(b, "success", "✓")).join(" ") || "—"}</td>
                    <td>
                      <button type="button" class="btn btn-secondary btn-sm adm-role-btn" data-uid="${u.id}" data-roles="${esc(u.roles.join(","))}" data-active="${u.is_active}">Edit Roles</button>
                    </td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>`;
        body.querySelectorAll(".adm-role-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const current = btn.dataset.roles.split(",");
            const allRoles = ["customer", "individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin"];
            openModal(`Manage Roles for User #${btn.dataset.uid}`, `
              <form id="adm-role-form" class="stack">
                ${allRoles
                  .map(
                    (r) => `<label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="roles" value="${r}" ${current.includes(r) ? "checked" : ""} style="width:auto;"/> ${r}</label>`
                  )
                  .join("")}
                <label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" name="is_active" ${btn.dataset.active === "true" ? "checked" : ""} style="width:auto;"/> Account Active</label>
                <button type="submit" class="btn btn-primary btn-sm">Save Roles</button>
              </form>
            `, (m) => {
              m.querySelector("#adm-role-form").addEventListener("submit", async (e) => {
                e.preventDefault();
                await withSubmitLock(e.target, async () => {
                  const checked = Array.from(m.querySelectorAll('input[name="roles"]:checked')).map((el) => el.value);
                  const isActive = m.querySelector('input[name="is_active"]').checked;
                  try {
                    await apiRequest(`/api/admin/users/${btn.dataset.uid}/roles`, {
                      method: "PATCH",
                      body: { roles: checked, is_active: isActive },
                    });
                    closeModal();
                    showToast("User roles updated!", "success");
                    renderTab();
                  } catch (err) {
                    showToast(err.message, "error");
                  }
                });
              });
            });
          });
        });
      } else if (activeTab === "complaints") {
        const res = await apiRequest("/api/admin/complaints");
        body.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>ID &amp; Target</th><th>Reporter</th><th>Reason &amp; Details</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${res.complaints
                  .map(
                    (c) => `
                  <tr>
                    <td>#${c.id} (${esc(c.target_type)} #${c.target_id})</td>
                    <td>${esc(c.reporter_name)}</td>
                    <td><strong>${esc(c.reason)}</strong><div class="small-text muted">${esc(c.details)}</div></td>
                    <td>${renderStatusBadge(c.status)}</td>
                    <td class="flex-row">
                      <button type="button" class="btn btn-success btn-sm adm-comp-btn" data-id="${c.id}" data-status="resolved">Resolve</button>
                      <button type="button" class="btn btn-secondary btn-sm adm-comp-btn" data-id="${c.id}" data-status="dismissed">Dismiss</button>
                    </td>
                  </tr>`
                  )
                  .join("") || `<tr><td colspan="5" class="muted">No complaints filed.</td></tr>`}
              </tbody>
            </table>
          </div>`;
        body.querySelectorAll(".adm-comp-btn").forEach((btn) => {
          btn.addEventListener("click", async () => {
            try {
              await apiRequest(`/api/admin/complaints/${btn.dataset.id}`, {
                method: "PATCH",
                body: { status: btn.dataset.status, resolution_notes: `Admin marked ${btn.dataset.status}` },
              });
              showToast("Complaint updated!", "success");
              await loadKpis();
              renderTab();
            } catch (err) {
              showToast(err.message, "error");
            }
          });
        });
      } else if (activeTab === "settings") {
        const [setRes, ordRes] = await Promise.all([apiRequest("/api/admin/settings"), apiRequest("/api/orders?scope=all")]);
        const map = Object.fromEntries(setRes.settings.map((s) => [s.key, s.value]));
        body.innerHTML = `
          <form id="adm-settings-form" class="card form-grid section-block">
            <h2 class="h3 full">Configurable Prototype Pricing &amp; Commission Rates</h2>
            <div class="field"><label>Platform Title</label><input name="platform_title" value="${esc(map.platform_title || "")}" /></div>
            <div class="field"><label>Bike PPI Fee (₹)</label><input name="inspection_fee_bike" type="number" value="${esc(map.inspection_fee_bike || 699)}" /></div>
            <div class="field"><label>Parts Commission Rate (0-0.5)</label><input name="parts_commission_rate" type="number" step="0.01" value="${esc(map.parts_commission_rate || 0.05)}" /></div>
            <div class="field"><label>Inspection Commission Rate (0-0.5)</label><input name="inspection_commission_rate" type="number" step="0.01" value="${esc(map.inspection_commission_rate || 0.15)}" /></div>
            <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Save Configuration</button></div>
          </form>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Simulated Order</th><th>Gross</th><th>Commission</th><th>Settlement</th><th>Action</th></tr></thead>
              <tbody>
                ${ordRes.orders
                  .map(
                    (o) => `
                  <tr>
                    <td>#${o.id} • ${esc(o.item_summary)}</td>
                    <td class="tabular">${formatINR(o.total_amount)}</td>
                    <td class="tabular">${formatINR(o.commission_amount)} (${Math.round(o.commission_rate * 100)}%)</td>
                    <td>${o.commission_record ? renderStatusBadge(o.commission_record.settlement_status) : "—"}</td>
                    <td>${o.commission_record && o.commission_record.settlement_status === "simulated_pending" ? `<button type="button" class="btn btn-secondary btn-sm adm-settle-btn" data-cid="${o.commission_record.id}">Mark Simulated Settled</button>` : "—"}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>`;
        body.querySelector("#adm-settings-form").addEventListener("submit", async (e) => {
          e.preventDefault();
          await withSubmitLock(e.target, async () => {
            const fd = new FormData(e.target);
            try {
              await apiRequest("/api/admin/settings", {
                method: "PUT",
                body: {
                  platform_title: fd.get("platform_title"),
                  inspection_fee_bike: Number(fd.get("inspection_fee_bike")),
                  parts_commission_rate: Number(fd.get("parts_commission_rate")),
                  inspection_commission_rate: Number(fd.get("inspection_commission_rate")),
                },
              });
              await refreshSession();
              showToast("Platform settings updated!", "success");
            } catch (err) {
              showToast(err.message, "error");
            }
          });
        });
        body.querySelectorAll(".adm-settle-btn").forEach((btn) => {
          btn.addEventListener("click", async () => {
            try {
              await apiRequest(`/api/admin/commissions/${btn.dataset.cid}/settle`, { method: "POST" });
              showToast("Simulated settlement recorded!", "success");
              renderTab();
            } catch (err) {
              showToast(err.message, "error");
            }
          });
        });
      } else if (activeTab === "audit") {
        const res = await apiRequest("/api/admin/audit-logs");
        body.innerHTML = `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Target</th><th>Metadata</th></tr></thead>
              <tbody>
                ${res.audit_logs
                  .map(
                    (a) => `
                  <tr>
                    <td class="small-text">${formatDate(a.created_at)}</td>
                    <td>${esc(a.actor_name || "System")} (${esc(a.actor_role || "")})</td>
                    <td><code>${esc(a.action)}</code></td>
                    <td>${esc(a.target_type)} ${a.target_id ? `#${a.target_id}` : ""}</td>
                    <td class="small-text muted">${esc(JSON.stringify(a.metadata))}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>`;
      }
    } catch (err) {
      body.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
    }
  };

  container.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      container.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeTab = btn.dataset.tab;
      renderTab();
    });
  });

  await loadKpis();
  await renderTab();
}
