import React from "react";
import { apiRequest, state } from "../api.js";
import { mountReact } from "../../react/mount.js";
import BikeBrandLoop from "../../react/components/BikeBrandLoop.jsx";
import {
  esc,
  formatINR,
  formatKm,
  getCompareIds,
  getFavorites,
  MAX_COMPARE_BIKES,
  renderBadge,
  renderEmptyState,
  renderVehicleCard,
  showToast,
  syncCompareButtons,
  toggleCompareId,
  toggleFavorite,
  vehiclePlaceholderSvg,
  wireCompareButtons,
  wireFavoriteButtons,
} from "../components.js";

function getWatermarkWord(vehicle) {
  const make = String(vehicle.make || "").toUpperCase();
  const model = String(vehicle.model || "").toUpperCase();
  if (make.includes("KTM") || model.includes("DUKE")) return "DUKE";
  if (model.includes("TRIPLE")) return "TRIPLE";
  if (model.includes("CLASSIC")) return "CLASSIC";
  if (model.includes("R15")) return "RACING";
  const firstToken = model.split(/\s+/)[0];
  return firstToken || "MOTO";
}

const FEATURED_BIKE_TARGETS = [
  { make: "ktm", model: "390 duke" },
  { make: "royal enfield", model: "classic 350" },
  { make: "triumph", model: "street triple 765" },
  { make: "yamaha", model: "yzf-r15m" },
];

function selectFeaturedBikes(bikes) {
  if (!bikes.length) return [];
  const picked = [];
  const usedIds = new Set();
  for (const target of FEATURED_BIKE_TARGETS) {
    const match = bikes.find((b) => {
      if (usedIds.has(b.id)) return false;
      const make = String(b.vehicle?.make || "").toLowerCase();
      const model = String(b.vehicle?.model || "").toLowerCase();
      return make.includes(target.make) && model.includes(target.model);
    });
    if (match) {
      picked.push(match);
      usedIds.add(match.id);
    }
  }
  return picked;
}

function orderHeroBikes(bikes) {
  if (!bikes.length) return [];
  const featured = selectFeaturedBikes(bikes);
  if (featured.length >= 4) return featured.slice(0, 4);
  const usedIds = new Set(featured.map((b) => b.id));
  const rest = bikes.filter((b) => !usedIds.has(b.id));
  return [...featured, ...rest].slice(0, 4);
}

export async function renderHome(container) {
  const platformTitle = state.publicSettings.platform_title || "AutoSphere Moto";

  container.innerHTML = `
    <section class="moto-hero" aria-label="Featured Motorcycle Studio Stage">
      <div class="moto-hero-left-rail">
        <div class="hero-left-actions">
          <button type="button" id="hero-rail-compare" class="hero-rail-icon" title="Add spotlight bike to comparison" aria-pressed="false">+</button>
          <button type="button" id="hero-rail-fav" class="hero-rail-icon" title="Save spotlight bike" aria-pressed="false">★</button>
          <a href="/compare" data-link class="hero-rail-icon" title="Open Bike Comparison">⇄</a>
        </div>
        <div class="rail-vert-line" aria-hidden="true"></div>
        <div class="moto-hero-arrows">
          <button type="button" id="hero-prev-btn" class="hero-arrow-btn" aria-label="Previous motorcycle">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>
          </button>
          <button type="button" id="hero-next-btn" class="hero-arrow-btn" aria-label="Next motorcycle">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
          </button>
        </div>
      </div>

      <div class="moto-hero-stage">
        <span class="moto-hero-kicker" id="hero-kicker">THE</span>
        <div class="moto-hero-bgword" id="hero-bgword" aria-hidden="true">MOTO</div>
        <div class="moto-hero-bike" id="hero-bike-stage">
          <div class="state-box" style="background:transparent;border:none;">
            <div class="spinner"></div>
          </div>
        </div>
        <div class="moto-hero-caption" id="hero-caption">
          <h1 class="moto-hero-model-line">AUTOSPHERE MOTORCYCLES</h1>
        </div>
      </div>

      <div class="moto-hero-right-rail">
        <span class="hero-vertical-label">READY TO RIDE</span>
        <div class="hero-step-list" id="hero-step-list" role="tablist" aria-label="Spotlight motorcycle selector"></div>
        <a href="/bikes" data-link id="hero-fab-link" class="moto-hero-fab" title="Inspect active motorcycle" aria-label="Inspect active motorcycle">↘</a>
      </div>
    </section>

    <div id="home-brand-loop-host" class="container"></div>

    <section id="our-lineup" class="arch-section" aria-labelledby="lineup-title">
      <div class="arch-section-head">
        <div class="arch-num-block">
          <span class="arch-num">02</span>
          <span class="arch-num-tag">Motorcycles</span>
        </div>
        <div class="arch-title-block">
          <h2 id="lineup-title">Motor <span>&amp;</span> Lineup</h2>
          <p>4 flagship motorcycles across naked streetfighters, supersports, and classic cruisers. Select up to 3 bikes to compare side-by-side.</p>
        </div>
        <a href="/bikes" data-link class="btn btn-secondary btn-sm">All Bikes →</a>
      </div>

      <div class="lineup-controls">
        <div class="flex-row">
          <label class="lineup-search-box" aria-label="Search motorcycles">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input type="search" id="hs-q" placeholder="Search KTM, Triumph, Classic 350, R15…" autocomplete="off" />
          </label>

          <div class="lineup-chips" aria-label="Motorcycle quick filters">
            <button type="button" class="hs-chip" data-chip="all" aria-pressed="true">All Bikes</button>
            <button type="button" class="hs-chip" data-chip="ppi" aria-pressed="false">PPI Verified</button>
            <button type="button" class="hs-chip" data-chip="under_250k" aria-pressed="false">Under ₹2.5L</button>
            <button type="button" class="hs-chip" id="hs-clear-btn" hidden>Reset</button>
          </div>
        </div>

        <div class="flex-row">
          <span class="small-text muted" id="lineup-count"></span>
          <a href="/compare" data-link id="home-cmp-btn" class="btn btn-outline-orange btn-sm">Compare Bikes (0) →</a>
        </div>
      </div>

      <div id="home-bikes-grid" class="other-grid">
        <div class="state-box" style="grid-column:1/-1;"><div class="spinner"></div><p>Loading motorcycles...</p></div>
      </div>
      <div id="home-lineup-more" class="flex-between" style="margin-top:22px;" hidden></div>
    </section>

    <section id="home-compare-section" class="arch-section" aria-labelledby="compare-sec-title">
      <div class="arch-section-head">
        <div class="arch-num-block">
          <span class="arch-num">03</span>
          <span class="arch-num-tag">Head to Head</span>
        </div>
        <div class="arch-title-block">
          <h2 id="compare-sec-title">Bike <span>&amp;</span> Compare</h2>
          <p>Put any two platform motorcycles head-to-head on price, mileage, engine cc, and verified inspection status.</p>
        </div>
        <a href="/compare" data-link class="btn btn-primary btn-sm">Full 3-Bike Matrix →</a>
      </div>

      <div id="home-quick-compare" class="card">
        <div class="state-box"><div class="spinner"></div><p>Loading quick comparison...</p></div>
      </div>
    </section>

    <section class="arch-section" aria-labelledby="lifecycle-sec-title">
      <div class="arch-section-head">
        <div class="arch-num-block">
          <span class="arch-num">04</span>
          <span class="arch-num-tag">Lifecycle</span>
        </div>
        <div class="arch-title-block">
          <h2 id="lifecycle-sec-title">Own <span>&amp;</span> Maintain</h2>
          <p>${esc(platformTitle)} connects external bike evaluation, 12-section PPI inspections, My Bike Garage, and Reverse Auction spare parts.</p>
        </div>
        <a href="/account" data-link class="btn btn-secondary btn-sm">Account / Demo Sign In</a>
      </div>

      <div class="spec-cards">
        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">01</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>Pre-Purchase Inspection &amp; External Evaluation.</strong> 12-section bike checklists, photo evidence, and indicative valuation ranges before buying.</p>
          </div>
          <dl class="spec-dl">
            <div><dt>Checklist integrity</dt><dd>Untested ≠ passed</dd></div>
            <div><dt>Verdicts</dt><dd>BUY / NEGOTIATE / AVOID</dd></div>
            <div><dt>PDF Export</dt><dd>ReportLab v1+</dd></div>
          </dl>
          <div class="flex-row">
            <a href="/inspections" data-link class="btn btn-secondary btn-sm">Open Inspections</a>
            <a href="/vehicle-want" data-link class="btn btn-ghost btn-sm">Evaluate Bike</a>
          </div>
        </div>

        <div class="spec-card">
          <div class="spec-card-head">
            <span class="spec-num">02</span>
            <svg class="spec-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17l6-6 4 4 6-8"/></svg>
          </div>
          <div>
            <p class="spec-lead"><strong>My Bike Garage Ownership.</strong> Service logs, RC/Insurance/PUC expiry alerts, expense charts, and shareable resale summaries.</p>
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
            <p class="spec-lead"><strong>Motorcycle Parts &amp; Reverse Auction.</strong> Fitment-matched spares and competing seller quotes.</p>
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
  `;

  let allBikes = [];
  let heroPool = [];
  let activeHeroIdx = 0;
  let activeChip = "all";
  let searchTerm = "";

  const heroKicker = document.getElementById("hero-kicker");
  const heroBgWord = document.getElementById("hero-bgword");
  const heroBikeStage = document.getElementById("hero-bike-stage");
  const heroCaption = document.getElementById("hero-caption");
  const heroStepList = document.getElementById("hero-step-list");
  const heroFabLink = document.getElementById("hero-fab-link");
  const heroRailCompare = document.getElementById("hero-rail-compare");
  const heroRailFav = document.getElementById("hero-rail-fav");
  const bikesGrid = document.getElementById("home-bikes-grid");
  const lineupMore = document.getElementById("home-lineup-more");
  const lineupCount = document.getElementById("lineup-count");
  const searchInput = document.getElementById("hs-q");
  const clearBtn = document.getElementById("hs-clear-btn");
  const homeCmpBtn = document.getElementById("home-cmp-btn");
  const quickCompareHost = document.getElementById("home-quick-compare");

  const updateCompareButtonCounts = () => {
    const cnt = getCompareIds().length;
    if (homeCmpBtn) homeCmpBtn.textContent = `Compare Bikes (${cnt}) →`;
    if (heroPool[activeHeroIdx]) {
      const id = heroPool[activeHeroIdx].id;
      const inCmp = getCompareIds().includes(id);
      if (heroRailCompare) {
        heroRailCompare.classList.toggle("active", inCmp);
        heroRailCompare.setAttribute("aria-pressed", String(inCmp));
        heroRailCompare.textContent = inCmp ? "✓" : "+";
      }
      const inlineCmp = document.getElementById("hero-inline-compare");
      if (inlineCmp) {
        inlineCmp.textContent = inCmp ? "✓ In Comparison" : "+ Compare";
      }
    }
  };

  const onCompareChange = () => {
    if (!container.isConnected) {
      window.removeEventListener("autosphere:compare-change", onCompareChange);
      return;
    }
    updateCompareButtonCounts();
  };
  window.addEventListener("autosphere:compare-change", onCompareChange);

  const renderHeroBike = (idx) => {
    if (!heroPool.length) return;
    activeHeroIdx = (idx + heroPool.length) % heroPool.length;
    const item = heroPool[activeHeroIdx];
    const v = item.vehicle;
    const thumb = item.gallery?.[0]?.url;

    heroKicker.textContent = v.make.toUpperCase();
    heroBgWord.textContent = getWatermarkWord(v);
    heroBikeStage.innerHTML = thumb
      ? `<img src="${esc(thumb)}" alt="${esc(v.year + ' ' + v.make + ' ' + v.model)}" fetchpriority="${activeHeroIdx === 0 ? "high" : "auto"}" decoding="async" style="object-fit:contain;width:100%;height:100%;background:transparent;" />`
      : vehiclePlaceholderSvg();
    heroBikeStage.classList.add("is-3d");
    heroBikeStage.style.setProperty("--hero-rotate-y", "0deg");
    heroBikeStage.style.setProperty("--hero-rotate-x", "0deg");

    heroBikeStage.onpointermove = (e) => {
      if (e.pointerType === "touch") return;
      const rect = heroBikeStage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      heroBikeStage.style.setProperty("--hero-rotate-y", `${nx * 8}deg`);
      heroBikeStage.style.setProperty("--hero-rotate-x", `${ny * -5}deg`);
    };
    heroBikeStage.onpointerleave = () => {
      heroBikeStage.style.setProperty("--hero-rotate-y", "0deg");
      heroBikeStage.style.setProperty("--hero-rotate-x", "0deg");
    };
    heroBikeStage.ondblclick = () => {
      heroBikeStage.style.setProperty("--hero-rotate-y", "0deg");
      heroBikeStage.style.setProperty("--hero-rotate-x", "0deg");
    };

    const goToBike = () => {
      if (window.appNavigate) window.appNavigate(`/listings/${item.id}`);
    };
    heroBikeStage.onclick = goToBike;
    heroBikeStage.setAttribute("role", "button");
    heroBikeStage.setAttribute("tabindex", "0");
    heroBikeStage.setAttribute("aria-label", `Inspect ${v.year} ${v.make} ${v.model}`);
    heroBikeStage.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        goToBike();
      }
    };

    const inCmp = getCompareIds().includes(item.id);
    const inFav = getFavorites().includes(item.id);

    heroCaption.innerHTML = `
      <h1 class="moto-hero-model-line">${esc(`${v.make} ${v.model}`.toUpperCase())}</h1>
      <div class="moto-hero-sub-meta">
        <span class="moto-hero-price">${formatINR(item.asking_price)} · ${esc(v.year)} · ${formatKm(v.odometer_km)}</span>
        ${item.approved_inspection ? renderBadge(`PPI ${item.approved_inspection.recommendation}`, "success", "✓") : ""}
        <a href="/listings/${item.id}" data-link class="btn btn-primary btn-sm">Inspect Bike →</a>
        <button type="button" id="hero-inline-compare" class="btn btn-secondary btn-sm">${inCmp ? "✓ In Comparison" : "+ Compare"}</button>
      </div>
    `;

    document.getElementById("hero-inline-compare")?.addEventListener("click", () => {
      const res = toggleCompareId(item.id);
      if (res.limitHit) {
        showToast(`Compare up to ${MAX_COMPARE_BIKES} motorcycles at once.`, "error");
        return;
      }
      syncCompareButtons(document);
      updateCompareButtonCounts();
      document.getElementById("hero-inline-compare").textContent = res.selected ? "✓ In Comparison" : "+ Compare";
    });

    if (heroFabLink) {
      heroFabLink.setAttribute("href", `/listings/${item.id}`);
    }
    if (heroRailCompare) {
      heroRailCompare.classList.toggle("active", inCmp);
      heroRailCompare.setAttribute("aria-pressed", String(inCmp));
      heroRailCompare.textContent = inCmp ? "✓" : "+";
    }
    if (heroRailFav) {
      heroRailFav.classList.toggle("active", inFav);
      heroRailFav.setAttribute("aria-pressed", String(inFav));
    }

    heroStepList.querySelectorAll(".hero-step-num").forEach((btn, i) => {
      const isAct = i === activeHeroIdx;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });
  };

  heroRailCompare?.addEventListener("click", () => {
    const item = heroPool[activeHeroIdx];
    if (!item) return;
    const res = toggleCompareId(item.id);
    if (res.limitHit) {
      showToast(`Compare up to ${MAX_COMPARE_BIKES} motorcycles at once.`, "error");
      return;
    }
    syncCompareButtons(document);
    updateCompareButtonCounts();
  });

  heroRailFav?.addEventListener("click", () => {
    const item = heroPool[activeHeroIdx];
    if (!item) return;
    const saved = toggleFavorite(item.id);
    heroRailFav.classList.toggle("active", saved);
    heroRailFav.setAttribute("aria-pressed", String(saved));
    showToast(saved ? "Saved motorcycle to favorites." : "Removed from favorites.", "info");
  });

  document.getElementById("hero-prev-btn")?.addEventListener("click", () => renderHeroBike(activeHeroIdx - 1));
  document.getElementById("hero-next-btn")?.addEventListener("click", () => renderHeroBike(activeHeroIdx + 1));

  const LINEUP_LIMIT = 4;

  const applyBikeFilters = () => {
    const isFiltering = Boolean(searchTerm.trim() || activeChip !== "all");
    clearBtn.hidden = !isFiltering;

    const q = searchTerm.trim().toLowerCase();
    const matches = allBikes.filter((item) => {
      const v = item.vehicle;
      if (activeChip === "ppi" && !item.approved_inspection) return false;
      if (activeChip === "under_250k" && Number(item.asking_price) > 250000) return false;
      if (q) {
        const hay = `${v.year} ${v.make} ${v.model} ${v.variant || ""} ${v.city || ""} ${v.engine_spec || ""} ${item.seller?.display_name || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    let topMatches;
    if (!isFiltering) {
      const featured = selectFeaturedBikes(matches);
      if (featured.length >= LINEUP_LIMIT) {
        topMatches = featured.slice(0, LINEUP_LIMIT);
      } else {
        const usedIds = new Set(featured.map((b) => b.id));
        const fill = matches.filter((b) => !usedIds.has(b.id));
        topMatches = [...featured, ...fill].slice(0, LINEUP_LIMIT);
      }
    } else {
      topMatches = matches.slice(0, LINEUP_LIMIT);
    }

    if (lineupCount) {
      lineupCount.textContent = matches.length > LINEUP_LIMIT
        ? `Featured ${topMatches.length} of ${matches.length} motorcycles`
        : `${topMatches.length} motorcycle${topMatches.length === 1 ? "" : "s"}`;
    }

    if (!topMatches.length) {
      bikesGrid.innerHTML = `<div style="grid-column:1/-1;">${renderEmptyState(
        "No matching motorcycles",
        "Try resetting filters or evaluate an external motorcycle directly.",
        `<a href="/vehicle-want" data-link class="btn btn-primary btn-sm">Evaluate External Bike →</a>`
      )}</div>`;
      if (lineupMore) lineupMore.hidden = true;
      return;
    }

    bikesGrid.innerHTML = topMatches.map((m) => renderVehicleCard(m, { highlightQuery: searchTerm.trim() })).join("");
    wireFavoriteButtons(bikesGrid);
    wireCompareButtons(bikesGrid);

    if (lineupMore) {
      if (matches.length > LINEUP_LIMIT) {
        const targetHref = searchTerm.trim() ? `/bikes?q=${encodeURIComponent(searchTerm.trim())}` : "/bikes";
        lineupMore.hidden = false;
        lineupMore.innerHTML = `
          <span class="small-text muted">Showing the top ${topMatches.length} flagship matches out of ${matches.length} approved motorcycles.</span>
          <a href="${targetHref}" data-link class="btn btn-secondary btn-sm">Explore All ${matches.length} Motorcycles →</a>
        `;
      } else {
        lineupMore.hidden = true;
        lineupMore.innerHTML = "";
      }
    }
  };

  let searchTimer = null;
  searchInput.addEventListener("input", (e) => {
    searchTerm = e.target.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(applyBikeFilters, 60);
  });

  container.querySelectorAll("[data-chip]").forEach((chip) => {
    chip.addEventListener("click", () => {
      activeChip = chip.dataset.chip;
      container.querySelectorAll("[data-chip]").forEach((c) => {
        c.setAttribute("aria-pressed", c.dataset.chip === activeChip ? "true" : "false");
      });
      applyBikeFilters();
    });
  });

  clearBtn.addEventListener("click", () => {
    searchTerm = "";
    activeChip = "all";
    searchInput.value = "";
    container.querySelectorAll("[data-chip]").forEach((c) => {
      c.setAttribute("aria-pressed", c.dataset.chip === "all" ? "true" : "false");
    });
    applyBikeFilters();
  });

  const renderQuickCompareWidget = () => {
    if (allBikes.length < 2) {
      quickCompareHost.innerHTML = renderEmptyState(
        "Need at least 2 motorcycles for comparison",
        "Seed demo listings or add a second motorcycle listing to compare specs side-by-side."
      );
      return;
    }

    let leftId = allBikes[0].id;
    let rightId = allBikes[1].id;
    const ktm = allBikes.find((b) => String(b.vehicle.make).toLowerCase().includes("ktm"));
    const triumph = allBikes.find((b) => String(b.vehicle.make).toLowerCase().includes("triumph"));
    if (ktm && triumph) {
      leftId = ktm.id;
      rightId = triumph.id;
    }

    const paintWidget = () => {
      const b1 = allBikes.find((b) => b.id === Number(leftId)) || allBikes[0];
      const b2 = allBikes.find((b) => b.id === Number(rightId)) || allBikes[1] || allBikes[0];
      const minPrice = Math.min(Number(b1.asking_price), Number(b2.asking_price));
      const minKm = Math.min(Number(b1.vehicle.odometer_km), Number(b2.vehicle.odometer_km));
      const hasDistinctPrice = new Set([Number(b1.asking_price), Number(b2.asking_price)]).size > 1;
      const hasDistinctKm = new Set([Number(b1.vehicle.odometer_km), Number(b2.vehicle.odometer_km)]).size > 1;

      quickCompareHost.innerHTML = `
        <div class="grid grid-2" style="margin-bottom:18px;">
          <div class="field">
            <label for="qc-bike-a">Motorcycle A</label>
            <select id="qc-bike-a">
              ${allBikes.map((b) => `<option value="${b.id}" ${b.id === b1.id ? "selected" : ""}>${esc(b.vehicle.year)} ${esc(b.vehicle.make)} ${esc(b.vehicle.model)} (${formatINR(b.asking_price)})</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="qc-bike-b">Motorcycle B</label>
            <select id="qc-bike-b">
              ${allBikes.map((b) => `<option value="${b.id}" ${b.id === b2.id ? "selected" : ""}>${esc(b.vehicle.year)} ${esc(b.vehicle.make)} ${esc(b.vehicle.model)} (${formatINR(b.asking_price)})</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="compare-matrix-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th class="cmp-metric-col">Metric</th>
                <th class="compare-bike-head">
                  <div class="compare-bike-photo">${b1.gallery?.[0]?.url ? `<img src="${esc(b1.gallery[0].url)}" alt="${esc(b1.vehicle.model)}" />` : vehiclePlaceholderSvg()}</div>
                  <strong>${esc(b1.vehicle.make)} ${esc(b1.vehicle.model)}</strong>
                </th>
                <th class="compare-bike-head">
                  <div class="compare-bike-photo">${b2.gallery?.[0]?.url ? `<img src="${esc(b2.gallery[0].url)}" alt="${esc(b2.vehicle.model)}" />` : vehiclePlaceholderSvg()}</div>
                  <strong>${esc(b2.vehicle.make)} ${esc(b2.vehicle.model)}</strong>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Asking Price</td>
                <td class="tabular"><strong>${formatINR(b1.asking_price)}</strong>${hasDistinctPrice && Number(b1.asking_price) === minPrice ? `<span class="cmp-winner">Lower</span>` : ""}</td>
                <td class="tabular"><strong>${formatINR(b2.asking_price)}</strong>${hasDistinctPrice && Number(b2.asking_price) === minPrice ? `<span class="cmp-winner">Lower</span>` : ""}</td>
              </tr>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Year &amp; Odometer</td>
                <td class="tabular">${esc(b1.vehicle.year)} · ${formatKm(b1.vehicle.odometer_km)}${hasDistinctKm && Number(b1.vehicle.odometer_km) === minKm ? `<span class="cmp-winner">Less Km</span>` : ""}</td>
                <td class="tabular">${esc(b2.vehicle.year)} · ${formatKm(b2.vehicle.odometer_km)}${hasDistinctKm && Number(b2.vehicle.odometer_km) === minKm ? `<span class="cmp-winner">Less Km</span>` : ""}</td>
              </tr>
              <tr class="cmp-row-diff">
                <td class="cmp-metric-col">Engine / Spec</td>
                <td>${esc(b1.vehicle.engine_spec || b1.vehicle.fuel_type)}</td>
                <td>${esc(b2.vehicle.engine_spec || b2.vehicle.fuel_type)}</td>
              </tr>
              <tr>
                <td class="cmp-metric-col">PPI Status</td>
                <td>${b1.approved_inspection ? renderBadge(`PPI ${b1.approved_inspection.recommendation}`, "success", "✓") : `<span class="muted">Not inspected</span>`}</td>
                <td>${b2.approved_inspection ? renderBadge(`PPI ${b2.approved_inspection.recommendation}`, "success", "✓") : `<span class="muted">Not inspected</span>`}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="flex-between" style="margin-top:16px;">
          <span class="small-text muted">Need 3 motorcycles, completeness scores, and difference highlighting?</span>
          <a href="/compare?ids=${b1.id},${b2.id}" data-link class="btn btn-primary btn-sm">Open Full Comparison Matrix →</a>
        </div>
      `;

      document.getElementById("qc-bike-a")?.addEventListener("change", (e) => {
        leftId = Number(e.target.value);
        paintWidget();
      });
      document.getElementById("qc-bike-b")?.addEventListener("change", (e) => {
        rightId = Number(e.target.value);
        paintWidget();
      });
    };

    paintWidget();
  };

  const brandLoopHost = document.getElementById("home-brand-loop-host");
  if (brandLoopHost) {
    mountReact(brandLoopHost, React.createElement(BikeBrandLoop));
  }

  try {
    const data = await apiRequest("/api/listings?category=bike&page_size=50");
    allBikes = data.items || [];

    if (!allBikes.length) {
      heroKicker.textContent = "AUTOSPHERE";
      heroBgWord.textContent = "MOTO";
      heroBikeStage.innerHTML = vehiclePlaceholderSvg();
      bikesGrid.innerHTML = `<div style="grid-column:1/-1;">${renderEmptyState(
        "No approved motorcycles yet",
        "Sign in as a seller or admin to publish verified motorcycle listings.",
        `<a href="/account" data-link class="btn btn-primary btn-sm">Account &amp; Sign In →</a>`
      )}</div>`;
      quickCompareHost.innerHTML = renderEmptyState("No motorcycles loaded", "Add verified listings to compare motorcycles.");
      return;
    }

    heroPool = orderHeroBikes(allBikes);
    heroStepList.innerHTML = heroPool
      .map(
        (item, idx) => `
        <button
          type="button"
          class="hero-step-num${idx === 0 ? " active" : ""}"
          data-hero-idx="${idx}"
          role="tab"
          aria-selected="${idx === 0 ? "true" : "false"}"
          title="${esc(item.vehicle.make + ' ' + item.vehicle.model)}"
        >0${idx + 1}</button>`
      )
      .join("");

    heroStepList.querySelectorAll("[data-hero-idx]").forEach((btn) => {
      btn.addEventListener("click", () => renderHeroBike(Number(btn.dataset.heroIdx)));
    });

    renderHeroBike(0);
    applyBikeFilters();
    renderQuickCompareWidget();
    updateCompareButtonCounts();
  } catch (err) {
    bikesGrid.innerHTML = `<div class="alert alert-danger" style="grid-column:1/-1;">${esc(err.message)}</div>`;
  }
}
