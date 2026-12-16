import { apiRequest, hasRole, state, uploadFile } from "../api.js";
import {
  authReturnHref,
  esc,
  formatDate,
  formatINR,
  formatKm,
  renderBadge,
  renderEmptyState,
  renderStatusBadge,
  showToast,
  withSubmitLock,
} from "../components.js";

export async function renderInspections(container) {
  if (!state.user) {
    container.innerHTML = renderEmptyState(
      "Sign in to manage Pre-Purchase Inspections (PPI/PDI)",
      "Customers, inspectors, garage partners, and admins can track inspection bookings, 12-section checklists, evidence, and PDF reports.",
      `<a href="${esc(authReturnHref())}" data-link class="btn btn-primary">Sign In</a>`
    );
    return;
  }

  const qs = new URLSearchParams(window.location.search);
  let activeBookingId = qs.get("booking") ? Number(qs.get("booking")) : null;
  let detailReqSeq = 0;
  const isStaff = hasRole("inspector", "garage_partner", "admin");

  container.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Verified Diagnostics &amp; Evidence</span>
        <h1 class="h1" style="margin-top:10px;">Pre-Purchase Inspections (PPI / PDI)</h1>
        <p class="muted">12-section component checklist, photo evidence, repair estimates, and admin-reviewed BUY / NEGOTIATE / AVOID reports.</p>
      </div>
      <div class="flex-row">
        <button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="mine">My Bookings</button>
        ${isStaff ? `<button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="assigned">Assigned to Me</button>` : ""}
        ${hasRole("admin") ? `<button type="button" class="btn btn-secondary btn-sm scope-tab" data-scope="all">All Bookings (Admin)</button>` : ""}
      </div>
    </div>

    <div class="alert alert-warn section-block small-text">
      <strong>Inspection Integrity Policy:</strong> Items marked <code>not_tested</code> or <code>not_checked</code> NEVER count as passed.
      A visual inspection is not a full mechanical diagnosis and cannot guarantee hidden defects do not exist.
    </div>

    <div class="inspections-layout">
      <div class="card">
        <h2 class="h3">Inspection Bookings</h2>
        <div id="insp-list" class="stack"><div class="spinner"></div></div>
      </div>
      <div id="insp-detail" class="card">
        <p class="muted">Select an inspection booking on the left to view checklist findings, evidence, and report.</p>
      </div>
    </div>
  `;

  let currentScope = hasRole("inspector", "garage_partner") && !hasRole("admin") ? "assigned" : "mine";

  const syncSelectionUI = () => {
    container.querySelectorAll(".scope-tab").forEach((btn) => {
      const isCur = btn.dataset.scope === currentScope;
      btn.classList.toggle("btn-primary", isCur);
      btn.classList.toggle("btn-secondary", !isCur);
      btn.setAttribute("aria-pressed", String(isCur));
    });
    container.querySelectorAll(".insp-item-btn").forEach((btn) => {
      const isAct = Number(btn.dataset.id) === Number(activeBookingId);
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-pressed", String(isAct));
      if (isAct) {
        btn.setAttribute("aria-current", "true");
      } else {
        btn.removeAttribute("aria-current");
      }
    });
  };

  const loadList = async (preserveDetail = false) => {
    const listEl = document.getElementById("insp-list");
    const detailEl = document.getElementById("insp-detail");
    syncSelectionUI();
    try {
      const data = await apiRequest(`/api/inspections/bookings?scope=${currentScope}`);
      if (!data.bookings.length) {
        activeBookingId = null;
        listEl.innerHTML = `<p class="small-text muted">No bookings in '${esc(currentScope)}' view. Book a PPI from any motorcycle listing or Evaluate a Bike.</p>`;
        if (!preserveDetail && detailEl) {
          delete detailEl.dataset.loaded;
          detailEl.classList.remove("is-loading");
          detailEl.innerHTML = `<p class="muted">No inspection bookings found in this view.</p>`;
        }
        return;
      }
      if (!activeBookingId || !data.bookings.some((b) => Number(b.id) === Number(activeBookingId))) {
        if (!preserveDetail) {
          activeBookingId = Number(data.bookings[0].id);
        }
      }
      listEl.innerHTML = data.bookings
        .map(
          (b) => `
          <button type="button" class="insp-item-btn${Number(b.id) === Number(activeBookingId) ? " active" : ""}" data-id="${b.id}" aria-pressed="${Number(b.id) === Number(activeBookingId) ? "true" : "false"}">
            <div class="flex-between">
              <strong>#${b.id} • ${esc(b.year)} ${esc(b.make)} ${esc(b.model)}</strong>
              ${renderStatusBadge(b.status)}
            </div>
            <div class="small-text muted">${esc(b.location)} • Preferred: ${formatDate(b.preferred_date)}</div>
            <div class="small-text muted">Fee: ${formatINR(b.fee_amount)} (${esc(b.payment_status)})</div>
          </button>`
        )
        .join("");
      listEl.querySelectorAll(".insp-item-btn").forEach((btn) => {
        btn.addEventListener("click", () => loadDetail(btn.dataset.id));
      });
      syncSelectionUI();
      if (!preserveDetail && activeBookingId) {
        await loadDetail(activeBookingId);
      }
    } catch (err) {
      listEl.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
    }
  };

  const loadDetail = async (bookingId) => {
    const detailEl = document.getElementById("insp-detail");
    activeBookingId = Number(bookingId);
    syncSelectionUI();
    const reqSeq = ++detailReqSeq;

    if (detailEl.dataset.loaded === "1") {
      detailEl.classList.add("is-loading");
    } else {
      detailEl.innerHTML = `<div class="spinner"></div>`;
    }
    try {
      const d = await apiRequest(`/api/inspections/bookings/${bookingId}`);
      if (reqSeq !== detailReqSeq) return;
      detailEl.classList.remove("is-loading");
      detailEl.dataset.loaded = "1";
      const b = d.booking;
      const v = d.vehicle;
      const latestAssign = d.assignments[0] || null;
      const canInspect =
        hasRole("admin") ||
        (latestAssign &&
          latestAssign.assignee_user_id === state.user.id &&
          (latestAssign.assignee_type !== "garage_partner" || latestAssign.acceptance_state === "accepted"));
      const canRespond =
        latestAssign && latestAssign.assignee_user_id === state.user.id && latestAssign.acceptance_state === "pending";

      const reportHtml = d.report
        ? `
          <div class="alert ${d.report.recommendation === "BUY" ? "alert-success" : d.report.recommendation === "AVOID" ? "alert-danger" : "alert-warn"}">
            <div class="flex-between">
              <div>
                <strong>Recommendation: ${esc(d.report.recommendation)}</strong> (Report v${d.report.version} • ${esc(d.report.report_date)})
              </div>
              ${renderStatusBadge(d.report.review_status)}
            </div>
            <p style="margin-top:6px;">${esc(d.report.recommendation_reasons)}</p>
            <p class="small-text">
              <strong>Estimated Repair Band:</strong> ${formatINR(d.report.repair_total_low)} – ${formatINR(d.report.repair_total_high)}<br/>
              <strong>Assumptions:</strong> ${esc(d.report.repair_assumptions)}
            </p>
            ${d.report.market_val_low !== null ? `
              <p class="small-text">
                <strong>Market Range:</strong> ${formatINR(d.report.market_val_low)} – ${formatINR(d.report.market_val_high)}
                | <strong>Negotiation Band:</strong> ${formatINR(d.report.negotiation_low)} – ${formatINR(d.report.negotiation_high)}<br/>
                <em>Basis: ${esc(d.report.valuation_basis)}</em>
              </p>` : `<p class="small-text"><em>${esc(d.report.valuation_basis || "Market valuation omitted due to sparse comparables.")}</em></p>`}
            <p class="small-text"><strong>Limitations:</strong> ${esc(d.report.limitations)}</p>
            <a href="/api/inspections/bookings/${b.id}/report.pdf" target="_blank" class="btn btn-secondary btn-sm">⬇ Download PDF Report</a>
          </div>`
        : `<div class="alert alert-info small-text">
             ${d.pending_report_count > 0 ? "An inspection report was submitted and is awaiting admin review/approval." : "No formal report submitted yet."}
           </div>`;

      detailEl.innerHTML = `
        <div class="flex-between" style="margin-bottom:10px;">
          <div>
            <h2 class="h2">Booking #${b.id} — ${esc(v.year)} ${esc(v.make)} ${esc(v.model)}</h2>
            <p class="small-text muted">${formatKm(v.odometer_km)} • ${esc(b.location)} • Customer: ${esc(d.customer.full_name)}</p>
          </div>
          ${renderStatusBadge(b.status)}
        </div>

        ${latestAssign ? `
          <div class="alert alert-info small-text" style="margin-bottom:10px;">
            <strong>Assigned To:</strong> ${esc(latestAssign.assignee_name)} (${esc(latestAssign.assignee_type)}) —
            Acceptance: ${renderStatusBadge(latestAssign.acceptance_state)}
            ${canRespond ? `
              <div class="flex-row" style="margin-top:8px;">
                <button type="button" class="btn btn-success btn-sm" id="btn-accept-assign">Accept Assignment</button>
                <button type="button" class="btn btn-danger btn-sm" id="btn-reject-assign">Reject Assignment</button>
              </div>` : ""}
          </div>` : `<div class="alert alert-warn small-text" style="margin-bottom:10px;">Awaiting admin assignment to an inspector or garage partner.</div>`}

        ${reportHtml}

        <div class="flex-between" style="margin:14px 0 8px;">
          <h3 class="h3">12-Section Checklist (${d.checklist_summary.checked}/${d.checklist_summary.total} checked, ${d.checklist_summary.not_tested_or_unchecked} not tested)</h3>
        </div>

        <form id="checklist-form" class="stack">
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Component</th>
                  <th>State</th>
                  <th>Condition</th>
                  <th>Severity</th>
                  <th>Repair Est (₹)</th>
                  <th>Defect / Remarks</th>
                </tr>
              </thead>
              <tbody>
                ${d.checklist
                  .map(
                    (c) => `
                  <tr data-key="${esc(c.item_key)}">
                    <td><strong>${esc(c.item_label)}</strong><div class="small-text muted">${esc(c.section.replaceAll("_", " "))}</div></td>
                    <td>
                      <select class="ck-state" ${canInspect ? "" : "disabled"}>
                        <option value="not_tested" ${c.state === "not_tested" ? "selected" : ""}>not_tested</option>
                        <option value="not_checked" ${c.state === "not_checked" ? "selected" : ""}>not_checked</option>
                        <option value="not_applicable" ${c.state === "not_applicable" ? "selected" : ""}>not_applicable</option>
                        <option value="checked" ${c.state === "checked" ? "selected" : ""}>checked</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-cond" ${canInspect ? "" : "disabled"}>
                        <option value="na" ${c.condition_rating === "na" ? "selected" : ""}>na</option>
                        <option value="good" ${c.condition_rating === "good" ? "selected" : ""}>good</option>
                        <option value="fair" ${c.condition_rating === "fair" ? "selected" : ""}>fair</option>
                        <option value="attention" ${c.condition_rating === "attention" ? "selected" : ""}>attention</option>
                        <option value="critical" ${c.condition_rating === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td>
                      <select class="ck-sev" ${canInspect ? "" : "disabled"}>
                        <option value="none" ${c.severity === "none" ? "selected" : ""}>none</option>
                        <option value="minor" ${c.severity === "minor" ? "selected" : ""}>minor</option>
                        <option value="moderate" ${c.severity === "moderate" ? "selected" : ""}>moderate</option>
                        <option value="major" ${c.severity === "major" ? "selected" : ""}>major</option>
                        <option value="critical" ${c.severity === "critical" ? "selected" : ""}>critical</option>
                      </select>
                    </td>
                    <td style="min-width:130px;">
                      <input type="number" class="ck-low" value="${c.repair_est_low}" min="0" placeholder="Min" style="width:60px;" ${canInspect ? "" : "disabled"} />
                      <input type="number" class="ck-high" value="${c.repair_est_high}" min="0" placeholder="Max" style="width:60px;" ${canInspect ? "" : "disabled"} />
                    </td>
                    <td style="min-width:160px;">
                      <input type="text" class="ck-defect" value="${esc(c.defect_description || c.remarks || "")}" placeholder="Findings / remarks" ${canInspect ? "" : "disabled"} />
                    </td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
          ${canInspect ? `<button type="submit" class="btn btn-primary btn-sm" style="align-self:flex-start;">Save Checklist Progress</button>` : ""}
        </form>

        <div class="section-block" style="margin-top:16px;">
          <h3 class="h3">Photo Evidence (${d.evidence.length})</h3>
          <div class="grid grid-3" style="margin-bottom:10px;">
            ${d.evidence
              .map(
                (ev) => `
              <div class="card" style="padding:8px;">
                <img src="${esc(ev.url)}" alt="${esc(ev.caption)}" style="width:100%;height:110px;object-fit:cover;border-radius:6px;" />
                <div class="small-text" style="margin-top:4px;">${esc(ev.caption)}</div>
              </div>`
              )
              .join("") || `<p class="small-text muted">No evidence uploaded yet.</p>`}
          </div>
          ${canInspect ? `
            <form id="evidence-form" class="flex-row">
              <input type="file" id="ev-file" accept="image/jpeg,image/png,image/webp" required />
              <input type="text" id="ev-caption" placeholder="Caption linked to finding" required style="padding:6px 10px;border:1px solid var(--border-strong);border-radius:6px;" />
              <button type="submit" class="btn btn-secondary btn-sm">Upload Evidence</button>
            </form>` : ""}
        </div>

        ${canInspect ? `
          <form id="submit-report-form" class="card" style="background:var(--surface-alt);margin-top:14px;">
            <h3 class="h3">Submit / Update PPI Report for Admin Approval</h3>
            <div class="form-grid">
              <div class="field">
                <label for="rep-rec">Recommendation</label>
                <select id="rep-rec" name="recommendation">
                  <option value="BUY">BUY</option>
                  <option value="NEGOTIATE" selected>NEGOTIATE</option>
                  <option value="AVOID">AVOID</option>
                </select>
              </div>
              <div class="field full">
                <label for="rep-reasons">Reasons &amp; Key Findings</label>
                <textarea id="rep-reasons" name="recommendation_reasons" required placeholder="Summarize verified strengths, defects, and items not tested"></textarea>
              </div>
              <div class="field full">
                <label for="rep-assump">Repair Estimate Assumptions</label>
                <input id="rep-assump" name="repair_assumptions" required value="Estimates based on aftermarket/OEM workshop parts & local labour bands." />
              </div>
              <div class="field full">
                <button type="submit" class="btn btn-primary btn-sm">Submit Report Version</button>
              </div>
            </div>
          </form>` : ""}
      `;

      if (canRespond) {
        detailEl.querySelector("#btn-accept-assign").addEventListener("click", async () => {
          try {
            await apiRequest(`/api/inspections/bookings/${b.id}/respond`, {
              method: "POST",
              body: { acceptance_state: "accepted", response_note: "Accepted by partner" },
            });
            showToast("Assignment accepted!", "success");
            await loadDetail(b.id);
            loadList(true);
          } catch (err) {
            showToast(err.message, "error");
          }
        });
        detailEl.querySelector("#btn-reject-assign").addEventListener("click", async () => {
          try {
            await apiRequest(`/api/inspections/bookings/${b.id}/respond`, {
              method: "POST",
              body: { acceptance_state: "rejected", response_note: "Unavailable for slot" },
            });
            showToast("Assignment rejected.", "info");
            await loadDetail(b.id);
            loadList(true);
          } catch (err) {
            showToast(err.message, "error");
          }
        });
      }

      if (canInspect) {
        detailEl.querySelector("#checklist-form").addEventListener("submit", async (e) => {
          e.preventDefault();
          await withSubmitLock(e.target, async () => {
            const items = [];
            detailEl.querySelectorAll("tbody tr[data-key]").forEach((tr) => {
              items.push({
                item_key: tr.dataset.key,
                state: tr.querySelector(".ck-state").value,
                condition_rating: tr.querySelector(".ck-cond").value,
                severity: tr.querySelector(".ck-sev").value,
                repair_est_low: Number(tr.querySelector(".ck-low").value || 0),
                repair_est_high: Number(tr.querySelector(".ck-high").value || 0),
                defect_description: tr.querySelector(".ck-defect").value || null,
              });
            });
            try {
              await apiRequest(`/api/inspections/bookings/${b.id}/checklist`, { method: "PUT", body: { items } });
              showToast("Checklist saved! (Untested items remain strictly marked not passed.)", "success");
              await loadDetail(b.id);
              loadList(true);
            } catch (err) {
              showToast(err.message, "error");
            }
          });
        });

        detailEl.querySelector("#evidence-form").addEventListener("submit", async (e) => {
          e.preventDefault();
          await withSubmitLock(e.target, async () => {
            const f = detailEl.querySelector("#ev-file").files[0];
            const cap = detailEl.querySelector("#ev-caption").value;
            try {
              const up = await uploadFile(f, "inspection_evidence", "inspection_booking", b.id);
              await apiRequest(`/api/inspections/bookings/${b.id}/evidence`, {
                method: "POST",
                body: { file_id: up.file.id, caption: cap },
              });
              showToast("Evidence photo uploaded!", "success");
              await loadDetail(b.id);
            } catch (err) {
              showToast(err.message, "error");
            }
          });
        });

        detailEl.querySelector("#submit-report-form").addEventListener("submit", async (e) => {
          e.preventDefault();
          await withSubmitLock(e.target, async () => {
            const fd = new FormData(e.target);
            try {
              await apiRequest(`/api/inspections/bookings/${b.id}/report`, {
                method: "POST",
                body: {
                  recommendation: fd.get("recommendation"),
                  recommendation_reasons: fd.get("recommendation_reasons"),
                  repair_assumptions: fd.get("repair_assumptions"),
                },
              });
              showToast("Report submitted for admin approval!", "success");
              await loadDetail(b.id);
              loadList(true);
            } catch (err) {
              showToast(err.message, "error");
            }
          });
        });
      }
    } catch (err) {
      if (reqSeq !== detailReqSeq) return;
      detailEl.classList.remove("is-loading");
      delete detailEl.dataset.loaded;
      detailEl.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
    }
  };

  container.querySelectorAll(".scope-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentScope = btn.dataset.scope;
      activeBookingId = null;
      loadList();
    });
  });

  await loadList();
}
