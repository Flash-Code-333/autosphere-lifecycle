# AutoSphere Frontend Theme & Scrolling Performance Changes

## Scope & Constraints Followed
- **Frontend-only changes:** Updated only CSS tokens/stylesheets, the React shell (`static/react/main.jsx`), `static/index.html`, and the compiled Vite bundle (`static/build/`).
- **Zero changes** were made to backend routes, business logic, database schemas, or application features.

---

## Latest Update — Unified Deep Black Theme with Red & Blue Accents (All Pages)

### 1. Unified Palette Across All Routes (`static/css/tokens.css`, `static/react/main.jsx`)
- Replaced the route-split light/dark theme switcher in `static/react/main.jsx` with a single unified **`data-theme="obsidian"` / `body.theme-obsidian`** theme across **all** customer, seller, parts, inspection, garage, messaging, account, and admin dashboard pages.
- **Deep Black & Obsidian Surfaces:**
  - Base background (`--bg`): `#08090c` (with subtle top ambient blue/red radial depth in `static/css/base.css`)
  - Deep background (`--bg-deep`, `--bg-footer`): `#050608`
  - Card surfaces (`--surface`, `--surface-top`, `--surface-bottom`): `#111318` / `#13161d` -> `#0e1015`
  - Alt / hover / input surfaces: `#171a22` / `#1e232e` / `#0b0d11`
  - Hairline borders (`--border`, `--border-strong`): `#232834` / `#343c4e`
  - Typography: `#f5f7fa` headings, `#e2e6ed` primary text, `#8b94a5` secondary text
- **Red & Blue Accents:**
  - **Electric Blue (`#0d6efd`, hover `#297eff`, text `#6ea8fe`):** Primary buttons (`.btn-primary`, `.btn-accent`), verified seller badges, `"Confirmed fit"` parts badges, active search chips, active tab underline, KPI card top border (`2px solid #0d6efd`), card hover border glow, and interactive parts SVG highlights.
  - **Motorsport Red (`#ec0000`, bright `#ff3b47`, text `#ff5c66`):** Brand dot (`.brand i`), `.status-dot`, `.btn-danger`, document expiry / safety / critical badges and alerts, and dual-tone blue-to-red active nav underline (`linear-gradient(90deg, var(--accent), var(--accent-red-bright))`).
  - **Success (`#259d63` / `#45db91`):** Maintained for passed/approved states.

### 2. Visual Polish (`static/css/base.css`, `static/css/components.css`, `static/css/pages.css`, `static/react/main.jsx`, `static/index.html`)
- Updated `.hs-bar::before` animated conic hero search rim to sweep electric blue (`#0d6efd` / `#6ea8fe`) and motorsport red (`#ec0000`) around the `#0b0d11` search pill.
- Added subtle blue & red radial showroom lighting to `.une-card` (Featured Spotlight), `.top-surface` (Listing Showroom Stage), `.mega-feature` (Mega Menu card), and the alpine footer SVG horizon glow (`#footer-glow`).
- Updated `<meta name="theme-color">` in `static/index.html` to `#08090c`.

### 3. Scrolling Performance & GPU Acceleration (Preserved)
- Kept `scroll-behavior: smooth;` and `scroll-padding-top: 96px;` on `html` in `static/css/base.css` (with `prefers-reduced-motion` respected).
- Kept `transform: translateZ(0);` and `will-change: transform;` (plus `-webkit-overflow-scrolling: touch;` where scrollable) on `.rail-track`, `.other-card` (`translate3d(0, -2px, 0)` on hover), `.une-card`, `.card`, `.kpi-card`, `.spec-card`, `.diagram-box`, `.table-wrap`, `.chat-messages`, `.nr-results`, `.mobile-nav`, and `.modal-panel` without applying transforms to `html`/`body` so `position: fixed` elements remain intact.
- Preserved `{ passive: true }` on scroll listeners in `static/react/main.jsx` and `static/js/pages/home.js`.

---

## Modified Files
1. `static/css/tokens.css`
2. `static/css/base.css`
3. `static/css/components.css` — also fixed `.form-grid .full` (so `<h2 class="h2 full">` and `<p class="... full">` span all columns instead of breaking the 2-column grid layout), added `.grid > form.card { align-self: start; }`, and normalized `min-height: 44px` across `.field input` and `.field select` for aligned form rows
4. `static/css/pages.css`
5. `static/css/react-theme.css`
6. `static/index.html`
7. `static/react/main.jsx`
8. `static/js/components.js`
9. `static/js/pages/parts.js`
10. `static/js/pages/auction.js`
11. `static/js/pages/marketplace.js`
12. `static/js/pages/account.js` — updated `Register Account` CTA button class from `btn-secondary` to `btn-primary` (`#0d6efd`)
13. `static/build/app.css` & `static/build/app.js` (rebuilt via `npm run build`)
14. `changes/changes.md` (this log)
