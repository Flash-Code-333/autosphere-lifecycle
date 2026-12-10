import { apiRequest, refreshSession, state, uploadFile } from "../api.js";
import { esc, formatDate, formatINR, renderBadge, renderStatusBadge, renderTrustBadges, showToast } from "../components.js";

function safeParseList(raw) {
  try {
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function renderAccount(container, onAuthChanged) {
  if (!state.user) {
    let demoAccountsHtml = "";
    try {
      const demo = await apiRequest("/api/auth/demo-accounts");
      if (demo.enabled && demo.accounts.length) {
        demoAccountsHtml = `
          <div class="card section-block">
            <div class="flex-between">
              <h2 class="h3">Seeded Demo Prototype Accounts (Click Email to Pre-fill)</h2>
              ${renderBadge("DEMO METADATA ONLY", "demo", "◈")}
            </div>
            <p class="small-text muted">Passwords are never embedded in source code; use the local password configured when running <code>scripts/seed_demo.py</code>.</p>
            <div class="flex-row" style="margin-top:8px;">
              ${demo.accounts
            .map(
              (a) => `<button type="button" class="btn btn-secondary btn-sm demo-fill-btn" data-email="${esc(a.email)}">
                    ${esc(a.full_name)} (${esc(a.roles.join(", "))})
                  </button>`
            )
            .join("")}
            </div>
          </div>`;
      }
    } catch {
      demoAccountsHtml = "";
    }

    container.innerHTML = `
      <div class="page-header-editorial">
        <div>
          <span class="eyebrow-label"><span class="status-dot"></span> Identity &amp; Role Access</span>
          <h1 class="h1" style="margin-top:10px;">Account Sign In or Registration</h1>
          <p class="muted">Access your garage, inspection bookings, reverse auctions, messages, and role dashboards.</p>
        </div>
      </div>
      ${demoAccountsHtml}
      <div class="grid grid-2">
        <form id="login-form" class="card form-grid">
          <h2 class="h2 full">Sign In</h2>
          <div class="field full"><label for="login-email">Email</label><input id="login-email" name="email" type="email" required /></div>
          <div class="field full"><label for="login-pass">Password</label><input id="login-pass" name="password" type="password" required /></div>
          <div class="field full"><button type="submit" class="btn btn-primary">Sign In</button></div>
        </form>

        <form id="register-form" class="card form-grid">
          <h2 class="h2 full">Create Account</h2>
          <div class="field"><label>Full Name</label><input name="full_name" required /></div>
          <div class="field"><label>Email</label><input name="email" type="email" required /></div>
          <div class="field"><label>Password (min 8 chars)</label><input name="password" type="password" minlength="8" required /></div>
          <div class="field">
            <label>Account Role</label>
            <select name="role">
              <option value="customer">Customer (Buyer / Owner)</option>
              <option value="individual_seller">Individual Vehicle Seller</option>
              <option value="dealer">Registered Vehicle Dealer</option>
              <option value="parts_seller">Spare Parts Seller</option>
              <option value="garage_partner">Garage / Mechanic Partner</option>
            </select>
          </div>
          <div class="field"><label>City</label><input name="city" placeholder="e.g. Pune" /></div>
          <div class="field"><label>State</label><input name="state" placeholder="e.g. Maharashtra" /></div>
          <div class="field full"><label>Phone (stored masked only)</label><input name="phone" placeholder="Optional" /></div>
          <div class="field full"><button type="submit" class="btn btn-primary">Register Account</button></div>
        </form>
      </div>
    `;

    container.querySelectorAll(".demo-fill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById("login-email").value = btn.dataset.email;
        document.getElementById("login-pass").focus();
      });
    });

    document.getElementById("login-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        await apiRequest("/api/auth/login", {
          method: "POST",
          body: { email: fd.get("email"), password: fd.get("password") },
        });
        await refreshSession();
        onAuthChanged();
        showToast("Signed in successfully!", "success");
        window.appNavigate("/account");
      } catch (err) {
        showToast(err.message, "error");
      }
    });

    document.getElementById("register-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        await apiRequest("/api/auth/register", {
          method: "POST",
          body: {
            full_name: fd.get("full_name"),
            email: fd.get("email"),
            password: fd.get("password"),
            role: fd.get("role"),
            city: fd.get("city") || null,
            state: fd.get("state") || null,
            phone: fd.get("phone") || null,
          },
        });
        await refreshSession();
        onAuthChanged();
        showToast("Account created and signed in!", "success");
        window.appNavigate("/account");
      } catch (err) {
        showToast(err.message, "error");
      }
    });
    return;
  }

  const u = state.user;
  const gp = state.profiles.garage_partner;
  const dp = state.profiles.dealer;

  let orders = [];
  let notifications = [];
  try {
    const [ordRes, notRes] = await Promise.all([
      apiRequest("/api/orders"),
      apiRequest("/api/auth/notifications"),
    ]);
    orders = ordRes.orders || [];
    notifications = notRes.notifications || [];
  } catch {
    // ignore
  }

  container.innerHTML = `
    <div class="flex-between section-block">
      <div>
        <h1 class="h1">${esc(u.full_name)}</h1>
        <p class="muted">${esc(u.email)} • Roles: ${u.roles.map((r) => renderBadge(r, "info", "•")).join(" ")}</p>
        <div class="flex-row">${renderTrustBadges(u.verified_badges)}</div>
      </div>
      <button type="button" id="btn-logout" class="btn btn-secondary">Sign Out</button>
    </div>

    <div class="grid grid-2 section-block">
      <form id="profile-form" class="card form-grid">
        <h2 class="h2 full">Profile &amp; Partner Capabilities</h2>
        <div class="field"><label>Full Name</label><input name="full_name" value="${esc(u.full_name)}" required /></div>
        <div class="field"><label>City</label><input name="city" value="${esc(u.city || "")}" /></div>
        <div class="field"><label>State</label><input name="state" value="${esc(u.state || "")}" /></div>
        <div class="field"><label>Update Phone (masked)</label><input name="phone" placeholder="Leave blank to keep ${esc(u.phone_masked || "unset")}" /></div>
        ${dp ? `
          <div class="field"><label>Business Name</label><input name="business_name" value="${esc(dp.business_name)}" /></div>
          <div class="field"><label>GSTIN Reference</label><input name="gstin_ref" value="${esc(dp.gstin_ref || "")}" /></div>
        ` : ""}
        ${gp ? `
          <div class="field"><label>Workshop Name</label><input name="workshop_name" value="${esc(gp.workshop_name)}" /></div>
          <div class="field">
            <label>Availability</label>
            <select name="availability_status">
              <option value="available" ${gp.availability_status === "available" ? "selected" : ""}>Available</option>
              <option value="busy" ${gp.availability_status === "busy" ? "selected" : ""}>Busy</option>
              <option value="unavailable" ${gp.availability_status === "unavailable" ? "selected" : ""}>Unavailable</option>
            </select>
          </div>
          <div class="field"><label>Capabilities (comma-separated)</label><input name="capabilities" value="${esc(safeParseList(gp.capabilities_json).join(", "))}" /></div>
          <div class="field"><label>Service Areas (comma-separated)</label><input name="service_areas" value="${esc(safeParseList(gp.service_areas_json).join(", "))}" /></div>
        ` : ""}
        <div class="field full"><button type="submit" class="btn btn-primary btn-sm">Update Profile</button></div>
      </form>

      <form id="verif-form" class="card form-grid">
        <h2 class="h2 full">Submit Verification Request</h2>
        <p class="small-text muted full">Badges reflect specific checked criteria — never vague "100% verified".</p>
        <div class="field full">
          <label>Verification Badge Type</label>
          <select name="badge_type">
            <option value="identity_verified">Identity verified</option>
            <option value="vehicle_documents_reviewed">Vehicle documents reviewed</option>
            <option value="ownership_evidence_reviewed">Ownership evidence reviewed</option>
            <option value="business_verified">Business verified</option>
            <option value="address_reviewed">Address reviewed</option>
            <option value="authorized_dealer">Authorized dealer</option>
          </select>
        </div>
        <div class="field full"><label>Evidence Summary</label><textarea name="evidence_note" required placeholder="Describe submitted ID, GSTIN, or authorization reference"></textarea></div>
        <div class="field full"><label>Private Evidence File (optional, admin-only access)</label><input id="verif-file" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" /></div>
        <div class="field full"><button type="submit" class="btn btn-secondary btn-sm">Submit for Admin Review</button></div>
        <div class="field full">
          <h3 class="h3">Your Verification Submissions</h3>
          ${state.verifications.map((v) => `<div class="small-text">${esc(v.badge_type)} — ${renderStatusBadge(v.status)} ${v.review_notes ? `(${esc(v.review_notes)})` : ""}</div>`).join("") || `<p class="small-text muted">None submitted yet.</p>`}
        </div>
      </form>
    </div>

    <div class="grid grid-2">
      <div class="card">
        <h2 class="h3">Simulated Orders &amp; Hybrid Payment Records</h2>
        <p class="small-text muted">All orders and payment entries below are academic prototype simulations.</p>
        ${orders.length ? `
          <div class="table-wrap">
            <table>
              <thead><tr><th>Order</th><th>Type</th><th>Total</th><th>Status</th><th>Simulated Ref</th></tr></thead>
              <tbody>
                ${orders
        .map(
          (o) => `
                  <tr>
                    <td>#${o.id} • ${esc(o.item_summary)}</td>
                    <td>${esc(o.order_type)}</td>
                    <td class="tabular">${formatINR(o.total_amount)}</td>
                    <td>${renderStatusBadge(o.order_status)}</td>
                    <td class="mono-tag">${esc(o.payment_record ? o.payment_record.simulated_ref : "—")}</td>
                  </tr>`
        )
        .join("")}
              </tbody>
            </table>
          </div>` : `<p class="small-text muted">No orders recorded yet.</p>`}
      </div>

      <div class="card">
        <h2 class="h3">Notifications (${state.unreadNotifications} unread)</h2>
        ${notifications.length ? `
          <div class="stack">
            ${notifications
        .slice(0, 10)
        .map(
          (n) => `
              <div class="flex-between" style="border-top:1px solid var(--border);padding-top:6px;">
                <div>
                  <strong>${esc(n.title)}</strong>
                  <div class="small-text muted">${esc(n.body)} • ${formatDate(n.created_at)}</div>
                </div>
                ${!n.is_read ? `<button type="button" class="btn btn-ghost btn-sm mark-read-btn" data-id="${n.id}">Mark Read</button>` : `<span class="small-text muted">Read</span>`}
              </div>`
        )
        .join("")}
          </div>` : `<p class="small-text muted">No notifications.</p>`}
      </div>
    </div>
  `;

  document.getElementById("btn-logout").addEventListener("click", async () => {
    try {
      await apiRequest("/api/auth/logout", { method: "POST" });
      await refreshSession();
      onAuthChanged();
      showToast("Signed out.", "info");
      window.appNavigate("/");
    } catch (err) {
      showToast(err.message, "error");
    }
  });

  document.getElementById("profile-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const body = {
      full_name: fd.get("full_name"),
      city: fd.get("city") || null,
      state: fd.get("state") || null,
      phone: fd.get("phone") || null,
      business_name: fd.get("business_name") || null,
      gstin_ref: fd.get("gstin_ref") || null,
      workshop_name: fd.get("workshop_name") || null,
      availability_status: fd.get("availability_status") || null,
      capabilities: fd.get("capabilities") ? String(fd.get("capabilities")).split(",").map((s) => s.trim()).filter(Boolean) : null,
      service_areas: fd.get("service_areas") ? String(fd.get("service_areas")).split(",").map((s) => s.trim()).filter(Boolean) : null,
    };
    try {
      await apiRequest("/api/auth/profile", { method: "PUT", body });
      await refreshSession();
      onAuthChanged();
      showToast("Profile updated!", "success");
      renderAccount(container, onAuthChanged);
    } catch (err) {
      showToast(err.message, "error");
    }
  });

  document.getElementById("verif-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const fileEl = document.getElementById("verif-file");
    try {
      let fid = null;
      if (fileEl.files && fileEl.files[0]) {
        const up = await uploadFile(fileEl.files[0], "private_doc", "verification");
        fid = up.file.id;
      }
      await apiRequest("/api/auth/verifications", {
        method: "POST",
        body: { badge_type: fd.get("badge_type"), evidence_note: fd.get("evidence_note"), evidence_file_id: fid },
      });
      await refreshSession();
      showToast("Verification submitted for admin review!", "success");
      renderAccount(container, onAuthChanged);
    } catch (err) {
      showToast(err.message, "error");
    }
  });

  container.querySelectorAll(".mark-read-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await apiRequest(`/api/auth/notifications/${btn.dataset.id}/read`, { method: "POST" });
        await refreshSession();
        onAuthChanged();
        renderAccount(container, onAuthChanged);
      } catch (err) {
        showToast(err.message, "error");
      }
    });
  });
}
