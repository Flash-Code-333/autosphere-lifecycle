import { apiRequest, state } from "../api.js";
import { esc, renderEmptyState, renderVehicleCard } from "../components.js";

export async function renderHome(container) {
  container.innerHTML = `
    <section class="hero-card section-block">
      <div>
        <span class="badge badge-demo">◈ Zero-Cost Academic Prototype</span>
        <h1 style="margin-top:8px;">One Unified Automotive Lifecycle Platform</h1>
        <p class="muted">
          Cars and bikes connected across one shared history — from verified discovery and independent Pre-Purchase Inspections (PPI)
          to My Garage maintenance tracking, Smart Parts matching, and Reverse Auctions.
        </p>
        <div class="lifecycle-steps" aria-label="Vehicle lifecycle stages">
          <span class="lifecycle-pill">1. Discover</span>
          <span class="lifecycle-pill">2. Inspect (PPI)</span>
          <span class="lifecycle-pill">3. Buy</span>
          <span class="lifecycle-pill">4. Own (My Garage)</span>
          <span class="lifecycle-pill">5. Maintain &amp; Repair</span>
          <span class="lifecycle-pill">6. Resell</span>
        </div>
        <div class="flex-row">
          <a href="/vehicle-want" data-link class="btn btn-primary">Evaluate External Vehicle</a>
          <a href="/garage" data-link class="btn btn-secondary">Open My Garage</a>
          <a href="/reverse-auction" data-link class="btn btn-secondary">Find a Part (Reverse Auction)</a>
        </div>
      </div>
      <div class="entry-tiles">
        <a href="/cars" data-link class="entry-tile">
          <strong style="font-size:1.15rem;">🚗 Browse Cars</strong>
          <span class="small-text muted">Verified sellers, full specs, and bookable PPI inspections.</span>
        </a>
        <a href="/bikes" data-link class="entry-tile">
          <strong style="font-size:1.15rem;">🏍 Browse Bikes</strong>
          <span class="small-text muted">Motorcycles &amp; scooters with fitment-linked spare parts.</span>
        </a>
        <a href="/parts" data-link class="entry-tile">
          <strong style="font-size:1.05rem;">⚙ Smart Parts Finder</strong>
          <span class="small-text muted">Auto-filtered from your My Garage vehicles.</span>
        </a>
        <a href="/inspections" data-link class="entry-tile">
          <strong style="font-size:1.05rem;">📋 PPI / PDI Reports</strong>
          <span class="small-text muted">12-section checklist, evidence photos &amp; PDF exports.</span>
        </a>
      </div>
    </section>

    <section class="section-block">
      <div class="flex-between" style="margin-bottom:12px;">
        <div>
          <h2 class="h2">Featured Marketplace Vehicles</h2>
          <p class="small-text muted">Approved listings only. Demo entries are clearly marked.</p>
        </div>
        <div class="flex-row">
          <a href="/cars" data-link class="btn btn-secondary btn-sm">All Cars</a>
          <a href="/bikes" data-link class="btn btn-secondary btn-sm">All Bikes</a>
        </div>
      </div>
      <div id="home-listings" class="grid grid-3">
        <div class="state-box"><div class="spinner"></div><p>Loading listings...</p></div>
      </div>
    </section>

    <section class="card">
      <h2 class="h2">Academic Prototype Transparency</h2>
      <p class="small-text muted">
        Current workspace: <strong>${esc(state.publicSettings.platform_title)}</strong>.
        All payments, commissions, and masked-call bridges run in clearly labelled local simulation mode.
        Indicative valuations and assistive image suggestions are not certified appraisals or fitment guarantees.
      </p>
    </section>
  `;

  try {
    const data = await apiRequest("/api/listings?page_size=6");
    const el = document.getElementById("home-listings");
    if (!el) return;
    if (!data.items || data.items.length === 0) {
      el.innerHTML = renderEmptyState("No approved vehicles yet", "Sign in as a seller/admin or run the demo seed script to populate sample listings.");
      return;
    }
    el.innerHTML = data.items.map(renderVehicleCard).join("");
  } catch (err) {
    const el = document.getElementById("home-listings");
    if (el) el.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
  }
}
