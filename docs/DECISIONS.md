# Prototype Decisions & Open Production Questions

Per `AGENT.md` Section 14, low-risk academic prototype defaults were applied below. Material production decisions remain open for owner sign-off before deployment or live operation:

| Topic | Academic Prototype Default | Required Before Production |
| --- | --- | --- |
| Product Name & Branding | Configurable `platform_title` (`AutoSphere Lifecycle Prototype`) | Final commercial brand, logo, domain |
| Stack | Python FastAPI (Python 3.9+) + SQLite + React 18 (Vite) / modular CSS & JS | Optional migration to PostgreSQL / managed storage if scaled |
| Masked Calling | `SimulatedTelephonyAdapter` (`+91-0000-SIM-XXXX`) | Paid telecom/CPaaS integration & consent/compliance approval |
| Payments & Payouts | `SimulatedPaymentAdapter` with configurable DB rates | Licensed payment gateway, KYC, escrow/settlement compliance |
| Inspection Pricing & Rules | Configurable DB settings (`₹1,499` car / `₹699` bike; 1.4x comprehensive) | Business pricing, cancellation, and dispute SLA policy |
| Valuation Data Source | Transparent rule-adjusted synthetic comparables + local DB listings | Licensed automotive pricing dataset & trained ML evaluation |
| OEM / Fitment Data | Local relational `part_fitments` seed table + strict fallback to `"Possible match"` | Licensed OEM / TecDoc-style parts catalog integration |
| Hosting / Deployment | Local `127.0.0.1:8000` (`₹0` cost) | Cloud hosting provider, HTTPS certificates, backup policy |
