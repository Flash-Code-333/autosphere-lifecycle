import { apiRequest, state, uploadFile } from "../api.js";
import {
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
} from "../components.js";

export async function renderGarage(container) {
  if (!state.user) {
    container.innerHTML = renderEmptyState(
      "Sign in to access My Garage",
      "Manage multiple cars and bikes, service records, maintenance reminders, fuel/repair expenses, RC/Insurance/PUC documents, and shareable resale summaries.",
      `<a href="/account" data-link class="btn btn-primary">Sign In / Register</a>`
    );
    return;
  }

  container.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Ownership &amp; Maintenance</span>
        <h1 class="h1" style="margin-top:10px;">My Garage</h1>
        <p class="muted">Complete ownership dashboard: vehicle health, service history, parts replacements, reminders, expenses &amp; documents.</p>
      </div>
      <button type="button" id="btn-add-garage-vehicle" class="btn btn-primary">+ Add Vehicle to Garage</button>
    </div>
    <div id="garage-root"><div class="state-box"><div class="spinner"></div><p>Loading your vehicles...</p></div></div>
  `;

  let selectedId = null;

  const loadGarage = async () => {
    const root = document.getElementById("garage-root");
    try {
      const data = await apiRequest("/api/garage/vehicles");
      if (!data.vehicles.length) {
        root.innerHTML = renderEmptyState("Your garage is empty", "Add an existing car or bike you own (or add any listing from the marketplace).");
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

      root.innerHTML = `
        <div class="flex-row section-block">
          ${data.vehicles
            .map((item) => {
              const g = item.garage_vehicle;
              const v = item.vehicle;
              const isAct = g.id === selectedId;
              return `<button type="button" class="btn ${isAct ? "btn-primary" : "btn-secondary"} btn-sm garage-tab" data-id="${g.id}">
                ${v.category === "bike" ? "🏍" : "🚗"} ${esc(g.nickname || `${v.year} ${v.make} ${v.model}`)}
              </button>`;
            })
            .join("")}
        </div>

        <div class="card section-block">
          <div class="flex-between">
            <div>
              <h2 class="h2">${esc(veh.year)} ${esc(veh.make)} ${esc(veh.model)} ${esc(veh.variant || "")}</h2>
              <p class="small-text muted tabular">
                Odometer: ${formatKm(gv.current_odometer)} • ${esc(veh.fuel_type)} • ${esc(veh.transmission)} • Source: ${esc(gv.acquired_source)}
              </p>
            </div>
            <div class="flex-row">
              ${renderStatusBadge(hs.status)}
              <a href="/parts?garage_vehicle_id=${gv.id}" data-link class="btn btn-primary btn-sm">⚙ Find Compatible Parts</a>
              <button type="button" id="btn-share-summary" class="btn btn-secondary btn-sm">🔗 ${gv.share_enabled ? "Resale Share Link" : "Enable Resale Summary"}</button>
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
          ${gv.share_enabled && gv.share_token ? `
            <div class="alert alert-info small-text" style="margin-top:12px;">
              <strong>Sanitized Resale Summary Link Active:</strong>
              <a href="/garage/shared/${esc(gv.share_token)}" data-link>/garage/shared/${esc(gv.share_token)}</a>
              (Private RC/Insurance files &amp; contact info remain strictly hidden.)
            </div>` : ""}
        </div>

        <div class="grid grid-2 section-block">
          <div class="card">
            <div class="card-header">
              <h3 class="h3">Chronological Service &amp; Repair History</h3>
              <button type="button" id="btn-add-service" class="btn btn-secondary btn-sm">+ Log Service</button>
            </div>
            <p class="small-text muted">Clearly distinguishes <code>user_entered</code> vs <code>provider_verified</code> records.</p>
            ${active.services.length ? `
              <div class="stack">
                ${active.services
                  .map(
                    (s) => `
                  <div style="border-top:1px solid var(--border);padding-top:8px;">
                    <div class="flex-between">
                      <strong>${formatDate(s.service_date)} • ${esc(s.workshop_name)}</strong>
                      <span>${renderBadge(s.record_source === "provider_verified" ? "Provider Verified" : "User Entered", s.record_source === "provider_verified" ? "success" : "info", s.record_source === "provider_verified" ? "✓" : "✎")}</span>
                    </div>
                    <div class="small-text">${esc(s.work_performed)}</div>
                    <div class="small-text muted tabular">${formatKm(s.odometer_km)} • Cost: ${formatINR(s.total_cost)}</div>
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
                    ${r.computed_status !== "completed" ? `<button type="button" class="btn btn-ghost btn-sm complete-rem-btn" data-id="${r.id}">Done</button>` : ""}
                  </div>
                </div>`
                )
                .join("")}
            </div>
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
              ${active.expenses
                .slice(0, 5)
                .map(
                  (e) => `
                <div class="flex-between small-text" style="border-top:1px solid var(--border);padding-top:6px;">
                  <span>${formatDate(e.expense_date)} • <strong>${esc(e.category)}</strong> — ${esc(e.description || "")}</span>
                  <strong class="tabular">${formatINR(e.amount)}</strong>
                </div>`
                )
                .join("")}
            </div>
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
                  <div class="flex-between">
                    <span>${formatDate(rep.replaced_date)} • <strong>${esc(rep.part_name)}</strong> (${esc(rep.part_type)})</span>
                    <span>${formatINR(rep.cost)}</span>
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
          loadGarage();
        });
      });

      root.querySelectorAll(".complete-rem-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          try {
            await apiRequest(`/api/garage/reminders/${btn.dataset.id}`, {
              method: "PATCH",
              body: { status: "completed" },
            });
            showToast("Reminder marked completed!", "success");
            loadGarage();
          } catch (err) {
            showToast(err.message, "error");
          }
        });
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

      document.getElementById("btn-add-service").addEventListener("click", () => {
        openModal("Log Service Record", `
          <form id="g-svc-form" class="form-grid">
            <div class="field"><label>Date</label><input name="service_date" type="date" required value="${new Date().toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${gv.current_odometer}"/></div>
            <div class="field"><label>Workshop Name</label><input name="workshop_name" required placeholder="e.g. Authorized Service / Local Garage"/></div>
            <div class="field"><label>Total Cost (₹)</label><input name="total_cost" type="number" required min="0" value="4500"/></div>
            <div class="field full"><label>Work Performed</label><textarea name="work_performed" required placeholder="Engine oil change, filter replacement, brake cleaning"></textarea></div>
            <div class="field"><label>Replaced Part Name (optional)</label><input name="replaced_part_name" placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Part Type</label><select name="replaced_part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Service Entry</button></div>
          </form>
        `, (m) => {
          m.querySelector("#g-svc-form").addEventListener("submit", async (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            try {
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

      document.getElementById("btn-add-expense").addEventListener("click", () => {
        openModal("Log Vehicle Expense", `
          <form id="g-exp-form" class="form-grid">
            <div class="field"><label>Date</label><input name="expense_date" type="date" required value="${new Date().toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Category</label><select name="category"><option value="fuel">Fuel</option><option value="repair">Repair</option><option value="maintenance">Maintenance</option><option value="insurance">Insurance</option><option value="accessory">Accessory</option><option value="tax_fee">Tax / Fee</option></select></div>
            <div class="field"><label>Amount (₹)</label><input name="amount" type="number" required min="1" value="2000"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" value="${gv.current_odometer}"/></div>
            <div class="field full"><label>Description</label><input name="description" placeholder="e.g. Full tank petrol / Insurance renewal"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Expense</button></div>
          </form>
        `, (m) => {
          m.querySelector("#g-exp-form").addEventListener("submit", async (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            try {
              await apiRequest(`/api/garage/vehicles/${gv.id}/expenses`, {
                method: "POST",
                body: {
                  expense_date: fd.get("expense_date"),
                  category: fd.get("category"),
                  amount: Number(fd.get("amount")),
                  odometer_km: fd.get("odometer_km") ? Number(fd.get("odometer_km")) : null,
                  description: fd.get("description") || null,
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

      document.getElementById("btn-add-reminder").addEventListener("click", () => {
        openModal("Add Maintenance Reminder", `
          <form id="g-rem-form" class="form-grid">
            <div class="field full"><label>Title</label><input name="title" required placeholder="e.g. Coolant Flush & Belt Check"/></div>
            <div class="field"><label>Category</label><input name="category" required value="maintenance"/></div>
            <div class="field"><label>Due Date</label><input name="due_date" type="date"/></div>
            <div class="field"><label>Due Odometer (km)</label><input name="due_odometer" type="number" value="${gv.current_odometer + 5000}"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Create Reminder</button></div>
          </form>
        `, (m) => {
          m.querySelector("#g-rem-form").addEventListener("submit", async (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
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
          m.querySelector("#g-doc-form").addEventListener("submit", async (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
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

      document.getElementById("btn-add-replacement").addEventListener("click", () => {
        openModal("Log Replaced Part", `
          <form id="g-rep-form" class="form-grid">
            <div class="field"><label>Part Name</label><input name="part_name" required placeholder="e.g. Front Brake Pads"/></div>
            <div class="field"><label>Brand</label><input name="brand" placeholder="e.g. Bosch, OEM"/></div>
            <div class="field"><label>Part Type</label><select name="part_type"><option value="oem">OEM</option><option value="aftermarket">Aftermarket</option><option value="used">Used</option></select></div>
            <div class="field"><label>Date</label><input name="replaced_date" type="date" required value="${new Date().toISOString().slice(0, 10)}"/></div>
            <div class="field"><label>Odometer (km)</label><input name="odometer_km" type="number" required value="${gv.current_odometer}"/></div>
            <div class="field"><label>Cost (₹)</label><input name="cost" type="number" required min="0" value="1800"/></div>
            <div class="field full"><button type="submit" class="btn btn-primary">Save Replacement</button></div>
          </form>
        `, (m) => {
          m.querySelector("#g-rep-form").addEventListener("submit", async (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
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
    } catch (err) {
      root.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
    }
  };

  document.getElementById("btn-add-garage-vehicle").addEventListener("click", () => {
    openModal("Add External or Existing Vehicle to My Garage", `
      <form id="add-gv-form" class="form-grid">
        <div class="field"><label>Category</label><select name="category"><option value="car">Car</option><option value="bike">Bike</option></select></div>
        <div class="field"><label>Year</label><input name="year" type="number" min="1980" max="2027" value="2021" required/></div>
        <div class="field"><label>Make</label><input name="make" required placeholder="e.g. Maruti Suzuki"/></div>
        <div class="field"><label>Model</label><input name="model" required placeholder="e.g. Swift"/></div>
        <div class="field"><label>Variant</label><input name="variant" placeholder="e.g. ZXi"/></div>
        <div class="field"><label>Current Odometer (km)</label><input name="current_odometer" type="number" min="0" value="22000" required/></div>
        <div class="field"><label>Fuel</label><input name="fuel_type" value="Petrol" required/></div>
        <div class="field"><label>Transmission</label><input name="transmission" value="Manual" required/></div>
        <div class="field"><label>Purchase Price (₹, optional)</label><input name="purchase_price" type="number" min="0"/></div>
        <div class="field"><label>Nickname (optional)</label><input name="nickname" placeholder="e.g. Daily Commuter"/></div>
        <div class="field full"><button type="submit" class="btn btn-primary">Add Vehicle &amp; Generate Smart Reminders</button></div>
      </form>
    `, (m) => {
      m.querySelector("#add-gv-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        try {
          const created = await apiRequest("/api/garage/vehicles", {
            method: "POST",
            body: {
              category: fd.get("category"),
              year: Number(fd.get("year")),
              make: fd.get("make"),
              model: fd.get("model"),
              variant: fd.get("variant") || null,
              current_odometer: Number(fd.get("current_odometer")),
              fuel_type: fd.get("fuel_type"),
              transmission: fd.get("transmission"),
              purchase_price: fd.get("purchase_price") ? Number(fd.get("purchase_price")) : null,
              nickname: fd.get("nickname") || null,
            },
          });
          selectedId = created.garage_vehicle.id;
          closeModal();
          showToast("Vehicle added with smart maintenance reminders!", "success");
          loadGarage();
        } catch (err) {
          showToast(err.message, "error");
        }
      });
    });
  });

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
