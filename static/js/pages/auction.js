import { apiRequest, hasRole, state } from "../api.js";
import {
  closeModal,
  esc,
  formatDate,
  formatINR,
  openModal,
  renderBadge,
  renderEmptyState,
  renderStatusBadge,
  showToast,
} from "../components.js";

function timeLeftLabel(expiresIso) {
  const diffMs = new Date(expiresIso).getTime() - Date.now();
  if (diffMs <= 0) return "Expired";
  const hrs = Math.floor(diffMs / 3600000);
  const mins = Math.floor((diffMs % 3600000) / 60000);
  return `${hrs}h ${mins}m remaining`;
}

export async function renderReverseAuction(container) {
  if (!state.user) {
    container.innerHTML = renderEmptyState(
      "Sign in to use Reverse Auction (Buyer Request / Seller Quotation)",
      "Post a spare-part requirement for your vehicle, receive competing quotations from parts sellers, counteroffer, and create a clearly labelled simulated order.",
      `<a href="/account" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }

  const isSeller = hasRole("parts_seller", "admin");
  let garageVehicles = [];
  try {
    const g = await apiRequest("/api/garage/vehicles");
    garageVehicles = g.vehicles || [];
  } catch {
    garageVehicles = [];
  }

  container.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Buyer Requests &amp; Competing Quotes</span>
        <h1 class="h1" style="margin-top:10px;">Reverse Auction</h1>
        <p class="muted">Buyers submit part requirements; verified parts sellers compete with quotations, warranty, and delivery terms.</p>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="mine">My Part Requests</button>
        ${isSeller ? `<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="matching">Matching Open Requests (Seller)</button>` : ""}
        <button type="button" id="btn-new-part-req" class="btn btn-primary">+ Post Part Request</button>
      </div>
    </div>

    <div class="alert alert-demo small-text section-block">
      <strong>Simulated Order Policy:</strong> Accepting a quotation requires explicit confirmation and creates a clearly labelled
      <strong>SIMULATED ORDER</strong> for academic prototype demonstration. No real funds are transferred.
    </div>

    <div id="ra-list" class="stack"><div class="spinner"></div></div>
  `;

  let scope = isSeller && !hasRole("customer") ? "matching" : "mine";

  const loadRequests = async () => {
    const listEl = document.getElementById("ra-list");
    try {
      const data = await apiRequest(`/api/reverse-auction/requests?scope=${scope}`);
      if (!data.requests.length) {
        listEl.innerHTML = renderEmptyState("No part requests in this view", "Post a new part request to invite seller quotations.");
        return;
      }

      listEl.innerHTML = data.requests
        .map((r) => {
          const isBuyer = r.buyer_id === state.user.id;
          const canQuote = isSeller && !isBuyer && ["open", "quoted", "reopened"].includes(r.status);
          const canReopen = isBuyer && ["open", "quoted", "expired"].includes(r.status);
          return `
          <article class="card">
            <div class="flex-between">
              <div>
                <h2 class="h2">#${r.id} • ${esc(r.part_name)} (Qty: ${r.quantity})</h2>
                <p class="small-text muted">
                  Vehicle: ${esc(r.year)} ${esc(r.make)} ${esc(r.model)} ${esc(r.variant || "")} (${esc(r.vehicle_category)})
                  ${r.oem_number ? `• OEM: <code>${esc(r.oem_number)}</code>` : ""}
                  • Condition Pref: ${esc(r.condition_pref)} • Location: ${esc(r.location)}
                </p>
              </div>
              <div style="text-align:right;">
                ${renderStatusBadge(r.status)}
                <div class="small-text muted" style="margin-top:4px;">⏱ ${esc(timeLeftLabel(r.expires_at))}</div>
                ${r.budget_max ? `<div class="small-text">Target Budget: ${formatINR(r.budget_max)}</div>` : ""}
              </div>
            </div>
            ${r.notes ? `<p class="small-text">${esc(r.notes)}</p>` : ""}

            <div class="flex-row" style="margin:8px 0;">
              ${canQuote ? `<button type="button" class="btn btn-primary btn-sm quote-btn" data-req-id="${r.id}">Submit Seller Quotation</button>` : ""}
              ${canReopen ? `<button type="button" class="btn btn-secondary btn-sm reopen-btn" data-req-id="${r.id}">↻ Reopen Request (+72h)</button>` : ""}
            </div>

            ${r.quotations.length ? `
              <div class="table-wrap" style="margin-top:8px;">
                <table>
                  <thead>
                    <tr>
                      <th>Seller &amp; Reputation</th>
                      <th>Fitment &amp; Condition</th>
                      <th>Quote Breakdown</th>
                      <th>Warranty &amp; ETA</th>
                      <th>Status &amp; Counteroffers</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${r.quotations
                      .map((q) => {
                        const canCounter = (isBuyer || q.seller_id === state.user.id) && ["open", "quoted", "reopened"].includes(r.status);
                        const canAccept = isBuyer && ["open", "quoted", "reopened"].includes(r.status);
                        return `
                        <tr>
                          <td>
                            <strong>${esc(q.seller_name)}</strong>
                            <div class="small-text muted">${esc(q.seller_city || "")} • ★ ${Number(q.seller_rating || 0).toFixed(1)} (${q.seller_completed_orders} orders)</div>
                          </td>
                          <td>
                            ${renderBadge(q.fitment_label, q.fitment_confidence === "confirmed_fit" ? "accent" : "warn", "•")}
                            <div class="small-text muted">${esc(q.condition.replaceAll("_", " "))}</div>
                          </td>
                          <td class="tabular">
                            Unit: ${formatINR(q.effective_unit_price)}<br/>
                            Delivery: ${formatINR(q.delivery_fee)}<br/>
                            <strong>Total: ${formatINR(q.effective_total)}</strong>
                          </td>
                          <td class="small-text">${esc(q.warranty_terms)}<div class="muted">${q.delivery_days} day(s)</div></td>
                          <td>
                            ${renderStatusBadge(q.status)}
                            ${q.counter_offers
                              .map((co) => `<div class="small-text muted">${esc(co.sender_role)}: ${formatINR(co.proposed_price)} (${esc(co.status)})</div>`)
                              .join("")}
                          </td>
                          <td>
                            <div class="stack" style="gap:6px;">
                              ${canCounter ? `<button type="button" class="btn btn-secondary btn-sm counter-btn" data-quote-id="${q.id}" data-unit="${q.effective_unit_price}">Counteroffer</button>` : ""}
                              ${canAccept ? `<button type="button" class="btn btn-success btn-sm accept-btn" data-quote-id="${q.id}" data-total="${q.effective_total}">Accept (Simulated Order)</button>` : ""}
                            </div>
                          </td>
                        </tr>`;
                      })
                      .join("")}
                  </tbody>
                </table>
              </div>` : `<p class="small-text muted">No quotations submitted yet.</p>`}
          </article>`;
        })
        .join("");

      listEl.querySelectorAll(".reopen-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          try {
            await apiRequest(`/api/reverse-auction/requests/${btn.dataset.reqId}/reopen`, { method: "POST" });
            showToast("Request reopened for 72 hours!", "success");
            loadRequests();
          } catch (err) {
            showToast(err.message, "error");
          }
        });
      });

      listEl.querySelectorAll(".quote-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          openModal(`Submit Quotation for Request #${btn.dataset.reqId}`, `
            <form id="quote-form" class="form-grid">
              <div class="field"><label>Unit Price (₹)</label><input name="unit_price" type="number" min="1" required/></div>
              <div class="field"><label>Delivery Fee (₹)</label><input name="delivery_fee" type="number" min="0" value="150" required/></div>
              <div class="field"><label>Condition</label><select name="condition"><option value="new_oem">New OEM</option><option value="new_aftermarket">New Aftermarket</option><option value="refurbished">Refurbished</option><option value="used">Used</option></select></div>
              <div class="field"><label>Fitment Confidence</label><select name="fitment_confidence"><option value="confirmed_fit">Confirmed fit</option><option value="possible_match">Possible match</option></select></div>
              <div class="field"><label>Delivery ETA (days)</label><input name="delivery_days" type="number" min="1" max="60" value="3" required/></div>
              <div class="field"><label>Warranty Terms</label><input name="warranty_terms" required value="6 months replacement warranty"/></div>
              <div class="field full"><label>Notes</label><textarea name="notes" placeholder="OEM verification or batch details"></textarea></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Submit Quotation</button></div>
            </form>
          `, (m) => {
            m.querySelector("#quote-form").addEventListener("submit", async (e) => {
              e.preventDefault();
              const fd = new FormData(e.target);
              try {
                await apiRequest(`/api/reverse-auction/requests/${btn.dataset.reqId}/quotations`, {
                  method: "POST",
                  body: {
                    unit_price: Number(fd.get("unit_price")),
                    delivery_fee: Number(fd.get("delivery_fee")),
                    condition: fd.get("condition"),
                    fitment_confidence: fd.get("fitment_confidence"),
                    delivery_days: Number(fd.get("delivery_days")),
                    warranty_terms: fd.get("warranty_terms"),
                    notes: fd.get("notes") || null,
                  },
                });
                closeModal();
                showToast("Quotation submitted!", "success");
                loadRequests();
              } catch (err) {
                showToast(err.message, "error");
              }
            });
          });
        });
      });

      listEl.querySelectorAll(".counter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          openModal("Submit Counteroffer", `
            <form id="counter-form" class="form-grid">
              <div class="field full"><label>Proposed Unit Price (₹)</label><input name="proposed_price" type="number" min="1" required value="${esc(btn.dataset.unit)}"/></div>
              <div class="field full"><label>Message</label><input name="message" placeholder="e.g. Can you match this price with 2-day shipping?"/></div>
              <div class="field full"><button type="submit" class="btn btn-primary">Send Counteroffer</button></div>
            </form>
          `, (m) => {
            m.querySelector("#counter-form").addEventListener("submit", async (e) => {
              e.preventDefault();
              const fd = new FormData(e.target);
              try {
                await apiRequest(`/api/reverse-auction/quotations/${btn.dataset.quoteId}/counter`, {
                  method: "POST",
                  body: { proposed_price: Number(fd.get("proposed_price")), message: fd.get("message") || null },
                });
                closeModal();
                showToast("Counteroffer sent!", "success");
                loadRequests();
              } catch (err) {
                showToast(err.message, "error");
              }
            });
          });
        });
      });

      listEl.querySelectorAll(".accept-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          openModal("Confirm Simulated Order Acceptance", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED ORDER CONFIRMATION:</strong> Total ${formatINR(btn.dataset.total)}.
              This academic prototype records a simulated order and commission entry — no real payment is processed.
            </div>
            <form id="accept-quote-form" class="form-grid">
              <div class="field full">
                <label>Payment Mode (Simulated)</label>
                <select name="payment_method">
                  <option value="simulated_upi">Simulated UPI</option>
                  <option value="simulated_card">Simulated Card</option>
                  <option value="direct_agreed">Direct Offline Cash/Transfer</option>
                </select>
              </div>
              <div class="field full">
                <label style="display:flex;align-items:center;gap:8px;font-weight:500;">
                  <input type="checkbox" name="confirm_simulated_order" required style="width:auto;"/>
                  I confirm creating this clearly labelled simulated demo order.
                </label>
              </div>
              <div class="field full"><button type="submit" class="btn btn-success">Accept Quote &amp; Create Demo Order</button></div>
            </form>
          `, (m) => {
            m.querySelector("#accept-quote-form").addEventListener("submit", async (e) => {
              e.preventDefault();
              const fd = new FormData(e.target);
              try {
                const res = await apiRequest(`/api/reverse-auction/quotations/${btn.dataset.quoteId}/accept`, {
                  method: "POST",
                  body: { confirm_simulated_order: true, payment_method: fd.get("payment_method") },
                });
                closeModal();
                showToast(`Simulated Order #${res.order.id} created!`, "success");
                loadRequests();
              } catch (err) {
                showToast(err.message, "error");
              }
            });
          });
        });
      });
    } catch (err) {
      listEl.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
    }
  };

  container.querySelectorAll(".ra-scope").forEach((btn) => {
    btn.addEventListener("click", () => {
      scope = btn.dataset.scope;
      loadRequests();
    });
  });

  document.getElementById("btn-new-part-req").addEventListener("click", () => {
    openModal("Post Reverse Auction Part Request", `
      <form id="new-req-form" class="form-grid">
        <div class="field full">
          <label>Auto-fill from My Garage (optional)</label>
          <select id="ra-gv-pick" name="garage_vehicle_id">
            <option value="">-- Enter manually --</option>
            ${garageVehicles.filter((gv) => gv.vehicle.category === "bike").map((gv) => `<option value="${gv.garage_vehicle.id}" data-cat="bike" data-make="${esc(gv.vehicle.make)}" data-model="${esc(gv.vehicle.model)}" data-year="${gv.vehicle.year}">${esc(gv.vehicle.year)} ${esc(gv.vehicle.make)} ${esc(gv.vehicle.model)}</option>`).join("")}
          </select>
        </div>
        <input type="hidden" id="ra-cat" name="vehicle_category" value="bike"/>
        <div class="field"><label>Category</label><input value="Motorcycle (2-Wheeler)" disabled/></div>
        <div class="field"><label>Year</label><input id="ra-year" name="year" type="number" value="2022" required/></div>
        <div class="field"><label>Make</label><input id="ra-make" name="make" required placeholder="e.g. KTM, Royal Enfield"/></div>
        <div class="field"><label>Model</label><input id="ra-model" name="model" required placeholder="e.g. 390 Duke, Classic 350"/></div>
        <div class="field"><label>Part Name</label><input name="part_name" required placeholder="e.g. Front Brake Pad Set"/></div>
        <div class="field"><label>Part Category</label><input name="part_category" required value="Brakes"/></div>
        <div class="field"><label>OEM Number (optional)</label><input name="oem_number"/></div>
        <div class="field"><label>Condition Preference</label><select name="condition_pref"><option value="any">Any</option><option value="new_oem">New OEM</option><option value="new_aftermarket">New Aftermarket</option><option value="refurbished">Refurbished</option><option value="used">Used</option></select></div>
        <div class="field"><label>Quantity</label><input name="quantity" type="number" min="1" value="1" required/></div>
        <div class="field"><label>Max Budget (₹, optional)</label><input name="budget_max" type="number" min="100"/></div>
        <div class="field"><label>Location</label><input name="location" required value="${esc(state.user.city || "Pune")}"/></div>
        <div class="field"><label>Expiry (hours)</label><input name="expires_in_hours" type="number" min="1" max="720" value="72"/></div>
        <div class="field full"><label>Notes</label><textarea name="notes"></textarea></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Post Part Request</button></div>
      </form>
    `, (m) => {
      m.querySelector("#ra-gv-pick").addEventListener("change", (e) => {
        const opt = e.target.selectedOptions[0];
        if (opt && opt.value) {
          m.querySelector("#ra-cat").value = opt.dataset.cat;
          m.querySelector("#ra-make").value = opt.dataset.make;
          m.querySelector("#ra-model").value = opt.dataset.model;
          m.querySelector("#ra-year").value = opt.dataset.year;
        }
      });
      m.querySelector("#new-req-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        try {
          await apiRequest("/api/reverse-auction/requests", {
            method: "POST",
            body: {
              garage_vehicle_id: fd.get("garage_vehicle_id") ? Number(fd.get("garage_vehicle_id")) : null,
              vehicle_category: fd.get("vehicle_category"),
              make: fd.get("make"),
              model: fd.get("model"),
              year: Number(fd.get("year")),
              part_name: fd.get("part_name"),
              part_category: fd.get("part_category"),
              oem_number: fd.get("oem_number") || null,
              condition_pref: fd.get("condition_pref"),
              quantity: Number(fd.get("quantity")),
              budget_max: fd.get("budget_max") ? Number(fd.get("budget_max")) : null,
              location: fd.get("location"),
              expires_in_hours: Number(fd.get("expires_in_hours")),
              notes: fd.get("notes") || null,
            },
          });
          closeModal();
          scope = "mine";
          showToast("Part request posted!", "success");
          loadRequests();
        } catch (err) {
          showToast(err.message, "error");
        }
      });
    });
  });

  await loadRequests();
}
