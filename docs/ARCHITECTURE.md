# Architecture Overview

## Layered Design

1. **HTTP Routers (`app/routers/`)**: Input parsing via Pydantic v2 (`app/schemas.py`), auth/RBAC dependencies (`app/security.py`), HTTP response mapping. Business rules are kept out of UI and routers.
2. **Domain Services (`app/services/`)**:
   - `marketplace.py`: Vehicle catalog search, distinct trust badge aggregation, completeness cue, listing moderation.
   - `inspections.py`: 12-section checklist initialization, strict `not_tested != passed` enforcement, evidence linking, versioned reports, admin approval.
   - `garage.py`: Multi-vehicle lifecycle, `user_entered` vs `provider_verified` service logs, reminders, expense breakdown, private docs, sanitized resale sharing.
   - `parts.py`: My Garage compatibility filtering, strict `"Confirmed fit"` vs `"Possible match"` labels, reverse auction lifecycle, counteroffers, simulated order creation.
   - `communication.py`: Context-linked threads, file attachment scoping, block/report controls, simulated masked calling.
   - `intelligence.py` & `pdf_report.py`: Indicative valuation, smart reminders, assistive part-image heuristic, ReportLab PDF output.
   - `audit.py`: Audit log, status history, and notification persistence.
3. **Adapters (`app/adapters/`)**:
   - `storage.py`: Magic-byte + extension + size validation; UUID storage outside public web root, served solely via access-checked `/api/files/{file_id}`.
   - `telephony.py`: `TelephonyAdapter` protocol with `SimulatedTelephonyAdapter` (replaceable later with a paid cloud masked-call provider if approved).
   - `payments.py`: `PaymentAdapter` protocol with `SimulatedPaymentAdapter` (replaceable later with a licensed payment gateway if approved).
4. **Frontend (`static/`)**:
   - Zero-build-step HTML5 + modular CSS (`tokens.css`, `base.css`, `components.css`, `pages.css`) + ES6 vanilla JS (`api.js`, `components.js`, `app.js`, `pages/*.js`).
   - All dynamic text passed through `esc()` to protect against XSS.
