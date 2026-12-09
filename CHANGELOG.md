# Changelog

## v0.2.0 — 80k Ferr Studio Design Conversion & Expanded Demo Dataset
- Converted frontend design system (`tokens.css`, `base.css`, `components.css`, `pages.css`, `react-theme.css`) and React shell (`static/react/main.jsx`, `static/index.html`) to an architectural obsidian (`#171a19`) & Geist variable font style inspired by `80k-ferrstudio.vercel.app`, featuring a 4-layer progressive frosted navbar, mega-menu, live quick-search pill, conic-glow hero search bar, overhanging studio vehicle cards, horizontal scrollable vehicle rails, numbered `01 / 02 / 03` editorial specification grids, and alpine horizon footer.
- Generated 12 transparent WebP studio vehicle cutouts in `static/demo-assets/` and expanded `scripts/seed_demo.py` (with `--reset-demo` support) to populate 12 demo vehicles (8 cars, 4 bikes), 10 spare parts across all 7 system zones with 20 seller listings, 2 My Garage vehicles with shareable resale summary, 4 PPI bookings / 3 approved reports, 2 Reverse Auction requests with competing quotes & counteroffer, and simulated order/messaging history.

## v0.1.0 — Initial Academic Prototype Implementation
- Applied initial SQLite schema migration (`migrations/001_initial_schema.sql`) covering shared users, roles, vehicles, listings, inspections, My Garage, parts, reverse auctions, simulated orders, conversations, complaints, notifications, and audit logs.
- Implemented FastAPI backend routers, service layer, bcrypt + JWT cookie auth, strict RBAC, magic-byte file validation/access control, ReportLab PDF inspection export, and simulated payment/telephony adapters.
- Built mobile-first responsive HTML5, modular CSS, and vanilla ES6 JS frontend covering all 10 required customer routes plus Seller, Parts Seller, Inspector/Garage Partner, and Admin dashboards.
- Added demo seeder, offline valuation evaluation script, unit/integration test suite, and architecture documentation.
