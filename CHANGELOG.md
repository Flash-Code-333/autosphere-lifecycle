# Changelog

## v0.1.0 — Initial Academic Prototype Implementation
- Applied initial SQLite schema migration (`migrations/001_initial_schema.sql`) covering shared users, roles, vehicles, listings, inspections, My Garage, parts, reverse auctions, simulated orders, conversations, complaints, notifications, and audit logs.
- Implemented FastAPI backend routers, service layer, bcrypt + JWT cookie auth, strict RBAC, magic-byte file validation/access control, ReportLab PDF inspection export, and simulated payment/telephony adapters.
- Built mobile-first responsive HTML5, modular CSS, and vanilla ES6 JS frontend covering all 10 required customer routes plus Seller, Parts Seller, Inspector/Garage Partner, and Admin dashboards.
- Added demo seeder, offline valuation evaluation script, unit/integration test suite, and architecture documentation.
