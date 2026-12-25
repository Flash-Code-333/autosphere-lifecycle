import { apiRequest } from "../api.js";
import {
  clearCompareIds,
  esc,
  formatINR,
  formatKm,
  getCompareIds,
  renderBadge,
  renderEmptyState,
  renderTrustBadges,
  setCompareIds,
  vehiclePlaceholderSvg,
} from "../components.js";

function parseDisplacementCc(engineSpec = "") {
  const match = String(engineSpec || "").match(/(\d+(?:\.\d+)?)\s*cc/i);
  return match ? Number(match[1]) : null;
}

function renderComparisonBarsSvg(bikes) {
  if (!bikes.length) return "";
  const maxPrice = Math.max(...bikes.map((b) => Number(b.asking_price) || 1), 1);
  const maxKm = Math.max(...bikes.map((b) => Number(b.vehicle.odometer_km) || 1), 1);
  const rowH = 54;
  const h = bikes.length * rowH + 34;

  const rows = bikes
    .map((b, idx) => {
      const v = b.vehicle;
      const y = idx * rowH + 22;
      const pW = Math.max(12, Math.round((Number(b.asking_price) / maxPrice) * 230));
      const kW = Math.max(12, Math.round((Number(v.odometer_km) / maxKm) * 230));
      return `
        <text x="6" y="${y + 12}" font-size="11.5" font-weight="700" fill="#ffffff">${esc(v.make)} ${esc(v.model)}</text>
        <rect x="175" y="${y}" width="${pW}" height="12" rx="2" fill="#ff5a00"/>
        <text x="${182 + pW}" y="${y + 10}" font-size="10.5" fill="#ffb185">${esc(formatINR(b.asking_price))}</text>
        <rect x="175" y="${y + 17}" width="${kW}" height="10" rx="2" fill="#4be398"/>
        <text x="${182 + kW}" y="${y + 26}" font-size="10.5" fill="#adb4c2">${esc(formatKm(v.odometer_km))}</text>
      `;
    })
    .join("");

  return `
    <div class="card section-block">
      <div class="flex-between" style="margin-bottom:10px;">
        <h2 class="h3">Visual Price vs. Odometer Snapshot</h2>
        <div class="flex-row small-text muted">
          <span><span style="display:inline-block;width:10px;height:10px;background:#ff5a00;border-radius:2px;margin-right:4px;"></span>Asking Price</span>
          <span><span style="display:inline-block;width:10px;height:10px;background:#4be398;border-radius:2px;margin-right:4px;"></span>Odometer (km)</span>
        </div>
      </div>
      <svg viewBox="0 0 540 ${h}" width="100%" role="img" aria-label="Motorcycle price and odometer visual comparison">${rows}</svg>
    </div>`;
}

export async function renderBikeCompare(container) {
  container.innerHTML = `
    <div class="page-header-editorial">
      <div>
        <span class="eyebrow-label"><span class="status-dot"></span> Side-by-Side Specification Matrix</span>
        <h1 class="h1" style="margin-top:10px;">Compare Motorcycles</h1>
        <p class="muted">Compare up to 3 motorcycles across price, mileage, engine displacement, PPI inspection verdict, and seller trust checks.</p>
      </div>
      <div class="flex-row">
        <a href="/bikes" data-link class="btn btn-secondary btn-sm">Browse All Bikes</a>
        <button type="button" id="cmp-clear-btn" class="btn btn-ghost btn-sm">Clear Selection</button>
      </div>
    </div>

    <div id="compare-root">
      <div class="state-box"><div class="spinner"></div><p>Loading motorcycles for comparison...</p></div>
    </div>
  `;

  const root = document.getElementById("compare-root");
  let allBikes = [];
  let detailedById = new Map();
  let diffOnly = false;

  try {
    const res = await apiRequest("/api/bikes/options");
    allBikes = res.items || [];
  } catch (err) {
    root.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
    return;
  }

  if (!allBikes.length) {
    root.innerHTML = renderEmptyState(
      "No motorcycles available to compare",
      "Publish or approve a bike listing first.",
      `<a href="/bikes" data-link class="btn btn-primary btn-sm">Go to Motorcycles</a>`
    );
    return;
  }

  // Parse ?ids=8,11 from URL if explicitly provided; otherwise keep existing user selection (empty by default)
  const qs = new URLSearchParams(window.location.search);
  const qsIds = (qs.get("ids") || "")
    .split(",")
    .map((x) => Number(x.trim()))
    .filter((id, idx, arr) => id && arr.indexOf(id) === idx && allBikes.some((b) => b.id === id));

  if (qsIds.length) {
    setCompareIds(qsIds);
  } else {
    const stored = getCompareIds().filter((id, idx, arr) => arr.indexOf(id) === idx && allBikes.some((b) => b.id === id));
    if (stored.length !== getCompareIds().length) {
      setCompareIds(stored);
    }
  }

  const renderCompareMatrix = async () => {
    const selectedIds = getCompareIds().filter((id) => allBikes.some((b) => b.id === id)).slice(0, 3);
    const slotIds = [selectedIds[0] || "", selectedIds[1] || "", selectedIds[2] || ""];
    const missingIds = selectedIds.length >= 2 ? selectedIds.filter((id) => !detailedById.has(id)) : [];
    if (missingIds.length) {
      try {
        const res = await apiRequest(`/api/listings?ids=${missingIds.join(",")}&page_size=${missingIds.length}`);
        for (const item of res.items || []) {
          detailedById.set(item.id, item);
        }
      } catch (err) {
        root.innerHTML = `<div class="alert alert-danger">${esc(err.message)}</div>`;
        return;
      }
    }
    const comparedBikes = selectedIds.length >= 2
      ? selectedIds.map((id) => detailedById.get(id)).filter(Boolean)
      : selectedIds.map((id) => {
          const opt = allBikes.find((b) => b.id === id);
          return opt ? { id: opt.id, asking_price: opt.asking_price, vehicle: { year: opt.year, make: opt.make, model: opt.model, odometer_km: 0 }, gallery: [] } : null;
        }).filter(Boolean);

    const priceVals = comparedBikes.map((b) => Number(b.asking_price));
    const kmVals = comparedBikes.map((b) => Number(b.vehicle.odometer_km));
    const yearVals = comparedBikes.map((b) => Number(b.vehicle.year));
    const minPrice = comparedBikes.length ? Math.min(...priceVals) : null;
    const minKm = comparedBikes.length ? Math.min(...kmVals) : null;
    const maxYear = comparedBikes.length ? Math.max(...yearVals) : null;
    const hasDistinctPrice = new Set(priceVals).size > 1;
    const hasDistinctKm = new Set(kmVals).size > 1;
    const hasDistinctYear = new Set(yearVals).size > 1;
    const ccValues = comparedBikes.map((b) => parseDisplacementCc(b.vehicle.engine_spec)).filter((n) => n !== null);
    const maxCc = ccValues.length ? Math.max(...ccValues) : null;
    const maxScore = comparedBikes.length
      ? Math.max(...comparedBikes.map((b) => Number(b.completeness?.completeness_score || 0)))
      : null;

    const currentYear = new Date().getFullYear();

    const specRows = comparedBikes.length < 2 ? [] : [
      {
        label: "Asking Price",
        values: comparedBikes.map((b) => {
          const isBest = hasDistinctPrice && Number(b.asking_price) === minPrice;
          return `<strong>${formatINR(b.asking_price)}</strong>${isBest ? `<span class="cmp-winner">Lowest Price</span>` : ""}`;
        }),
        raw: comparedBikes.map((b) => String(b.asking_price)),
      },
      {
        label: "Negotiability",
        values: comparedBikes.map((b) => (b.negotiable ? "Negotiable" : "Fixed price")),
        raw: comparedBikes.map((b) => String(Boolean(b.negotiable))),
      },
      {
        label: "Model Year",
        values: comparedBikes.map((b) => {
          const isBest = hasDistinctYear && Number(b.vehicle.year) === maxYear;
          return `${esc(b.vehicle.year)}${isBest ? `<span class="cmp-winner">Newest</span>` : ""}`;
        }),
        raw: comparedBikes.map((b) => String(b.vehicle.year)),
      },
      {
        label: "Odometer",
        values: comparedBikes.map((b) => {
          const isBest = hasDistinctKm && Number(b.vehicle.odometer_km) === minKm;
          return `${formatKm(b.vehicle.odometer_km)}${isBest ? `<span class="cmp-winner">Lowest Km</span>` : ""}`;
        }),
        raw: comparedBikes.map((b) => String(b.vehicle.odometer_km)),
      },
      {
        label: "Avg. Annual Usage",
        values: comparedBikes.map((b) => {
          const age = Math.max(1, currentYear - Number(b.vehicle.year));
          return `${formatKm(Math.round(Number(b.vehicle.odometer_km) / age))} / yr`;
        }),
        raw: comparedBikes.map((b) => String(Math.round(Number(b.vehicle.odometer_km) / Math.max(1, currentYear - Number(b.vehicle.year))))),
      },
      {
        label: "Engine / Displacement",
        values: comparedBikes.map((b) => {
          const cc = parseDisplacementCc(b.vehicle.engine_spec);
          const isBest = comparedBikes.length > 1 && cc !== null && maxCc !== null && cc === maxCc && new Set(ccValues).size > 1;
          return `${esc(b.vehicle.engine_spec || "Not specified")}${isBest ? `<span class="cmp-winner">Largest CC</span>` : ""}`;
        }),
        raw: comparedBikes.map((b) => String(b.vehicle.engine_spec || "")),
      },
      {
        label: "Fuel & Gearbox",
        values: comparedBikes.map((b) => `${esc(b.vehicle.fuel_type)} · ${esc(b.vehicle.transmission)}`),
        raw: comparedBikes.map((b) => `${b.vehicle.fuel_type}|${b.vehicle.transmission}`),
      },
      {
        label: "Color Finish",
        values: comparedBikes.map((b) => esc(b.vehicle.color || "Not specified")),
        raw: comparedBikes.map((b) => String(b.vehicle.color || "")),
      },
      {
        label: "Location",
        values: comparedBikes.map((b) => `${esc(b.vehicle.city || "India")}${b.vehicle.state ? `, ${esc(b.vehicle.state)}` : ""}`),
        raw: comparedBikes.map((b) => `${b.vehicle.city}|${b.vehicle.state}`),
      },
      {
        label: "Approved PPI Verdict",
        values: comparedBikes.map((b) =>
          b.approved_inspection
            ? `${renderBadge(`PPI ${b.approved_inspection.recommendation}`, b.approved_inspection.recommendation === "BUY" ? "success" : "warn", "✓")} <div class="small-text muted" style="margin-top:4px;">${esc(b.approved_inspection.report_date)}</div>`
            : `<span class="muted">No approved PPI yet</span>`
        ),
        raw: comparedBikes.map((b) => b.approved_inspection?.recommendation || "none"),
      },
      {
        label: "Listing Completeness",
        values: comparedBikes.map((b) => {
          const score = b.completeness?.completeness_score;
          if (score === undefined || score === null) return "—";
          const isBest = comparedBikes.length > 1 && Number(score) === maxScore && new Set(comparedBikes.map((x) => x.completeness?.completeness_score)).size > 1;
          return `${score} / 100${isBest ? `<span class="cmp-winner">Most Complete</span>` : ""}`;
        }),
        raw: comparedBikes.map((b) => String(b.completeness?.completeness_score ?? "")),
      },
      {
        label: "Document Review",
        values: comparedBikes.map((b) =>
          renderBadge(String(b.document_review_state || "pending").replaceAll("_", " "), b.document_review_state === "reviewed" ? "success" : "warn", "•")
        ),
        raw: comparedBikes.map((b) => b.document_review_state),
      },
      {
        label: "Seller & Trust Badges",
        values: comparedBikes.map((b) => `
          <div><strong>${esc(b.seller?.display_name || "Seller")}</strong> <span class="small-text muted">(${esc((b.seller?.seller_type || "").replaceAll("_", " "))})</span></div>
          <div class="flex-row" style="margin-top:6px;">${renderTrustBadges(b.seller?.verified_badges || [])}</div>
        `),
        raw: comparedBikes.map((b) => `${b.seller?.display_name}|${(b.seller?.verified_badges || []).join(",")}`),
      },
      {
        label: "Lifecycle Actions",
        values: comparedBikes.map((b) => `
          <div class="flex-row">
            <a href="/listings/${b.id}" data-link class="btn btn-primary btn-sm">Inspect →</a>
            <a href="/parts?vehicle_category=bike&make=${encodeURIComponent(b.vehicle.make)}&model=${encodeURIComponent(b.vehicle.model)}&year=${b.vehicle.year}" data-link class="btn btn-secondary btn-sm">Parts</a>
          </div>
        `),
        raw: comparedBikes.map((b) => String(b.id)),
        alwaysShow: true,
      },
    ];

    const visibleRows = diffOnly
      ? specRows.filter((row) => row.alwaysShow || new Set(row.raw).size > 1)
      : specRows;

    root.innerHTML = `
      <div class="card section-block">
        <div class="flex-between" style="margin-bottom:14px;">
          <div>
            <h2 class="h3">Select Two Motorcycles to Compare</h2>
            <p class="small-text muted" style="margin:0;">Select two motorcycles to compare (up to 3 supported), or click <strong>+ Compare</strong> on any listing card.</p>
          </div>
          ${comparedBikes.length >= 2 ? `
          <label class="flex-row small-text" style="cursor:pointer;">
            <input type="checkbox" id="cmp-diff-toggle" ${diffOnly ? "checked" : ""} style="width:auto;" />
            <span>Highlight Differences Only</span>
          </label>` : ""}
        </div>

        <div class="compare-slot-bar">
          ${[0, 1, 2]
            .map((slotIdx) => {
              const currentId = Number(slotIds[slotIdx]) || 0;
              const otherSelected = new Set(
                slotIds
                  .map((id, i) => (i !== slotIdx ? Number(id) : 0))
                  .filter(Boolean)
              );
              return `
            <div class="field">
              <div class="flex-between" style="margin-bottom:4px;">
                <label for="cmp-slot-${slotIdx}" style="margin:0;">Motorcycle ${slotIdx + 1}${slotIdx === 2 ? " (Optional)" : ""}</label>
                ${currentId ? `<button type="button" class="btn btn-ghost btn-sm cmp-slot-clear-btn" data-slot="${slotIdx}" style="padding:2px 8px;font-size:11px;">Clear</button>` : ""}
              </div>
              <select id="cmp-slot-${slotIdx}" class="cmp-slot-select" data-slot="${slotIdx}">
                <option value="">— Select a motorcycle —</option>
                ${allBikes
                  .map((b) => {
                    const isSelectedHere = currentId === b.id;
                    const isSelectedElsewhere = otherSelected.has(b.id);
                    return `
                  <option value="${b.id}" ${isSelectedHere ? "selected" : ""} ${isSelectedElsewhere ? "disabled" : ""}>
                    ${esc(b.year ?? b.vehicle?.year)} ${esc(b.make ?? b.vehicle?.make)} ${esc(b.model ?? b.vehicle?.model)} (${formatINR(b.asking_price)})${isSelectedElsewhere ? " — Already selected" : ""}
                  </option>`;
                  })
                  .join("")}
              </select>
            </div>`;
            })
            .join("")}
        </div>
      </div>

      ${comparedBikes.length < 2 ? renderEmptyState(
        comparedBikes.length === 0 ? "Select two motorcycles to compare" : "Select one more motorcycle to compare",
        comparedBikes.length === 0
          ? "Choose Motorcycle 1 and Motorcycle 2 from the dropdowns above to view the side-by-side specification comparison."
          : `${esc(comparedBikes[0].vehicle.year)} ${esc(comparedBikes[0].vehicle.make)} ${esc(comparedBikes[0].vehicle.model)} is selected. Pick a second motorcycle above to start comparing.`
      ) : `
        <div class="compare-matrix-wrap section-block">
          <table class="compare-table">
            <thead>
              <tr>
                <th class="cmp-metric-col">Specification</th>
                ${comparedBikes
                  .map((b) => {
                    const v = b.vehicle;
                    const thumb = b.gallery?.[0]?.url
                      ? `<img src="${esc(b.gallery[0].url)}" alt="${esc(v.year + ' ' + v.make + ' ' + v.model)}" />`
                      : vehiclePlaceholderSvg();
                    return `
                      <th class="compare-bike-head">
                        <div class="compare-bike-photo">${thumb}</div>
                        <div class="flex-between" style="align-items:flex-start;">
                          <div>
                            <div class="small-text" style="color:var(--accent);font-weight:800;letter-spacing:0.12em;text-transform:uppercase;">${esc(v.make)} · ${esc(v.year)}</div>
                            <a href="/listings/${b.id}" data-link style="font-size:17px;font-weight:800;color:#ffffff;text-transform:uppercase;">${esc(v.model)}</a>
                            <div class="small-text muted">${esc(v.variant || "")}</div>
                          </div>
                          <button type="button" class="btn btn-ghost btn-sm cmp-remove-btn" data-id="${b.id}" title="Remove from comparison">✕</button>
                        </div>
                      </th>`;
                  })
                  .join("")}
              </tr>
            </thead>
            <tbody>
              ${visibleRows
                .map((row) => {
                  const hasDiff = new Set(row.raw).size > 1;
                  return `
                    <tr class="${hasDiff ? "cmp-row-diff" : ""}">
                      <td class="cmp-metric-col">${esc(row.label)}</td>
                      ${row.values.map((val) => `<td class="tabular">${val}</td>`).join("")}
                    </tr>`;
                })
                .join("")}
            </tbody>
          </table>
        </div>

        ${renderComparisonBarsSvg(comparedBikes)}
      `}
    `;

    document.getElementById("cmp-diff-toggle")?.addEventListener("change", (e) => {
      diffOnly = e.target.checked;
      renderCompareMatrix();
    });

    root.querySelectorAll(".cmp-slot-select").forEach((sel) => {
      sel.addEventListener("change", () => {
        const next = [];
        root.querySelectorAll(".cmp-slot-select").forEach((s) => {
          const val = Number(s.value);
          if (val && !next.includes(val)) next.push(val);
        });
        setCompareIds(next);
        renderCompareMatrix();
      });
    });

    root.querySelectorAll(".cmp-slot-clear-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const slotIdx = Number(btn.dataset.slot);
        const sel = document.getElementById(`cmp-slot-${slotIdx}`);
        if (sel) sel.value = "";
        const next = [];
        root.querySelectorAll(".cmp-slot-select").forEach((s) => {
          const val = Number(s.value);
          if (val && !next.includes(val)) next.push(val);
        });
        setCompareIds(next);
        renderCompareMatrix();
      });
    });

    root.querySelectorAll(".cmp-remove-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.id);
        setCompareIds(getCompareIds().filter((x) => x !== id));
        renderCompareMatrix();
      });
    });
  };

  document.getElementById("cmp-clear-btn")?.addEventListener("click", () => {
    clearCompareIds();
    renderCompareMatrix();
  });

  renderCompareMatrix();
}
