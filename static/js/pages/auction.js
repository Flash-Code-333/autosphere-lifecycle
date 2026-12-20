import { apiRequest, hasRole, state } from "../api.js";
import {
  authReturnHref,
  closeModal,
  esc,
  formatINR,
  openModal,
  renderBadge,
  renderEmptyState,
  renderStatusBadge,
  showToast,
  withSubmitLock,
} from "../components.js";

function timeLeftLabel(req) {
  if (req.status === "accepted") return "Order Confirmed";
  if (req.status === "cancelled") return "Cancelled";
  if (req.status === "expired") return "Expired";
  const diffMs = new Date(req.expires_at).getTime() - Date.now();
  if (diffMs <= 0) return "Expired";
  const hrs = Math.floor(diffMs / 3600000);
  const mins = Math.floor((diffMs % 3600000) / 60000);
  return `${hrs}h ${mins}m remaining`;
}

export async function renderReverseAuction(container) {
  if (!state.user) {
    container.innerHTML = renderEmptyState(
      "Sign in to use Reverse Auction (Buyer Request / Seller Quotation)",
      "Post a spare-part requirement for your motorcycle, receive competing quotations from parts sellers, counteroffer, and create a clearly labelled simulated order.",
      `<a href="${esc(authReturnHref())}" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }

  const qs = new URLSearchParams(window.location.search);
  const isSeller = hasRole("parts_seller", "admin");
  const isAdmin = hasRole("admin");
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
        ${isSeller ? `<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="matching">Matching Open Requests</button>` : ""}
        ${isSeller ? `<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="my_quotes">My Seller Quotes</button>` : ""}
        ${isAdmin ? `<button type="button" class="btn btn-secondary btn-sm ra-scope" data-scope="all">All Requests (Admin)</button>` : ""}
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

  const syncScopeTabs = () => {
    container.querySelectorAll(".ra-scope").forEach((btn) => {
      const active = btn.dataset.scope === scope;
      btn.classList.toggle("btn-primary", active);
      btn.classList.toggle("btn-secondary", !active);
      btn.setAttribute("aria-pressed", String(active));
    });
  };

  const openNewRequestModal = (prefill = {}) => {
    openModal(
      "Post Reverse Auction Part Request",
      `
      <form id="new-req-form" class="form-grid">
        <div class="field full">
          <label for="ra-gv-pick">Auto-fill from My Garage (optional)</label>
          <select id="ra-gv-pick" name="garage_vehicle_id">
            <option value="">-- Enter manually --</option>
            ${garageVehicles
              .filter((gv) => gv.vehicle.category === "bike")
              .map(
                (gv) => `<option value="${gv.garage_vehicle.id}" ${String(gv.garage_vehicle.id) === String(prefill.garage_vehicle_id || "") ? "selected" : ""} data-cat="bike" data-make="${esc(gv.vehicle.make)}" data-model="${esc(gv.vehicle.model)}" data-year="${gv.vehicle.year}">${esc(gv.vehicle.year)} ${esc(gv.vehicle.make)} ${esc(gv.vehicle.model)}</option>`
              )
              .join("")}
          </select>
        </div>
        <input type="hidden" id="ra-cat" name="vehicle_category" value="bike"/>
        <div class="field"><label>Category</label><input value="Motorcycle (2-Wheeler)" disabled/></div>
        <div class="field"><label for="ra-year">Year</label><input id="ra-year" name="year" type="number" min="1980" max="2027" value="${esc(prefill.year || "2024")}" required/></div>
        <div class="field">
          <label for="ra-make">Make</label>
          <select id="ra-make" name="make" required disabled>
            <option value="">Loading makes...</option>
          </select>
        </div>
        <div class="field">
          <label for="ra-model">Model</label>
          <select id="ra-model" name="model" required disabled>
            <option value="">Select model</option>
          </select>
        </div>
        <div class="field">
          <label for="ra-part-category">Part Category</label>
          <select id="ra-part-category" name="part_category" required disabled>
            <option value="">Loading categories...</option>
          </select>
        </div>
        <div class="field">
          <label for="ra-part-name">Part Name</label>
          <select id="ra-part-name" name="part_name" required disabled>
            <option value="">Select part name</option>
          </select>
        </div>
        <div class="field"><label for="ra-oem">OEM Number (optional)</label><input id="ra-oem" name="oem_number" value="${esc(prefill.oem_number || "")}"/></div>
        <div class="field"><label for="ra-cond">Condition Preference</label><select id="ra-cond" name="condition_pref"><option value="any">Any</option><option value="new_oem">New OEM</option><option value="new_aftermarket">New Aftermarket</option><option value="refurbished">Refurbished</option><option value="used">Used</option></select></div>
        <div class="field"><label for="ra-qty">Quantity</label><input id="ra-qty" name="quantity" type="number" min="1" value="1" required/></div>
        <div class="field"><label for="ra-budget">Max Budget (₹, optional)</label><input id="ra-budget" name="budget_max" type="number" min="100"/></div>
        <div class="field"><label for="ra-loc">Location</label><input id="ra-loc" name="location" required value="${esc(state.user.city || "Pune")}"/></div>
        <div class="field"><label for="ra-exp">Expiry (hours)</label><input id="ra-exp" name="expires_in_hours" type="number" min="1" max="720" value="72"/></div>
        <div class="field full"><label for="ra-notes">Notes</label><textarea id="ra-notes" name="notes" placeholder="Specify brand preference, OEM code, or urgent delivery needs"></textarea></div>
        <div id="ra-form-error" class="alert alert-danger small-text full hidden" role="alert"></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Post Part Request</button></div>
      </form>
      `,
      (m) => {
        const gvPick = m.querySelector("#ra-gv-pick");
        const makeSel = m.querySelector("#ra-make");
        const modelSel = m.querySelector("#ra-model");
        const catSel = m.querySelector("#ra-part-category");
        const partSel = m.querySelector("#ra-part-name");
        const errBox = m.querySelector("#ra-form-error");

        const modelsByMake = new Map();
        const partsByCategory = new Map();

        const addModel = (make, model) => {
          const mk = (make || "").trim();
          const md = (model || "").trim();
          if (!mk || !md) return;
          if (!modelsByMake.has(mk)) modelsByMake.set(mk, new Set());
          modelsByMake.get(mk).add(md);
        };

        const addPart = (category, partName) => {
          const cat = (category || "").trim();
          const pn = (partName || "").trim();
          if (!cat || !pn) return;
          if (!partsByCategory.has(cat)) partsByCategory.set(cat, new Set());
          partsByCategory.get(cat).add(pn);
        };

        const populateModels = (selectedMake, targetModel = "") => {
          const mk = (selectedMake || "").trim();
          if (!mk) {
            modelSel.innerHTML = `<option value="">Select model</option>`;
            modelSel.value = "";
            modelSel.disabled = true;
            return;
          }
          const set = modelsByMake.get(mk) || new Set();
          const list = Array.from(set).sort((a, b) => a.localeCompare(b));
          if (targetModel && !list.some((x) => x.toLowerCase() === targetModel.toLowerCase())) {
            list.unshift(targetModel);
          }
          modelSel.innerHTML = [
            `<option value="">Select model</option>`,
            ...list.map((md) => `<option value="${esc(md)}">${esc(md)}</option>`),
          ].join("");
          const matched = list.find((x) => x.toLowerCase() === (targetModel || "").toLowerCase());
          modelSel.value = matched || "";
          modelSel.disabled = false;
        };

        const populateParts = (selectedCat, targetPart = "") => {
          const cat = (selectedCat || "").trim();
          if (!cat) {
            partSel.innerHTML = `<option value="">Select part name</option>`;
            partSel.value = "";
            partSel.disabled = true;
            return;
          }
          const set = partsByCategory.get(cat) || new Set();
          const list = Array.from(set).sort((a, b) => a.localeCompare(b));
          if (targetPart && !list.some((x) => x.toLowerCase() === targetPart.toLowerCase())) {
            list.unshift(targetPart);
          }
          partSel.innerHTML = [
            `<option value="">Select part name</option>`,
            ...list.map((pn) => `<option value="${esc(pn)}">${esc(pn)}</option>`),
          ].join("");
          const matched = list.find((x) => x.toLowerCase() === (targetPart || "").toLowerCase());
          partSel.value = matched || "";
          partSel.disabled = false;
        };

        const applySelectedGarage = () => {
          const opt = gvPick.selectedOptions[0];
          if (opt && opt.value) {
            m.querySelector("#ra-cat").value = opt.dataset.cat;
            m.querySelector("#ra-year").value = opt.dataset.year;
            const gMake = opt.dataset.make || "";
            const gModel = opt.dataset.model || "";
            addModel(gMake, gModel);
            const matchedMake = Array.from(modelsByMake.keys()).find((k) => k.toLowerCase() === gMake.toLowerCase()) || gMake;
            if (matchedMake && !Array.from(makeSel.options).some((o) => o.value === matchedMake)) {
              const extra = document.createElement("option");
              extra.value = matchedMake;
              extra.textContent = matchedMake;
              makeSel.appendChild(extra);
            }
            makeSel.value = matchedMake;
            populateModels(matchedMake, gModel);
          }
        };

        makeSel.addEventListener("change", () => {
          populateModels(makeSel.value, "");
        });

        catSel.addEventListener("change", () => {
          populateParts(catSel.value, "");
        });

        gvPick.addEventListener("change", applySelectedGarage);

        // Load master catalog data for Make -> Model and Part Category -> Part Name
        Promise.all([
          apiRequest("/api/catalog/motorcycles").catch(() => ({ motorcycles: [] })),
          apiRequest("/api/catalog/part-categories").catch(() => ({ categories: [] })),
          apiRequest("/api/catalog/parts").catch(() => ({ parts: [] })),
        ])
          .then(([motoRes, catRes, partsRes]) => {
            (motoRes.motorcycles || []).forEach((item) => {
              addModel(item.brand_name, item.model_name);
            });
            garageVehicles
              .filter((gv) => gv.vehicle.category === "bike")
              .forEach((gv) => addModel(gv.vehicle.make, gv.vehicle.model));
            if (prefill.make && prefill.model) {
              addModel(prefill.make, prefill.model);
            }

            const makes = Array.from(modelsByMake.keys()).sort((a, b) => a.localeCompare(b));
            makeSel.innerHTML = [
              `<option value="">Select make</option>`,
              ...makes.map((mk) => `<option value="${esc(mk)}">${esc(mk)}</option>`),
            ].join("");
            makeSel.disabled = false;

            (catRes.categories || []).forEach((c) => {
              if (c.name && !partsByCategory.has(c.name)) {
                partsByCategory.set(c.name, new Set());
              }
            });
            (partsRes.parts || []).forEach((p) => {
              addPart(p.category_name, p.part_name);
            });
            if (prefill.part_name) {
              const targetCat = prefill.part_category || (partsRes.parts || []).find((p) => (p.part_name || "").toLowerCase() === prefill.part_name.toLowerCase())?.category_name || "Brakes";
              addPart(targetCat, prefill.part_name);
              prefill._resolvedCategory = targetCat;
            }

            const categories = Array.from(partsByCategory.keys()).sort((a, b) => a.localeCompare(b));
            catSel.innerHTML = [
              `<option value="">Select part category</option>`,
              ...categories.map((ct) => `<option value="${esc(ct)}">${esc(ct)}</option>`),
            ].join("");
            catSel.disabled = false;

            if (gvPick.value) {
              applySelectedGarage();
            } else if (prefill.make) {
              const matchedMake = makes.find((k) => k.toLowerCase() === prefill.make.toLowerCase()) || prefill.make;
              makeSel.value = matchedMake;
              populateModels(matchedMake, prefill.model || "");
            } else {
              populateModels("", "");
            }

            const initCat = prefill._resolvedCategory || prefill.part_category || "";
            if (initCat) {
              const matchedCat = categories.find((c) => c.toLowerCase() === initCat.toLowerCase()) || initCat;
              catSel.value = matchedCat;
              populateParts(matchedCat, prefill.part_name || "");
            } else {
              populateParts("", "");
            }
          })
          .catch(() => {
            errBox.textContent = "Failed to load catalog dropdown options. Please close and try again.";
            errBox.classList.remove("hidden");
            makeSel.disabled = false;
            catSel.disabled = false;
          });

        const form = m.querySelector("#new-req-form");
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          errBox.classList.add("hidden");
          if (!makeSel.value || !modelSel.value || !catSel.value || !partSel.value) {
            errBox.textContent = "Please select Make, Model, Part Category, and Part Name.";
            errBox.classList.remove("hidden");
            return;
          }
          withSubmitLock(form, async () => {
            const fd = new FormData(form);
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
              showToast("Reverse auction request posted!", "success");
              loadRequests();
            } catch (err) {
              errBox.textContent = err.message;
              errBox.classList.remove("hidden");
              showToast(err.message, "error");
            }
          });
        });
      }
    );
  };

  const loadRequests = async () => {
    syncScopeTabs();
    const listEl = document.getElementById("ra-list");
    try {
      const data = await apiRequest(`/api/reverse-auction/requests?scope=${scope}`);
      if (!data.requests.length) {
        listEl.innerHTML = renderEmptyState(
          "No part requests in this view",
          scope === "mine"
            ? "Post a spare-part request or check Matching Open Requests if you sell parts."
            : "No matching open requests right now.",
          `<button type="button" id="ra-empty-post" class="btn btn-primary btn-sm">+ Post Part Request</button>`
        );
        listEl.querySelector("#ra-empty-post")?.addEventListener("click", () => openNewRequestModal());
        return;
      }

      listEl.innerHTML = data.requests
        .map((r) => {
          const isBuyer = r.buyer_id === state.user.id;
          const isActiveReq = ["open", "quoted", "reopened"].includes(r.status);
          const canQuote = isSeller && !isBuyer && isActiveReq;
          const canReopen = (isBuyer || isAdmin) && ["open", "quoted", "expired"].includes(r.status);
          const canCancel = (isBuyer || isAdmin) && isActiveReq;
          return `
          <article class="card">
            <div class="flex-between">
              <div>
                <h2 class="h2">#${r.id} • ${esc(r.part_name)} (Qty: ${r.quantity})</h2>
                <p class="small-text muted">
                  Vehicle: ${esc(r.year)} ${esc(r.make)} ${esc(r.model)} ${esc(r.variant || "")} (${esc(r.vehicle_category)})
                  ${r.oem_number ? `• OEM: <code>${esc(r.oem_number)}</code>` : ""}
                  • Condition Pref: ${esc(r.condition_pref)} • Location: ${esc(r.location)}
                  • Buyer: ${esc(r.buyer_name)}
                </p>
              </div>
              <div style="text-align:right;">
                ${renderStatusBadge(r.status)}
                <div class="small-text muted" style="margin-top:4px;">⏱ ${esc(timeLeftLabel(r))}</div>
                ${r.budget_max ? `<div class="small-text">Target Budget: ${formatINR(r.budget_max)}</div>` : ""}
              </div>
            </div>
            ${r.notes ? `<p class="small-text">${esc(r.notes)}</p>` : ""}

            <div class="flex-row" style="margin:8px 0;">
              ${canQuote ? `<button type="button" class="btn btn-primary btn-sm quote-btn" data-req-id="${r.id}">Submit Seller Quotation</button>` : ""}
              ${canReopen ? `<button type="button" class="btn btn-secondary btn-sm reopen-btn" data-req-id="${r.id}">↻ Reopen Request (+72h)</button>` : ""}
              ${canCancel ? `<button type="button" class="btn btn-ghost btn-sm cancel-req-btn" data-req-id="${r.id}">✕ Cancel Request</button>` : ""}
              ${!isBuyer ? `<button type="button" class="btn btn-ghost btn-sm chat-ra-btn" data-req-id="${r.id}" data-user-id="${r.buyer_id}" data-part="${esc(r.part_name)}">💬 Message Buyer</button>` : ""}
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
                        const qOpen = isActiveReq && !["accepted", "rejected", "withdrawn"].includes(q.status);
                        const isQuotingSeller = q.seller_id === state.user.id;
                        const canCounter = qOpen && (isBuyer || isQuotingSeller || isAdmin);
                        const canAccept = qOpen && (isBuyer || isAdmin);
                        const canWithdraw = qOpen && (isQuotingSeller || isAdmin);
                        const latestCo = q.counter_offers?.length ? q.counter_offers[q.counter_offers.length - 1] : null;
                        const canRespondCounter =
                          qOpen &&
                          latestCo &&
                          latestCo.status === "pending" &&
                          ((latestCo.sender_role === "buyer" && (isQuotingSeller || isAdmin)) ||
                            (latestCo.sender_role === "seller" && (isBuyer || isAdmin)));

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
                            Unit: ${formatINR(q.effective_unit_price)} × ${r.quantity}<br/>
                            Delivery: ${formatINR(q.delivery_fee)}<br/>
                            <strong>Total: ${formatINR(q.effective_total)}</strong>
                          </td>
                          <td class="small-text">${esc(q.warranty_terms)}<div class="muted">${q.delivery_days} day(s)</div></td>
                          <td>
                            ${renderStatusBadge(q.status)}
                            ${q.counter_offers
                              .map((co) => `<div class="small-text muted">${esc(co.sender_role)}: ${formatINR(co.proposed_price)} (${esc(co.status)})${co.message ? ` — “${esc(co.message)}”` : ""}</div>`)
                              .join("")}
                          </td>
                          <td>
                            <div class="stack" style="gap:6px;">
                              ${canRespondCounter ? `
                                <button type="button" class="btn btn-success btn-sm co-resp-btn" data-quote-id="${q.id}" data-action="accepted">✓ Accept Counter (${formatINR(latestCo.proposed_price)})</button>
                                <button type="button" class="btn btn-danger btn-sm co-resp-btn" data-quote-id="${q.id}" data-action="rejected">✕ Decline Counter</button>
                              ` : ""}
                              ${canCounter ? `<button type="button" class="btn btn-secondary btn-sm counter-btn" data-quote-id="${q.id}" data-unit="${q.effective_unit_price}">Counteroffer</button>` : ""}
                              ${canAccept ? `<button type="button" class="btn btn-primary btn-sm accept-btn" data-quote-id="${q.id}" data-unit="${q.effective_unit_price}" data-qty="${r.quantity}" data-deliv="${q.delivery_fee}" data-total="${q.effective_total}">Accept (Simulated Order)</button>` : ""}
                              ${canWithdraw ? `<button type="button" class="btn btn-ghost btn-sm withdraw-btn" data-quote-id="${q.id}">Withdraw Quote</button>` : ""}
                              ${isBuyer && !isQuotingSeller ? `<button type="button" class="btn btn-ghost btn-sm chat-ra-btn" data-req-id="${r.id}" data-user-id="${q.seller_id}" data-part="${esc(r.part_name)}">💬 Message Seller</button>` : ""}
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

      listEl.querySelectorAll(".cancel-req-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          try {
            await apiRequest(`/api/reverse-auction/requests/${btn.dataset.reqId}/cancel`, { method: "POST" });
            showToast("Part request cancelled.", "info");
            loadRequests();
          } catch (err) {
            showToast(err.message, "error");
          }
        });
      });

      listEl.querySelectorAll(".withdraw-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          try {
            await apiRequest(`/api/reverse-auction/quotations/${btn.dataset.quoteId}/withdraw`, { method: "POST" });
            showToast("Quotation withdrawn.", "info");
            loadRequests();
          } catch (err) {
            showToast(err.message, "error");
          }
        });
      });

      listEl.querySelectorAll(".co-resp-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          try {
            await apiRequest(`/api/reverse-auction/quotations/${btn.dataset.quoteId}/counter/respond`, {
              method: "POST",
              body: { action: btn.dataset.action },
            });
            showToast(`Counteroffer ${btn.dataset.action}!`, btn.dataset.action === "accepted" ? "success" : "info");
            loadRequests();
          } catch (err) {
            showToast(err.message, "error");
          }
        });
      });

      listEl.querySelectorAll(".chat-ra-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          try {
            const res = await apiRequest("/api/conversations", {
              method: "POST",
              body: {
                context_type: "part_request",
                context_id: Number(btn.dataset.reqId),
                recipient_user_id: Number(btn.dataset.userId),
                initial_message: `Regarding Reverse Auction Request #${btn.dataset.reqId} (${btn.dataset.part})`,
              },
            });
            window.appNavigate(`/messages?conv=${res.conversation.id}`);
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
            const form = m.querySelector("#quote-form");
            form.addEventListener("submit", (e) => {
              e.preventDefault();
              withSubmitLock(form, async () => {
                const fd = new FormData(form);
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
            const form = m.querySelector("#counter-form");
            form.addEventListener("submit", (e) => {
              e.preventDefault();
              withSubmitLock(form, async () => {
                const fd = new FormData(form);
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
      });

      listEl.querySelectorAll(".accept-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          openModal("Confirm Simulated Order Acceptance", `
            <div class="alert alert-demo" style="margin-bottom:12px;">
              <strong>SIMULATED ORDER CONFIRMATION:</strong><br/>
              Unit Price: ${formatINR(btn.dataset.unit)} × ${esc(btn.dataset.qty)} + Delivery ${formatINR(btn.dataset.deliv)} = <strong>${formatINR(btn.dataset.total)}</strong>.<br/>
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
            const form = m.querySelector("#accept-quote-form");
            form.addEventListener("submit", (e) => {
              e.preventDefault();
              withSubmitLock(form, async () => {
                const fd = new FormData(form);
                try {
                  const res = await apiRequest(`/api/reverse-auction/quotations/${btn.dataset.quoteId}/accept`, {
                    method: "POST",
                    body: { confirm_simulated_order: true, payment_method: fd.get("payment_method") },
                  });
                  closeModal();
                  showToast(`Simulated Order #${res.order.id} created! Ref: ${res.order.simulated_payment?.simulated_ref || ""}`, "success");
                  loadRequests();
                } catch (err) {
                  showToast(err.message, "error");
                }
              });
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

  document.getElementById("btn-new-part-req").addEventListener("click", () => openNewRequestModal());

  await loadRequests();

  if (qs.get("new") === "1") {
    openNewRequestModal({
      make: qs.get("make") || "",
      model: qs.get("model") || "",
      year: qs.get("year") || "2024",
      part_name: qs.get("part_name") || "",
      oem_number: qs.get("oem_number") || "",
      garage_vehicle_id: qs.get("garage_vehicle_id") || "",
    });
  }
}
