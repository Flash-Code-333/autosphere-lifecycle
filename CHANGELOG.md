# Changelog

## v0.2.1 — Project-Wide Audit, Security Hardening & Python 3.9+ Compatibility
- Replaced Python 3.10+ `|` union annotations across Pydantic schemas, FastAPI routers, services, and scripts with `Optional[...]` and added `TrimmedModel` whitespace validation so the backend runs cleanly on Python 3.9+ as well as 3.11+.
- Escaped dynamic ReportLab XML text in `app/services/pdf_report.py` to prevent PDF generation crashes on `&`, `<`, or `>` characters in defects or remarks.
- Hardened authorization and integrity checks: inspection reassignment now revokes prior assignees' view/edit access, `submit_inspection_report` blocks approved/cancelled bookings, `marketplace.py` enforces image-only gallery media and rejected-listing transitions, `parts.py` validates fitment year ranges, seller-owned `part_listing_id` references, and garage ownership on alerts, `communication.py` validates `order_id` counterparties on reviews, `auth.py` preserves existing seller bio on partial profile updates, and `admin.py` provisions role profiles on role promotion.
- Fixed frontend JSX double-escaping in `static/react/main.jsx`, added modal backdrop click-to-close, added keyboard support to the interactive parts diagram, added URL filter pre-fill in `marketplace.js`, added `try/catch` error toast handling across interactive handlers, and removed obsolete `static/js/app.js`.
- Updated `README.md`, `docs/DECISIONS.md`, and integration tests.

## v0.2.0 — 80k Ferr Studio Design Conversion & Expanded Demo Dataset
- Converted frontend design system (`tokens.css`, `base.css`, `components.css`, `pages.css`, `react-theme.css`) and React shell (`static/react/main.jsx`, `static/index.html`) to an architectural obsidian (`#171a19`) & Geist variable font style inspired by `80k-ferrstudio.vercel.app`, featuring a 4-layer progressive frosted navbar, mega-menu, live quick-search pill, conic-glow hero search bar, overhanging studio vehicle cards, horizontal scrollable vehicle rails, numbered `01 / 02 / 03` editorial specification grids, and alpine horizon footer.
- Generated 12 transparent WebP studio vehicle cutouts in `static/demo-assets/` and expanded `scripts/seed_demo.py` (with `--reset-demo` support) to populate 12 demo vehicles (8 cars, 4 bikes), 10 spare parts across all 7 system zones with 20 seller listings, 2 My Garage vehicles with shareable resale summary, 4 PPI bookings / 3 approved reports, 2 Reverse Auction requests with competing quotes & counteroffer, and simulated order/messaging history.

## v0.1.0 — Initial Academic Prototype Implementation
- Applied initial SQLite schema migration (`migrations/001_initial_schema.sql`) covering shared users, roles, vehicles, listings, inspections, My Garage, parts, reverse auctions, simulated orders, conversations, complaints, notifications, and audit logs.
- Implemented FastAPI backend routers, service layer, bcrypt + JWT cookie auth, strict RBAC, magic-byte file validation/access control, ReportLab PDF inspection export, and simulated payment/telephony adapters.
- Built mobile-first responsive HTML5, modular CSS, and vanilla ES6 JS frontend covering all 10 required customer routes plus Seller, Parts Seller, Inspector/Garage Partner, and Admin dashboards.
- Added demo seeder, offline valuation evaluation script, unit/integration test suite, and architecture documentation.
