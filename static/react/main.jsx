import React, { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { apiRequest, hasRole, refreshSession, state } from "../js/api.js";
import {
  closeModal,
  formatINR,
  getCompareIds,
} from "../js/components.js";
import { renderAccount } from "../js/pages/account.js";
import { renderReverseAuction } from "../js/pages/auction.js";
import { renderBikeCompare } from "../js/pages/compare.js";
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
import "./components/BorderGlow.css";
import { attachBorderGlowToElement } from "./components/BorderGlow.jsx";
import { HexagonPattern } from "./components/HexagonPattern.jsx";
import { unmountReactIn } from "./mount.js";

const primaryNavigation = [
  { href: "/", label: "Home" },
  { href: "/bikes", label: "Bikes" },
  { href: "/compare", label: "Compare" },
  { href: "/vehicle-want", label: "Evaluate" },
  { href: "/inspections", label: "Inspect" },
  { href: "/garage", label: "Garage" },
  { href: "/parts", label: "Parts" },
  { href: "/reverse-auction", label: "Auction" },
  { href: "/messages", label: "Messages" },
];

function routeTo(container, path, onAccountUpdate) {
  if (path === "/" || path === "") return renderHome(container);
  if (path === "/bikes") return renderMarketplace(container, "bike");
  if (path === "/compare") return renderBikeCompare(container);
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

function BrandEmblem({ className = "brand-emblem" }) {
  return (
    <svg className={className} viewBox="0 0 48 44" fill="none" aria-hidden="true">
      <path
        d="M24 3 41 11.5v11.5c0 9.6-7 15.8-17 18C14 38.8 7 32.6 7 23V11.5L24 3Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M15 26.5 24 12l9 14.5h-4.6L24 19l-4.4 7.5H15Z" fill="currentColor" />
      <path d="M18.5 30.5h11" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

function BrandWordmark() {
  return (
    <span className="brand-lockup">
      <BrandEmblem />
      <span className="brand">
        AUTO<span>MOTO</span>
      </span>
    </span>
  );
}

function HeaderQuickSearch() {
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
    const timer = setTimeout(() => {
      const qs = query.trim()
        ? `?category=bike&q=${encodeURIComponent(query.trim())}&page_size=6`
        : "?category=bike&page_size=6";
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
    }, query.trim() ? 160 : 0);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [open, query]);

  return (
    <div className={`nav-rech${open ? " open" : ""}`} ref={wrapRef} role="search">
      <button
        type="button"
        className="header-icon-btn"
        aria-expanded={open}
        aria-label="Quick search motorcycles"
        title="Search motorcycles (/)"
        onClick={() => {
          setOpen((prev) => !prev);
          setTimeout(() => inputRef.current?.focus(), 20);
        }}
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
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
              placeholder="Search KTM, Triumph, Classic 350, R15, Pune…"
              autoComplete="off"
            />
            <kbd className="nr-kbd">ESC</kbd>
          </label>

          <div className="nr-results">
            {loading ? (
              <div className="small-text muted" style={{ padding: "12px 8px" }}>Searching motorcycles…</div>
            ) : results.length === 0 ? (
              <div className="small-text muted" style={{ padding: "12px 8px" }}>
                No approved motorcycles match “{query}”. Try <a href="/vehicle-want" data-link onClick={() => setOpen(false)}>Evaluate Bike</a>.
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
                      <span className="garage-round" style={{ width: 48, height: 32, borderRadius: 4, fontSize: 10 }}>
                        BIKE
                      </span>
                    )}
                    <div className="nr-res-txt">
                      <strong>{v.year} {v.make} {v.model} {v.variant || ""}</strong>
                      <small>{formatINR(item.asking_price)} · {v.city} · {v.engine_spec || v.fuel_type}</small>
                    </div>
                  </a>
                );
              })
            )}
          </div>

          <div className="nr-foot">
            <span>{results.length} motorcycle{results.length === 1 ? "" : "s"}</span>
            <div className="flex-row">
              <a href="/bikes" data-link onClick={() => setOpen(false)}>All Bikes</a>
              <a href="/compare" data-link onClick={() => setOpen(false)}>Compare Bikes</a>
              <a href="/parts" data-link onClick={() => setOpen(false)}>Parts Finder</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function isNavActive(href, path, isHome) {
  if (href === "/") return isHome;
  if (href === "/bikes") return path === "/bikes" || path.startsWith("/listings/");
  return path.startsWith(href);
}

function getRoleLinks() {
  const links = [];
  const isAdmin = hasRole("admin");
  if (!isAdmin && hasRole("individual_seller", "dealer")) {
    links.push(["/dashboard/seller", "Seller Workspace"]);
  }
  if (!isAdmin && hasRole("parts_seller")) {
    links.push(["/dashboard/parts-seller", "Parts Seller Workspace"]);
  }
  if (hasRole("inspector", "garage_partner", "admin")) {
    links.push(["/dashboard/inspector", "Inspector / Partner"]);
  }
  if (isAdmin) links.push(["/dashboard/admin", "Admin Dashboard"]);
  return links;
}

function RoleLinks() {
  const links = getRoleLinks();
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
  const headerRef = useRef(null);
  const [location, setLocation] = useState(
    () => window.location.pathname + window.location.search,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [sessionReady, setSessionReady] = useState(false);
  const [compareIds, setCompareIdsState] = useState(() => getCompareIds());
  const [, setHeaderRevision] = useState(0);
  const path = location.split("?")[0];
  const isHome = path === "/" || path === "";
  const platformTitle = state.publicSettings.platform_title || "AutoSphere Moto";
  const updateHeader = useCallback(() => {
    setHeaderRevision((revision) => revision + 1);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = "obsidian";
    document.body.classList.add("theme-obsidian");
    document.body.classList.remove("theme-workspace", "theme-showroom");
  }, []);

  useEffect(() => {
    const syncCompare = (e) => {
      setCompareIdsState(e.detail?.ids || getCompareIds());
    };
    window.addEventListener("autosphere:compare-change", syncCompare);
    window.addEventListener("storage", syncCompare);
    return () => {
      window.removeEventListener("autosphere:compare-change", syncCompare);
      window.removeEventListener("storage", syncCompare);
    };
  }, []);

  const navigate = useCallback((to) => {
    window.history.pushState({}, "", to);
    setLocation(window.location.pathname + window.location.search);
    setMenuOpen(false);
    setMegaOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    window.appNavigate = navigate;
    const handlePopState = () =>
      setLocation(window.location.pathname + window.location.search);
    const handleClick = (event) => {
      const target = event.target;
      if (!target.closest(".site-header") && !target.closest("#mega-menu")) {
        setMegaOpen(false);
      }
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
    const headerEl = headerRef.current;
    if (!headerEl) return undefined;
    const syncHeaderHeight = () => {
      const h = Math.ceil(headerEl.getBoundingClientRect().height);
      if (h > 0) {
        document.documentElement.style.setProperty("--header-height", `${h}px`);
      }
    };
    syncHeaderHeight();
    if (typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(syncHeaderHeight);
    ro.observe(headerEl);
    return () => ro.disconnect();
  }, [sessionReady, location]);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return undefined;
    const selector = [
      ".card:not([data-bg-wired='1'])",
      ".other-card:not([data-bg-wired='1'])",
      ".spec-card:not([data-bg-wired='1'])",
      ".kpi-card:not([data-bg-wired='1'])",
      ".diagram-box:not([data-bg-wired='1'])",
      ".top-surface:not([data-bg-wired='1'])",
      ".brand-loop-strip:not([data-bg-wired='1'])",
    ].join(", ");

    let rafId = 0;
    const applyGlowToContainers = () => {
      rafId = 0;
      const targets = main.querySelectorAll(selector);
      if (!targets.length) return;
      targets.forEach((el) => {
        if (el.closest("#hero-bike-stage") || el.classList.contains("magic-bento__card")) return;
        const isSmall = el.classList.contains("kpi-card") || el.classList.contains("other-card");
        attachBorderGlowToElement(el, {
          borderRadius: el.classList.contains("top-surface") || el.classList.contains("brand-loop-strip") ? 12 : isSmall ? 10 : 10,
          glowRadius: isSmall ? 22 : 28,
          glowIntensity: 0.85,
          edgeSensitivity: 24,
        });
      });
    };

    const scheduleGlow = (mutations) => {
      if (rafId) return;
      if (mutations && !mutations.some((m) => Array.from(m.addedNodes).some((n) => n.nodeType === 1 && !n.classList?.contains("edge-light")))) {
        return;
      }
      rafId = requestAnimationFrame(applyGlowToContainers);
    };

    applyGlowToContainers();
    const observer = new MutationObserver(scheduleGlow);
    observer.observe(main, { childList: true, subtree: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [sessionReady]);

  useEffect(() => {
    if (!sessionReady || !mainRef.current) return;
    const main = mainRef.current;
    unmountReactIn(main);
    main.innerHTML = `<div class="state-box" style="margin:32px auto;max-width:520px;"><div class="spinner" aria-hidden="true"></div><p>Loading platform workspace...</p></div>`;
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

  const userFirstName = state.user ? state.user.full_name.split(" ")[0] : "Sign in";
  const hasRoles = hasRole("individual_seller", "dealer", "parts_seller", "inspector", "garage_partner", "admin");

  return (
    <>
      <div className="site-hexagon-bg" aria-hidden="true">
        <HexagonPattern
          radius={40}
          gap={4}
          direction="horizontal"
          className="hexagon-pattern--dark"
          hexagons={[
            [1, 1],
            [3, 4],
            [5, 2],
            [7, 5],
            [9, 1],
            [11, 3],
            [13, 6],
            [15, 2],
            [17, 4],
            [20, 1],
            [22, 5],
            [25, 3],
          ]}
        />
      </div>

      <a href="#main-content" className="skip-link">Skip to main content</a>

      <header ref={headerRef} className={`site-header${megaOpen ? " mega-open" : ""}`}>
        <div className="site-header-bar">
          <div className="header-left">
            <a href="/" data-link aria-label="AutoSphere Moto Home" onClick={() => setMegaOpen(false)}>
              <BrandWordmark />
            </a>
            <span className="header-moto-tag">Motorcycles</span>
          </div>

          <nav className="primary-nav" aria-label="Primary navigation">
            {primaryNavigation.map(({ href, label }) => {
              const isAct = isNavActive(href, path, isHome);
              return (
                <a
                  href={href}
                  data-link
                  className={`nav-link${isAct ? " active" : ""}`}
                  aria-current={isAct ? "page" : undefined}
                  key={href}
                >
                  <span>{label}</span>
                  {href === "/compare" && compareIds.length > 0 && (
                    <span className="nav-compare-pill">{compareIds.length}</span>
                  )}
                </a>
              );
            })}

            <button
              type="button"
              className="mega-trigger"
              aria-expanded={megaOpen}
              aria-controls="mega-menu"
              onClick={() => setMegaOpen((o) => !o)}
            >
              <span>More</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </nav>

          <div className="header-right">
            <div className="header-icon-group">
              <HeaderQuickSearch />
              <span className="header-vsep" aria-hidden="true" />
              <a
                href="/account"
                data-link
                className="header-icon-btn"
                aria-label={state.user ? `Account: ${state.user.full_name}` : "Sign in or Register"}
                title={state.user ? state.user.full_name : "Sign in"}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span className="header-user-tag">{userFirstName}</span>
                {state.unreadNotifications > 0 && (
                  <span className="header-notif-badge">{state.unreadNotifications}</span>
                )}
              </a>
            </div>

            <button
              type="button"
              className="mobile-nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span>{menuOpen ? "Close" : "Menu"}</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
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
              <span className="mega-label">Motorcycles</span>
              <a href="/" data-link className={isHome ? "active" : ""}>Showroom Hero</a>
              <a href="/bikes" data-link className={path === "/bikes" ? "active" : ""}>All Motorcycles</a>
              <a href="/compare" data-link className={path === "/compare" ? "active" : ""}>Compare Motorcycles</a>
              <a href="/vehicle-want" data-link className={path === "/vehicle-want" ? "active" : ""}>Evaluate External Bike</a>
            </div>
            <div className="mega-col">
              <span className="mega-label">Inspect &amp; Own</span>
              <a href="/inspections" data-link className={path === "/inspections" ? "active" : ""}>PPI / PDI Inspections</a>
              <a href="/garage" data-link className={path === "/garage" ? "active" : ""}>My Bike Garage</a>
              <a href="/parts" data-link className={path === "/parts" ? "active" : ""}>Motorcycle Parts Finder</a>
              <a href="/reverse-auction" data-link className={path === "/reverse-auction" ? "active" : ""}>Reverse Auction Quotes</a>
            </div>
            <div className="mega-col">
              <span className="mega-label">Account &amp; Trust</span>
              <a href="/messages" data-link className={path === "/messages" ? "active" : ""}>Messages &amp; Masked Call</a>
              <a href="/account" data-link className={path === "/account" ? "active" : ""}>Account &amp; Verification</a>
              {getRoleLinks().map(([href, label]) => (
                <a href={href} data-link className={path === href ? "active" : ""} key={href}>
                  {label}
                </a>
              ))}
            </div>
            <a href="/compare" data-link className="mega-feature">
              <div>
                <small>Motorcycle Lifecycle · ₹0 Local Mode</small>
                <strong>Discover → Compare → Inspect → Own → Maintain → Resell</strong>
                <p>
                  Compare motorcycles side-by-side across price, engine cc, odometer, 12-section PPI checklists, and verified seller trust badges.
                </p>
              </div>
              <span className="btn btn-primary btn-sm" style={{ alignSelf: "flex-start" }}>Compare Motorcycles →</span>
            </a>
          </div>
        </div>
      )}

      {menuOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
          {primaryNavigation.map(({ href, label }) => {
            const isAct = isNavActive(href, path, isHome);
            return (
              <a
                href={href}
                data-link
                className={isAct ? "active" : ""}
                aria-current={isAct ? "page" : undefined}
                key={href}
              >
                {label}{href === "/compare" && compareIds.length > 0 ? ` (${compareIds.length})` : ""}
              </a>
            );
          })}
          {getRoleLinks().map(([href, label]) => (
            <a
              href={href}
              data-link
              className={`mobile-nav-role${path === href ? " active" : ""}`}
              aria-current={path === href ? "page" : undefined}
              key={href}
            >
              {label}
            </a>
          ))}
          <a
            href="/account"
            data-link
            className={path === "/account" ? "active" : ""}
            aria-current={path === "/account" ? "page" : undefined}
          >
            Account ({userFirstName})
          </a>
        </nav>
      )}

      <main
        id="main-content"
        ref={mainRef}
        className={`${isHome ? "is-home " : ""}container main-shell${hasRoles ? " has-role-bar" : ""}`}
        tabIndex="-1"
      >
        {!sessionReady && (
          <div className="state-box" style={{ margin: "40px auto", maxWidth: 520 }}>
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
                <stop offset="0%" stopColor="rgba(255, 90, 0, 0.14)" />
                <stop offset="60%" stopColor="rgba(255, 90, 0, 0.04)" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            </defs>
            <rect width="1440" height="320" fill="url(#footer-glow)" />
          </svg>
        </div>

        <div className="footer-80k">
          <div className="f-brand">
            <a href="/" data-link aria-label="AutoSphere Moto Home">
              <BrandWordmark />
            </a>
            <p>
              Unified motorcycle marketplace, side-by-side comparison &amp; ownership lifecycle platform.
              Discover → Compare → Inspect → Own → Maintain → Resell.
            </p>
          </div>

          <div className="f-cols">
            <nav className="f-col" aria-label="Motorcycles">
              <span className="f-title">Motorcycles</span>
              <ul>
                <li><a href="/" data-link>Showroom Hero</a></li>
                <li><a href="/bikes" data-link>All Motorcycles</a></li>
                <li><a href="/compare" data-link>Compare Motorcycles</a></li>
                <li><a href="/vehicle-want" data-link>Evaluate External Bike</a></li>
              </ul>
            </nav>

            <nav className="f-col" aria-label="Lifecycle Tools">
              <span className="f-title">Lifecycle &amp; Parts</span>
              <ul>
                <li><a href="/inspections" data-link>PPI / PDI Reports</a></li>
                <li><a href="/garage" data-link>My Bike Garage</a></li>
                <li><a href="/parts" data-link>Motorcycle Parts Finder</a></li>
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
              {platformTitle} · ₹0 Academic Prototype — Simulated payments, masked calls &amp; demo motorcycle inventory only.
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
