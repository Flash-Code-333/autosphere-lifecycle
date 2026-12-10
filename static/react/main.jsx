import React, { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { apiRequest, hasRole, refreshSession, state } from "../js/api.js";
import { closeModal, formatINR } from "../js/components.js";
import { renderAccount } from "../js/pages/account.js";
import { renderReverseAuction } from "../js/pages/auction.js";
import {
  renderAdminDashboard,
  renderInspectorDashboard,
  renderPartsSellerDashboard,
  renderSellerDashboard,
} from "../js/pages/dashboards.js";
import { renderGarage, renderSharedGarageSummary } from "../js/pages/garage.js";
import { renderHome } from "../js/pages/home.js";
import { renderInspections } from "../js/pages/inspections.js";
import { renderListingDetail, renderMarketplace } from "../js/pages/marketplace.js";
import { renderMessages } from "../js/pages/messages.js";
import { renderPartsFinder } from "../js/pages/parts.js";
import { renderVehicleWant } from "../js/pages/vehicle_want.js";
import "../css/tokens.css";
import "../css/base.css";
import "../css/components.css";
import "../css/pages.css";
import "../css/react-theme.css";

const primaryNavigation = [
  { href: "/", label: "Home" },
  { href: "/cars", label: "Cars" },
  { href: "/bikes", label: "Bikes" },
  { href: "/vehicle-want", label: "Vehicle I Want" },
  { href: "/inspections", label: "Inspections" },
  { href: "/garage", label: "My Garage" },
  { href: "/parts", label: "Spare Parts" },
  { href: "/reverse-auction", label: "Reverse Auction" },
  { href: "/messages", label: "Messages" },
];

function routeTo(container, path, onAccountUpdate) {
  if (path === "/" || path === "") return renderHome(container);
  if (path === "/cars") return renderMarketplace(container, "car");
  if (path === "/bikes") return renderMarketplace(container, "bike");
  if (/^\/listings\/\d+$/.test(path)) {
    return renderListingDetail(container, path.split("/")[2]);
  }
  if (path === "/vehicle-want") return renderVehicleWant(container);
  if (path === "/inspections") return renderInspections(container);
  if (path === "/garage") return renderGarage(container);
  if (path.startsWith("/garage/shared/")) {
    return renderSharedGarageSummary(container, path.replace("/garage/shared/", ""));
  }
  if (path === "/parts") return renderPartsFinder(container);
  if (path === "/reverse-auction") return renderReverseAuction(container);
  if (path === "/messages") return renderMessages(container);
  if (path === "/account") return renderAccount(container, onAccountUpdate);
  if (path === "/dashboard/seller") return renderSellerDashboard(container);
  if (path === "/dashboard/parts-seller") return renderPartsSellerDashboard(container);
  if (path === "/dashboard/inspector") return renderInspectorDashboard(container);
  if (path === "/dashboard/admin") return renderAdminDashboard(container);

  container.innerHTML = `
    <div class="state-box">
      <h1 class="h2">Page Not Found</h1>
      <p class="muted">The requested route <code></code> does not exist.</p>
      <a href="/" data-link class="btn btn-primary btn-sm">Return Home</a>
    </div>`;
  container.querySelector("code").textContent = path;
  return Promise.resolve();
}

function BrandWordmark() {
  return (
    <span className="brand">
      AUTO<span>sphere</span>
      <i aria-hidden="true" />
    </span>
  );
}

function HeaderQuickSearch({ onNavigate }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const wrapRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        setOpen(true);
        setTimeout(() => inputRef.current?.focus(), 20);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setLoading(true);
    const qs = query.trim() ? `?q=${encodeURIComponent(query.trim())}&page_size=6` : "?page_size=6";
    apiRequest(`/api/listings${qs}`)
      .then((data) => {
        if (!cancelled) setResults(data.items || []);
      })
      .catch(() => {
        if (!cancelled) setResults([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, query]);

  return (
    <div className={`nav-rech${open ? " open" : ""}`} ref={wrapRef} role="search">
      <button
        type="button"
        className="nr-trigger"
        aria-expanded={open}
        aria-label="Quick search vehicles"
        onClick={() => {
          setOpen((prev) => !prev);
          setTimeout(() => inputRef.current?.focus(), 20);
        }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className="nr-ph">Search make, model, city…</span>
        <kbd className="nr-kbd">/</kbd>
      </button>

      {open && (
        <div className="nr-panel" role="region" aria-label="Quick search results">
          <label className="nr-q">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search BMW, Swift, Classic 350, Pune…"
              autoComplete="off"
            />
          </label>

          <div className="nr-results">
            {loading ? (
              <div className="small-text muted" style={{ padding: "12px 8px" }}>Searching listings…</div>
            ) : results.length === 0 ? (
              <div className="small-text muted" style={{ padding: "12px 8px" }}>
                No approved vehicles match “{query}”. Try <a href="/vehicle-want" data-link onClick={() => setOpen(false)}>Vehicle I Want</a>.
              </div>
            ) : (
              results.map((item) => {
                const v = item.vehicle;
                const thumbUrl = item.gallery?.[0]?.url;
                return (
                  <a
                    key={item.id}
                    href={`/listings/${item.id}`}
                    data-link
                    className="nr-res"
                    onClick={() => setOpen(false)}
                  >
                    {thumbUrl ? (
                      <img src={thumbUrl} alt={`${v.year} ${v.make} ${v.model}`} />
                    ) : (
                      <span className="garage-round" style={{ width: 48, height: 32, borderRadius: 6, fontSize: 10 }}>
                        {v.category.toUpperCase()}
                      </span>
                    )}
                    <div className="nr-res-txt">
                      <strong>{v.year} {v.make} {v.model} {v.variant || ""}</strong>
                      <small>{formatINR(item.asking_price)} · {v.city} · {v.fuel_type}</small>
                    </div>
                  </a>
                );
              })
            )}
          </div>

          <div className="nr-foot">
            <span>{results.length} result{results.length === 1 ? "" : "s"}</span>
            <div className="flex-row">
              <a href="/cars" data-link onClick={() => setOpen(false)}>All Cars</a>
              <a href="/bikes" data-link onClick={() => setOpen(false)}>All Bikes</a>
              <a href="/parts" data-link onClick={() => setOpen(false)}>Parts Finder</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function RoleLinks() {
  const links = [];
  if (hasRole("individual_seller", "dealer", "admin")) {
    links.push(["/dashboard/seller", "Seller Workspace"]);
  }
  if (hasRole("parts_seller", "admin")) {
    links.push(["/dashboard/parts-seller", "Parts Seller Workspace"]);
  }
  if (hasRole("inspector", "garage_partner", "admin")) {
    links.push(["/dashboard/inspector", "Inspector / Partner"]);
  }
  if (hasRole("admin")) links.push(["/dashboard/admin", "Admin Dashboard"]);
  if (!links.length) return null;

  return (
    <div className="role-bar">
      <div className="role-bar-inner">
        <strong>Workspaces</strong>
        {links.map(([href, label]) => (
          <a href={href} data-link className="btn btn-ghost btn-sm" key={href}>
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}

function App() {
  const mainRef = useRef(null);
  const [location, setLocation] = useState(
    () => window.location.pathname + window.location.search,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [sessionReady, setSessionReady] = useState(false);
  const [, setHeaderRevision] = useState(0);
  const path = location.split("?")[0];
  const platformTitle = state.publicSettings.platform_title || "AutoSphere";
  const updateHeader = useCallback(() => {
    setHeaderRevision((revision) => revision + 1);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = "obsidian";
    document.body.classList.add("theme-obsidian");
    document.body.classList.remove("theme-workspace", "theme-showroom");
  }, []);

  const navigate = useCallback((to) => {
    window.history.pushState({}, "", to);
    setLocation(window.location.pathname + window.location.search);
    setMenuOpen(false);
    setMegaOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    window.appNavigate = navigate;
    const handlePopState = () =>
      setLocation(window.location.pathname + window.location.search);
    const handleClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest("a[data-link]");
      if (!link || link.target === "_blank") return;
      event.preventDefault();
      navigate(link.getAttribute("href"));
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeModal();
        setMegaOpen(false);
        setMenuOpen(false);
      }
    };

    window.addEventListener("popstate", handlePopState);
    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKeyDown);
    refreshSession().then(() => setSessionReady(true));

    return () => {
      window.removeEventListener("popstate", handlePopState);
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKeyDown);
      delete window.appNavigate;
    };
  }, [navigate]);

  useEffect(() => {
    if (!sessionReady || !mainRef.current) return;
    const main = mainRef.current;
    main.innerHTML = `<div class="state-box"><div class="spinner" aria-hidden="true"></div><p>Loading platform workspace...</p></div>`;
    let active = true;
    Promise.resolve()
      .then(() => routeTo(main, path, updateHeader))
      .catch((error) => {
        if (!active) return;
        const alert = document.createElement("div");
        alert.className = "alert alert-danger";
        alert.textContent = error.message || "Unable to load this page.";
        main.replaceChildren(alert);
      });
    return () => {
      active = false;
    };
  }, [location, path, sessionReady, updateHeader]);

  const userLabel = state.user
    ? `${state.user.full_name.split(" ")[0]}${state.unreadNotifications > 0 ? ` (${state.unreadNotifications})` : ""}`
    : "Sign in";

  const hasRoles = hasRole("individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin");

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <header className={`site-header${scrolled ? " scrolled" : ""}${megaOpen ? " mega-open" : ""}`}>
        <div className="nav-frost" aria-hidden="true">
          <div /><div /><div /><div />
        </div>

        <div className="site-header-bar">
          <div className="header-left">
            <a href="/" data-link aria-label="AutoSphere Home" onClick={() => setMegaOpen(false)}>
              <BrandWordmark />
            </a>

            <button
              type="button"
              className="mega-trigger"
              aria-expanded={megaOpen}
              aria-controls="mega-menu"
              onClick={() => setMegaOpen((o) => !o)}
            >
              <span>Menu</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            <nav className="primary-nav" aria-label="Primary navigation">
              {primaryNavigation.slice(0, 6).map(({ href, label }) => (
                <a
                  href={href}
                  data-link
                  className={`nav-link${(href === "/" ? path === "/" : path.startsWith(href)) ? " active" : ""}`}
                  key={href}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {path !== "/" ? <HeaderQuickSearch onNavigate={navigate} /> : <div />}

          <div className="header-right">
            <nav className="primary-nav" aria-label="Lifecycle tools">
              {primaryNavigation.slice(6).map(({ href, label }) => (
                <a
                  href={href}
                  data-link
                  className={`nav-link${path.startsWith(href) ? " active" : ""}`}
                  key={href}
                >
                  {label}
                </a>
              ))}
            </nav>

            <a href="/account" data-link className="nav-pill-btn">
              <span>{userLabel}</span>
            </a>

            <button
              type="button"
              className="mobile-nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span>{menuOpen ? "Close" : "Menu"}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                {menuOpen ? <path d="M18 6 6 18M6 6l12 12" /> : <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>}
              </svg>
            </button>
          </div>
        </div>

        <RoleLinks />
      </header>

      {megaOpen && (
        <div className="mega-menu" id="mega-menu">
          <div className="mega-inner">
            <div className="mega-col">
              <span className="mega-label">Marketplace</span>
              <a href="/" data-link className={path === "/" ? "active" : ""}>Home Collection</a>
              <a href="/cars" data-link className={path === "/cars" ? "active" : ""}>Used Cars</a>
              <a href="/bikes" data-link className={path === "/bikes" ? "active" : ""}>Used Bikes</a>
              <a href="/vehicle-want" data-link className={path === "/vehicle-want" ? "active" : ""}>Vehicle I Want</a>
            </div>
            <div className="mega-col">
              <span className="mega-label">Inspect &amp; Own</span>
              <a href="/inspections" data-link className={path === "/inspections" ? "active" : ""}>PPI / PDI Inspections</a>
              <a href="/garage" data-link className={path === "/garage" ? "active" : ""}>My Garage</a>
              <a href="/parts" data-link className={path === "/parts" ? "active" : ""}>Smart Parts Finder</a>
              <a href="/reverse-auction" data-link className={path === "/reverse-auction" ? "active" : ""}>Reverse Auction</a>
            </div>
            <div className="mega-col">
              <span className="mega-label">Account &amp; Trust</span>
              <a href="/messages" data-link className={path === "/messages" ? "active" : ""}>Messages &amp; Masked Call</a>
              <a href="/account" data-link className={path === "/account" ? "active" : ""}>Account &amp; Verification</a>
              {hasRole("individual_seller", "dealer", "admin") && <a href="/dashboard/seller" data-link>Seller Workspace</a>}
              {hasRole("admin") && <a href="/dashboard/admin" data-link>Admin Dashboard</a>}
            </div>
            <a href="/inspections" data-link className="mega-feature">
              <div>
                <small>Academic Prototype · ₹0 Local Mode</small>
                <strong>Discover → Inspect → Buy → Own → Maintain → Resell</strong>
                <p>
                  Every vehicle connects across verified seller badges, 12-section PPI checklists, My Garage tracking, and Reverse Auctions.
                </p>
              </div>
              <span className="btn btn-primary btn-sm" style={{ alignSelf: "flex-start" }}>Open PPI Reports</span>
            </a>
          </div>
        </div>
      )}

      {menuOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
          {primaryNavigation.map(({ href, label }) => (
            <a href={href} data-link key={href}>{label}</a>
          ))}
          <a href="/account" data-link>Account ({userLabel})</a>
        </nav>
      )}

      <main
        id="main-content"
        key={location}
        ref={mainRef}
        className={`container main-shell${hasRoles ? " has-role-bar" : ""}`}
        tabIndex="-1"
      >
        {!sessionReady && (
          <div className="state-box">
            <div className="spinner" aria-hidden="true" />
            <p>Loading platform workspace...</p>
          </div>
        )}
      </main>

      <footer className="alpine-footer">
        <div className="footer-horizon" aria-hidden="true">
          <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
            <defs>
              <radialGradient id="footer-glow" cx="50%" cy="100%" r="75%">
                <stop offset="0%" stopColor="rgba(13, 110, 253, 0.16)" />
                <stop offset="55%" stopColor="rgba(236, 0, 0, 0.08)" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            </defs>
            <rect width="1440" height="320" fill="url(#footer-glow)" />
            <path
              d="M0 280 L190 215 L360 250 L540 168 L740 230 L960 154 L1180 220 L1340 185 L1440 235 L1440 320 L0 320 Z"
              fill="rgba(255, 255, 255, 0.025)"
            />
            <path
              d="M0 300 L260 255 L460 275 L690 210 L890 265 L1120 205 L1440 270 L1440 320 L0 320 Z"
              fill="rgba(0, 0, 0, 0.35)"
            />
          </svg>
        </div>

        <div className="footer-80k">
          <div className="f-brand">
            <a href="/" data-link aria-label="AutoSphere Home">
              <BrandWordmark />
            </a>
            <p>
              Unified automotive marketplace &amp; vehicle lifecycle prototype for cars and bikes.
              Discover → Inspect → Buy → Own → Maintain → Repair → Resell.
            </p>
          </div>

          <div className="f-cols">
            <nav className="f-col" aria-label="Marketplace">
              <span className="f-title">Marketplace</span>
              <ul>
                <li><a href="/" data-link>Featured Collection</a></li>
                <li><a href="/cars" data-link>Used Cars</a></li>
                <li><a href="/bikes" data-link>Used Bikes</a></li>
                <li><a href="/vehicle-want" data-link>Vehicle I Want</a></li>
              </ul>
            </nav>

            <nav className="f-col" aria-label="Lifecycle Tools">
              <span className="f-title">Lifecycle &amp; Parts</span>
              <ul>
                <li><a href="/inspections" data-link>PPI / PDI Reports</a></li>
                <li><a href="/garage" data-link>My Garage</a></li>
                <li><a href="/parts" data-link>Smart Parts Finder</a></li>
                <li><a href="/reverse-auction" data-link>Reverse Auction</a></li>
              </ul>
            </nav>

            <nav className="f-col" aria-label="Platform">
              <span className="f-title">Account &amp; Trust</span>
              <ul>
                <li><a href="/messages" data-link>Messages &amp; Masked Call</a></li>
                <li><a href="/account" data-link>Account &amp; Demo Sign-In</a></li>
                <li><a href="/docs" target="_blank" rel="noreferrer">OpenAPI Docs</a></li>
              </ul>
            </nav>
          </div>

          <div className="f-bottom">
            <span>
              {platformTitle} · ₹0 Academic Prototype — Simulated payments, masked calls &amp; demo inventory only.
            </span>
            <span className="f-legal">
              <span>Indicative valuations are not certified appraisals</span>
              <span>Untested PPI items never imply passed</span>
            </span>
          </div>
        </div>
      </footer>

      <div id="toast-region" className="toast-region" aria-live="polite" aria-atomic="true" />
      <div
        id="modal-root"
        className="modal-backdrop hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        <div className="modal-panel">
          <div className="modal-header">
            <h2 id="modal-title" className="h3">Dialog</h2>
            <button id="modal-close-btn" type="button" className="btn btn-ghost btn-sm" aria-label="Close dialog" onClick={closeModal}>
              Close
            </button>
          </div>
          <div id="modal-body" className="modal-body" />
        </div>
      </div>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
