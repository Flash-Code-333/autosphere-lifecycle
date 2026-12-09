import { apiRequest, state } from "../api.js";
import {
  esc,
  renderEmptyState,
  renderSpotlightCard,
  renderVehicleCard,
  wireFavoriteButtons,
} from "../components.js";

function wireRailButtons(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;
  const track = section.querySelector(".rail-track");
  if (!track) return;
  const prevBtn = section.querySelector('[data-dir="-1"]');
  const nextBtn = section.querySelector('[data-dir="1"]');

  const scrollStep = () => Math.max(320, Math.round(track.clientWidth * 0.72));
  const updateState = () => {
    if (prevBtn) prevBtn.disabled = track.scrollLeft <= 6;
    if (nextBtn) nextBtn.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 6;
  };

  prevBtn?.addEventListener("click", () => {
    track.scrollBy({ left: -scrollStep(), behavior: "smooth" });
  });
  nextBtn?.addEventListener("click", () => {
    track.scrollBy({ left: scrollStep(), behavior: "smooth" });
  });
  track.addEventListener("scroll", updateState, { passive: true });
  setTimeout(updateState, 60);
}

export async function renderHome(container) {
  container.innerHTML = `
    <section class="home-hero" aria-labelledby="home-title">
      <span class="label">AUTOSPHERE · CARS &amp; BIKES · ACADEMIC PROTOTYPE</span>
      <h1 id="home-title">Every Vehicle. One Lifecycle.</h1>

      <div class="home-search">
        <div class="hs-bar" role="search">
          <label class="hs-seg hs-text">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              id="hs-q"
              placeholder="Search BMW, Swift, Classic 350, Pune, Diesel…"
              autocomplete="off"
              aria-label="Search marketplace vehicles"
            />
          </label>
          <button type="button" class="hs-filter-btn" data-quick-cat="car">Cars</button>
          <button type="button" class="hs-filter-btn" data-quick-cat="bike">Bikes</button>
          <button type="button" class="hs-filter-btn" id="hs-clear-btn" hidden>Clear</button>
        </div>

        <div class="hs-chips" aria-label="Quick lifecycle filters and actions">
          <button type="button" class="hs-chip" data-chip="all" aria-pressed="true">All Curated</button>
          <button type="button" class="hs-chip" data-chip="ppi" aria-pressed="false">PPI Verified</button>
          <button type="button" class="hs-chip" data-chip="under_10l" aria-pressed="false">Under ₹10L</button>
          <a href="/vehicle-want" data-link class="hs-chip">Vehicle I Want</a>
          <a href="/garage" data-link class="hs-chip">My Garage</a>
          <a href="/parts" data-link class="hs-chip">Spare Parts</a>
          <a href="/reverse-auction" data-link class="hs-chip">Reverse Auction</a>
        </div>
      </div>
    </section>

    <section id="home-filtered-section" class="section-block hidden" aria-label="Filtered search results">
      <div class="rail-head">
        <div>
          <h2>Matching Vehicles</h2>
        </div>
        <span class="rail-n" id="home-filtered-count"></span>
      </div>
      <div id="home-filtered-grid" class="other-grid"></div>
    </section>

    <div id="home-showcase-flow">
      <section class="une" aria-labelledby="rail-une-title">
        <div class="rail-head">
          <h2 id="rail-une-title">Featured Spotlight</h2>
          <a href="/cars" data-link class="btn btn-ghost btn-sm">Explore Marketplace →</a>
        </div>
        <div id="home-spotlight">
          <div class="state-box"><div class="spinner"></div><p>Loading spotlight vehicle...</p></div>
        </div>
      </section>

      <section class="rail" id="rail-cars" aria-labelledby="rail-cars-title">
        <div class="rail-head">
          <div>
            <h2 id="rail-cars-title">Cars Collection</h2>
            <span class="rail-n" id="rail-cars-count"></span>
          </div>
          <div class="rail-nav">
            <a href="/cars" data-link class="btn btn-ghost btn-sm">View all cars</a>
            <button type="button" class="rail-btn" data-dir="-1" aria-label="Previous cars">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>
            </button>
            <button type="button" class="rail-btn" data-dir="1" aria-label="Next cars">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
            </button>
          </div>
        </div>
        <div id="rail-cars-track" class="rail-track"></div>
      </section>

      <section class="rail" id="rail-bikes" aria-labelledby="rail-bikes-title">
        <div class="rail-head">
          <div>
            <h2 id="rail-bikes-title">Motorcycles &amp; Touring</h2>
            <span class="rail-n" id="rail-bikes-count"></span>
          </div>
          <div class="rail-nav">
            <a href="/bikes" data-link class="btn btn-ghost btn-sm">View all bikes</a>
            <button type="button" class="rail-btn" data-dir="-1" aria-label="Previous bikes">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>
            </button>
            <button type="button" class="rail-btn" data-dir="1" aria-label="Next bikes">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
            </button>
          </div>
        </div>
        <div id="rail-bikes-track" class="rail-track"></div>
      </section>
    </div>

    <section class="section-block" style="margin-top:48px;" aria-label="Platform Lifecycle Capabilities">
      <div class="rail-head">
        <h2>One Shared Lifecycle Architecture</h2>
      </div>
      <div class="spec-cards">
        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">01</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>Pre-Purchase Inspection &amp; External Evaluation.</strong> 12-section checklists, evidence photos, and indicative valuation ranges before you commit.</p>
          </div>
          <dl class="spec-dl">
            <div><dt>Checklist integrity</dt><dd>Untested ≠ passed</dd></div>
            <div><dt>Recommendations</dt><dd>BUY / NEGOTIATE / AVOID</dd></div>
            <div><dt>PDF Export</dt><dd>ReportLab v1+</dd></div>
          </dl>
          <div class="flex-row">
            <a href="/inspections" data-link class="btn btn-secondary btn-sm">Open Inspections</a>
            <a href="/vehicle-want" data-link class="btn btn-ghost btn-sm">Evaluate Vehicle</a>
          </div>
        </div>

        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">02</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17l6-6 4 4 6-8"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>My Garage Ownership.</strong> Service logs, expiry alerts, expense charts, and sanitized resale summaries.</p>
          </div>
          <dl class="spec-dl">
            <div><dt>Records</dt><dd>User vs provider-verified</dd></div>
            <div><dt>Documents</dt><dd>RC · Insurance · PUC</dd></div>
          </dl>
          <a href="/garage" data-link class="btn btn-secondary btn-sm" style="align-self:flex-start;">Open My Garage</a>
        </div>

        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">03</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M4.9 4.9l2.1 2.1m10 10l2.1 2.1M2 12h3m14 0h3"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>Smart Parts &amp; Reverse Auction.</strong> Fitment-matched spares and competing seller quotes.</p>
          </div>
          <dl class="spec-dl">
            <div><dt>Fitment</dt><dd>Confirmed vs Possible</dd></div>
            <div><dt>Orders</dt><dd>Simulated Demo Checkout</dd></div>
          </dl>
          <div class="flex-row">
            <a href="/parts" data-link class="btn btn-secondary btn-sm">Parts Finder</a>
            <a href="/reverse-auction" data-link class="btn btn-ghost btn-sm">Reverse Auction</a>
          </div>
        </div>
      </div>
    </section>

    <section class="card" style="margin-top:32px;">
      <div class="flex-between">
        <div>
          <span class="eyebrow-label"><span class="status-dot"></span> Prototype Transparency</span>
          <h2 class="h3" style="margin-top:8px;">${esc(state.publicSettings.platform_title || "AutoSphere")} — ₹0 Academic Prototype</h2>
        </div>
        <a href="/account" data-link class="btn btn-secondary btn-sm">Sign In / Demo Accounts</a>
      </div>
      <p class="small-text muted" style="margin-top:10px;margin-bottom:0;">
        All demo inventory, indicative valuations, simulated masked calls, and hybrid payment records operate in local simulation mode.
        Indicative prices and assistive image cues never replace certified inspections or verified fitment checks.
      </p>
    </section>
  `;

  let allListings = [];
  let activeCategory = "";
  let activeChip = "all";
  let searchTerm = "";

  const searchInput = document.getElementById("hs-q");
  const clearBtn = document.getElementById("hs-clear-btn");
  const filteredSection = document.getElementById("home-filtered-section");
  const filteredGrid = document.getElementById("home-filtered-grid");
  const filteredCount = document.getElementById("home-filtered-count");
  const showcaseFlow = document.getElementById("home-showcase-flow");

  const applyFilterView = () => {
    const isFiltering = Boolean(searchTerm.trim() || activeCategory || activeChip !== "all");
    clearBtn.hidden = !isFiltering;
    filteredSection.classList.toggle("hidden", !isFiltering);
    showcaseFlow.classList.toggle("hidden", isFiltering);
    if (!isFiltering) return;

    const q = searchTerm.trim().toLowerCase();
    const matches = allListings.filter((item) => {
      const v = item.vehicle;
      if (activeCategory && v.category !== activeCategory) return false;
      if (activeChip === "ppi" && !item.approved_inspection) return false;
      if (activeChip === "under_10l" && Number(item.asking_price) > 1000000) return false;
      if (q) {
        const hay = `${v.year} ${v.make} ${v.model} ${v.variant || ""} ${v.city || ""} ${v.fuel_type} ${v.transmission} ${item.seller?.display_name || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    filteredCount.textContent = `${matches.length} vehicle${matches.length === 1 ? "" : "s"}`;
    if (!matches.length) {
      filteredGrid.innerHTML = renderEmptyState(
        "No matching vehicles",
        "Try clearing a filter or evaluate an external vehicle directly in Vehicle I Want.",
        `<a href="/vehicle-want" data-link class="btn btn-primary btn-sm">Evaluate External Vehicle</a>`
      );
      return;
    }
    filteredGrid.innerHTML = matches.map((m) => renderVehicleCard(m, { highlightQuery: searchTerm.trim() })).join("");
    wireFavoriteButtons(filteredGrid);
  };

  searchInput.addEventListener("input", (e) => {
    searchTerm = e.target.value;
    applyFilterView();
  });

  container.querySelectorAll("[data-quick-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.quickCat;
      activeCategory = activeCategory === cat ? "" : cat;
      container.querySelectorAll("[data-quick-cat]").forEach((b) => {
        b.classList.toggle("active", b.dataset.quickCat === activeCategory);
      });
      applyFilterView();
    });
  });

  container.querySelectorAll("[data-chip]").forEach((chip) => {
    chip.addEventListener("click", () => {
      activeChip = chip.dataset.chip;
      container.querySelectorAll("[data-chip]").forEach((c) => {
        c.setAttribute("aria-pressed", c.dataset.chip === activeChip ? "true" : "false");
      });
      applyFilterView();
    });
  });

  clearBtn.addEventListener("click", () => {
    searchTerm = "";
    activeCategory = "";
    activeChip = "all";
    searchInput.value = "";
    container.querySelectorAll("[data-quick-cat]").forEach((b) => b.classList.remove("active"));
    container.querySelectorAll("[data-chip]").forEach((c) => {
      c.setAttribute("aria-pressed", c.dataset.chip === "all" ? "true" : "false");
    });
    applyFilterView();
  });

  try {
    const data = await apiRequest("/api/listings?page_size=36");
    allListings = data.items || [];

    const spotlightHost = document.getElementById("home-spotlight");
    const carsTrack = document.getElementById("rail-cars-track");
    const bikesTrack = document.getElementById("rail-bikes-track");
    const carsCount = document.getElementById("rail-cars-count");
    const bikesCount = document.getElementById("rail-bikes-count");

    if (!allListings.length) {
      spotlightHost.innerHTML = renderEmptyState(
        "No approved vehicles yet",
        "Run scripts/seed_demo.py or sign in as a seller/admin to populate listings."
      );
      return;
    }

    const featured = allListings.find((i) => i.featured) || allListings[0];
    spotlightHost.innerHTML = renderSpotlightCard(featured);
    wireFavoriteButtons(spotlightHost);

    const cars = allListings.filter((i) => i.vehicle.category === "car");
    const bikes = allListings.filter((i) => i.vehicle.category === "bike");

    if (carsCount) carsCount.textContent = `${cars.length} vehicle${cars.length === 1 ? "" : "s"}`;
    if (bikesCount) bikesCount.textContent = `${bikes.length} vehicle${bikes.length === 1 ? "" : "s"}`;

    if (carsTrack) {
      carsTrack.innerHTML = cars.length
        ? cars.map((c) => renderVehicleCard(c)).join("")
        : renderEmptyState("No approved cars yet", "Submit a car listing or run demo seeder.");
      wireFavoriteButtons(carsTrack);
      wireRailButtons("rail-cars");
    }

    if (bikesTrack) {
      bikesTrack.innerHTML = bikes.length
        ? bikes.map((b) => renderVehicleCard(b)).join("")
        : renderEmptyState("No approved bikes yet", "Submit a bike listing or run demo seeder.");
      wireFavoriteButtons(bikesTrack);
      wireRailButtons("rail-bikes");
    }
  } catch (err) {
    const spotlightHost = document.getElementById("home-spotlight");
    if (spotlightHost) {
      spotlightHost.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
    }
  }
}
