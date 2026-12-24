# AutoSphere — Unified Automotive Marketplace & Vehicle Lifecycle Platform (Academic Prototype)

> **₹0-Cost Academic Prototype** built in **Python (FastAPI + SQLite + ReportLab + Pillow)** and a **React frontend**, following [AGENT.md](AGENT.md).

Supports the complete vehicle lifecycle across **Cars** and **Bikes**:

**Discover → Inspect → Buy → Own → Maintain → Repair → Resell**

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

## Implemented Modules

- **Vehicle Marketplace (`/cars`, `/bikes`, `/listings/:id`)**: Multi-criteria search & filter, distinct seller verification badges (`identity_verified`, `vehicle_documents_reviewed`, `business_verified`, `authorized_dealer`, etc.), separate seller reputation, listing completeness indicator, seller submission with admin moderation queue, and access-controlled private document storage.
- **Vehicle I Want (`/vehicle-want`)**: External vehicle evaluation with consent-gated seller contact notes, rule-adjusted indicative valuation range, comparable basis, missing information, and 1-click conversion to a PPI/PDI booking.
- **Pre-Purchase Inspection (`/inspections`)**: Booking, admin assignment to inspectors or garage partners, partner acceptance/rejection, 12-section checklist (`checked` / `not_checked` / `not_applicable` / `not_tested` — untested items never count as passed), photo evidence uploads, versioned `BUY` / `NEGOTIATE` / `AVOID` report submission, admin review/approval, and downloadable PDF reports via ReportLab.
- **My Garage (`/garage`)**: Multi-vehicle profiles (platform or external), health alerts, chronological service history distinguishing `user_entered` vs `provider_verified`, parts replacements, smart maintenance reminders, fuel/repair/insurance expense tracking with SVG chart, access-controlled RC/Insurance/PUC document expiry manager, and sanitized public resale-preparation share links (`/garage/shared/:token`).
- **Smart Parts Finder (`/parts`)**: Auto-filtering from My Garage vehicles, strict `"Confirmed fit"` vs `"Possible match — verify before purchase"` badges, safety-critical warnings, OEM vs Aftermarket vs Used comparisons, multi-seller price comparisons, interactive SVG system-zone explorer (Car & Bike), availability alerts, assistive image cue helper, and simulated orders.
- **Reverse Auction (`/reverse-auction`)**: Buyer part requests with expiry timer, seller matching & quotations, counteroffer history, reopen capability, and explicit-confirmation simulated order creation.
- **Communication & Hybrid Simulated Payments (`/messages`, `/account`)**: Context-linked in-app messaging with validated attachments, block/report controls, clearly labelled **Simulated Masked Calling**, and configurable simulated payment & commission records.
- **Role Workspaces & Admin Dashboard (`/dashboard/*`)**: Backend-enforced RBAC across `customer`, `individual_seller`, `dealer`, `parts_seller`, `inspector`, `garage_partner`, and `admin`, plus audit logging.

## Quick Start (Local Development)

1. Copy environment template (optional; dev defaults work automatically):
   ```bash
   cp .env.example .env
   ```
2. Install Python dependencies (already present in standard setup):
   ```bash
   pip install -r requirements.txt
   ```
3. Build the React frontend:
   ```bash
   npm install
   npm run build
   ```
4. (Optional) Seed clearly labelled demo records (pass a custom password via `--password` or `DEMO_SEED_PASSWORD`; use single quotes if it contains `!` in zsh):
   ```bash
   python3 scripts/seed_demo.py --password 'DemoLocalPass!2026'
   ```
5. Start the FastAPI + React static frontend server:
   ```bash
   python3 -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
   ```
   Or run `./scripts/run_dev.sh`.
6. Open `http://127.0.0.1:8000` in your browser (or `http://127.0.0.1:8000/docs` for OpenAPI).

### AI Motorcycle Support Chat

Set `GROQ_API_KEY` in the server environment (or local `.env`) to enable the motorcycle and parts support assistant. `GROQ_MODEL` is optional and defaults to `llama-3.3-70b-versatile`. The key is used only by FastAPI and must not be added to frontend code. Chat messages and a small set of matching approved bike listings and active part records from the configured database are sent to Groq for responses. The assistant cannot guarantee bike diagnosis, physical stock, or part fitment; verify safety-critical advice with a qualified mechanic and current product compatibility with the seller or manufacturer.

## Running Tests & Model Evaluation

```bash
python3 -m unittest discover -s tests -v
python3 scripts/evaluate_valuation_model.py
```

## Prototype Disclosures & Limitations

- **No real payments or payouts:** All checkouts, orders, and commission settlements are simulated (`is_simulated = 1`). Never enter real card/UPI credentials.
- **No real telephony or SMS:** Masked calling uses `SimulatedTelephonyAdapter` (`+91-0000-SIM-XXXX`) and logs a demo notice in chat.
- **Indicative valuations & image suggestions:** Valuation estimates use synthetic academic reference points + demo listings; image analysis offers assistive cues only and cannot confirm fitment or vehicle condition.
- **Local storage:** Uses local SQLite (`data/autosphere.db`) and local disk (`data/uploads/`) behind authenticated `/api/files/{id}` access checks.
