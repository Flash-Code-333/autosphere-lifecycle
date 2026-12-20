# Comprehensive Codebase Bug Audit & Report

## Audit Summary

- **Total bugs identified:** 8
- **Bug count by severity:**
  - **Critical:** 1 (`BUG-001`)
  - **High:** 2 (`BUG-002`, `BUG-003`)
  - **Medium:** 2 (`BUG-004`, `BUG-005`)
  - **Low:** 3 (`BUG-006`, `BUG-007`, `BUG-008`)
- **Areas of the application inspected:**
  - Backend core & adapters: `app/main.py`, `app/config.py`, `app/db.py`, `app/security.py`, `app/schemas.py`, `app/adapters/storage.py`, `app/adapters/payments.py`, `app/adapters/telephony.py`
  - API routers: `app/routers/admin.py`, `app/routers/auth.py`, `app/routers/catalog.py`, `app/routers/communication.py`, `app/routers/files.py`, `app/routers/garage.py`, `app/routers/inspections.py`, `app/routers/marketplace.py`, `app/routers/orders.py`, `app/routers/parts.py`, `app/routers/reverse_auction.py`, `app/routers/vehicle_want.py`
  - Services: `app/services/communication.py`, `app/services/garage.py`, `app/services/inspections.py`, `app/services/intelligence.py`, `app/services/marketplace.py`, `app/services/parts.py`
  - Database migrations: `migrations/` and `migrations_pg/`
  - Frontend: `static/react/main.jsx`, `static/react/components/BikeBrandLoop.jsx`, `static/react/components/BikeDetailsBento.jsx`, `static/react/components/MagicBento.jsx`, `static/js/api.js`, `static/js/pages/marketplace.js`
- **Tests and commands executed:**
  - `.venv/bin/python -m unittest discover -s tests -v` — **18/18 tests passed** (6.407s, isolated temp SQLite).
  - `.venv/bin/python scripts/evaluate_valuation_model.py` — **Passed** (synthetic dataset evaluation: MAE ₹39,408, MAPE 22.38%).
  - Live `curl` probes against `http://127.0.0.1:8000` (connected to Supabase PostgreSQL):
    - `GET /api/health` → `HTTP 200` (`supabase_postgres` connected)
    - `GET /api/catalog/audit` → **`HTTP 500`** (confirmed `BUG-002`)
    - `GET /api/catalog/brands`, `GET /api/catalog/parts`, `GET /api/parts/companies`, `GET /api/bikes/brands`, `GET /api/orders/settings/public`, `GET /api/auth/demo-accounts` → `HTTP 200`
    - `GET /api/listings/999999`, `GET /api/nonexistent` → `HTTP 404`
- **Areas that could not be verified at runtime:**
  - Authenticated write flows against live Supabase PostgreSQL (`POST`, `PUT`, `PATCH`, `DELETE`) were not executed due to the audit-only constraint prohibiting database mutations; PostgreSQL compatibility issues (`BUG-001`, `BUG-005`) were verified by static code inspection of `_PgCursor`, `_PgRow`, and `migrations_pg/`.
  - Browser console output during interactive multi-page navigation was not executed in a live headless browser in this audit pass.
- **Overall assessment of the application's stability:**
  - The SQLite-backed prototype is well-structured and passes all 18 unit tests cleanly, with strong input validation (`Pydantic`), file upload magic-byte checks, and RBAC guards.
  - However, **PostgreSQL/Supabase compatibility has critical gaps** (`_PgCursor.rowcount` missing, `_PgRow` integer indexing `row[0]`, and `migrations_pg/` schema drift) because the unit test suite runs exclusively on SQLite and does not exercise `_PgConnection` / `_PgCursor` / `_PgRow`. There is also one high-severity business logic flaw in the reverse-auction counteroffer acceptance flow.

---

## Detailed Findings

### BUG-001: Missing `rowcount` on `_PgCursor` breaks PPI checklist updates on PostgreSQL
- **Bug ID:** BUG-001
- **Title:** Missing `rowcount` attribute on `_PgCursor` crashes `PUT /api/inspections/bookings/{booking_id}/checklist` on PostgreSQL
- **Severity:** Critical
- **Category:** Backend / Database
- **Affected file(s):**
  - `app/db.py` (lines 119–158)
  - `app/services/inspections.py` (lines 433–451)
- **Description:**
  `update_checklist()` in `app/services/inspections.py` executes an `UPDATE checklist_items ...` statement and checks `if res.rowcount == 0:` to validate that `item_key` exists for the booking. When connected to Supabase PostgreSQL, `conn.execute()` returns a `_PgCursor` instance (`app/db.py:119`), which wraps `psycopg2`'s cursor but does not expose a `rowcount` attribute. Accessing `res.rowcount` raises `AttributeError: '_PgCursor' object has no attribute 'rowcount'`.
- **Steps to reproduce:**
  1. Run the application with `DATABASE_URL` pointing to Supabase PostgreSQL.
  2. Assign an inspection booking to an inspector and send `PUT /api/inspections/bookings/{booking_id}/checklist` with a valid `ChecklistBatchUpdateRequest` payload.
- **Expected behavior:**
  The checklist item is updated and `rowcount` is `1` (or `0` triggers HTTP 400 for an unknown `item_key`).
- **Actual behavior:**
  `res.rowcount` raises `AttributeError`, resulting in an unhandled HTTP 500 error.
- **Suggested fix:**
  Capture `rowcount = cur.rowcount` in `_PgConnection.execute()` and expose `self.rowcount` on `_PgCursor`.

---

### BUG-002: Integer row indexing (`fetchone()[0]`) crashes `/api/catalog/audit` on PostgreSQL
- **Bug ID:** BUG-002
- **Title:** `catalog_image_audit` uses integer indexing `[0]` on `_PgRow` dict objects, causing HTTP 500
- **Severity:** High
- **Category:** API / Database
- **Affected file(s):**
  - `app/routers/catalog.py` (lines 243–250)
  - `app/db.py` (lines 66–70)
- **Description:**
  `_PgRow` in `app/db.py` subclasses `dict` (`RealDictCursor` rows), so columns are keyed by column name (e.g., `"count"`), not integer position. `catalog_image_audit()` in `app/routers/catalog.py` executes seven `SELECT COUNT(*) FROM ...` queries and accesses `.fetchone()[0]` on each result, raising `KeyError: 0`.
- **Steps to reproduce:**
  1. Start the server connected to Supabase PostgreSQL.
  2. Run `curl -i http://127.0.0.1:8000/api/catalog/audit`.
- **Expected behavior:**
  HTTP 200 with JSON counts for `brands_count`, `motorcycle_models_count`, `suppliers_count`, `part_categories_count`, `spare_parts_count`, and missing image lists.
- **Actual behavior:**
  Verified live: returns `HTTP 500` with `{"detail":"An unexpected internal error occurred. Please try again."}`.
- **Suggested fix:**
  Alias the count column (`SELECT COUNT(*) AS cnt`) and read `["cnt"]` in `app/routers/catalog.py`, or support integer index access on `_PgRow`.

---

### BUG-003: Buyer can accept a quotation at their own unaccepted `pending` counteroffer price
- **Bug ID:** BUG-003
- **Title:** Reverse-auction `accept_quotation` applies unaccepted `pending` counteroffers without seller approval
- **Severity:** High
- **Category:** Backend / Security (Business Logic Bypass)
- **Affected file(s):**
  - `app/services/parts.py` (lines 646–647, 853–856)
- **Description:**
  In `accept_quotation()` (`app/services/parts.py:854`), if the latest `counter_offers` row has `status IN ("pending", "accepted")`, its `proposed_price` is used as `unit_price` and the counteroffer is marked `accepted`. Because a buyer can submit a counteroffer (`POST /api/reverse-auction/quotations/{id}/counter`) with any positive `proposed_price` (creating a `pending` counteroffer with `sender_role = 'buyer'`) and immediately call `POST /api/reverse-auction/quotations/{id}/accept`, the buyer can force an order at an arbitrary price (e.g., ₹1) without the seller ever accepting the counteroffer.
- **Steps to reproduce:**
  1. Seller submits a quotation on a buyer's part request for `unit_price = 5000`.
  2. Buyer calls `POST /api/reverse-auction/quotations/{id}/counter` with `{"proposed_price": 1}`.
  3. Before the seller responds, buyer calls `POST /api/reverse-auction/quotations/{id}/accept` with `{"confirm_simulated_order": true}`.
- **Expected behavior:**
  A `pending` counteroffer must not take effect until the recipient accepts it via `POST /api/reverse-auction/quotations/{id}/counter/respond`, or `accept_quotation` should reject/ignore unaccepted counteroffers.
- **Actual behavior:**
  `accept_quotation` accepts the buyer's own `pending` counteroffer and creates the order at `proposed_price` (₹1).
- **Suggested fix:**
  Only apply `latest_co["proposed_price"]` when `latest_co["status"] == "accepted"` (note that `respond_to_counter_offer` already updates `seller_quotations.unit_price` upon acceptance), and reject `accept_quotation` if an unresponded `pending` counteroffer exists.

---

### BUG-004: Case-sensitive email check in `register` vs case-insensitive `login`
- **Bug ID:** BUG-004
- **Title:** `register` checks email uniqueness case-sensitively while `login` queries case-insensitively
- **Severity:** Medium
- **Category:** Backend / Security
- **Affected file(s):**
  - `app/routers/auth.py` (lines 55, 125)
  - `migrations_pg/001_initial_schema.sql` (line 11)
- **Description:**
  `register()` checks `SELECT id FROM users WHERE email = ?` (case-sensitive), whereas `login()` checks `WHERE LOWER(email) = LOWER(?)`. While `RegisterRequest.check_email` normalizes incoming registration emails to lowercase, any pre-existing or seeded account with uppercase characters in `users.email` will not be matched by `register()`'s `WHERE email = ?` check, allowing a second account to be created with the same lowercase email and causing ambiguous `login()` behavior.
- **Steps to reproduce:**
  1. Seed or insert a user with email `Demo@Example.com`.
  2. Register a new user with `demo@example.com`.
  3. `SELECT id FROM users WHERE email = 'demo@example.com'` returns no rows, allowing duplicate registration.
- **Expected behavior:**
  Email uniqueness is enforced case-insensitively in both application queries and database constraints.
- **Actual behavior:**
  `register()` performs a case-sensitive lookup while `login()` performs a case-insensitive lookup.
- **Suggested fix:**
  Use `WHERE LOWER(email) = LOWER(?)` in `register()` and add a unique index on `LOWER(email)` in the database schema.

---

### BUG-005: `migrations_pg/` schema drift from `migrations/` and `_NO_ID_TABLES` omission
- **Bug ID:** BUG-005
- **Title:** `migrations_pg/` is missing `005_normalized_catalog.sql` tables and `_NO_ID_TABLES` omits `parts_company_profiles`
- **Severity:** Medium
- **Category:** Database / Configuration
- **Affected file(s):**
  - `migrations_pg/003_catalog_v2.sql`
  - `migrations/005_normalized_catalog.sql`
  - `app/routers/catalog.py` (lines 25–254)
  - `app/db.py` (lines 25–32)
- **Description:**
  `app/routers/catalog.py` queries `brands`, `motorcycle_models`, `suppliers`, `part_categories`, `spare_parts`, `motorcycle_part_compatibility`, and `motorcycle_images` (defined in SQLite migration `migrations/005_normalized_catalog.sql`). However, `migrations_pg/` stops at `003_catalog_v2.sql` (which creates differently named tables: `bike_brands`, `bike_models`, `parts_companies`, `parts_products`). Initializing a fresh PostgreSQL database from `migrations_pg/` leaves all `/api/catalog/*` tables missing. Additionally, `parts_company_profiles` (`migrations_pg/002_parts_company_profiles.sql`) uses `user_id` as its primary key and has no `id` column, yet is absent from `_NO_ID_TABLES` in `app/db.py` (so any `INSERT INTO parts_company_profiles` through `_PgConnection` would append `RETURNING id` and fail).
- **Steps to reproduce:**
  1. Run `run_migrations()` against an empty PostgreSQL database.
  2. Call `GET /api/catalog/brands`.
- **Expected behavior:**
  `migrations_pg/` creates all tables required by `app/routers/catalog.py`, and `_NO_ID_TABLES` lists all tables without an `id` column.
- **Actual behavior:**
  `GET /api/catalog/brands` fails on a freshly migrated PostgreSQL database because `brands` is not created by `migrations_pg/`.
- **Suggested fix:**
  Add a PostgreSQL migration for the normalized catalog tables in `migrations_pg/`, and add `"parts_company_profiles"` to `_NO_ID_TABLES` in `app/db.py`.

---

### BUG-006: `BikeDetailsBento` passes `columns` instead of `cols` to `MagicBento`
- **Bug ID:** BUG-006
- **Title:** `BikeDetailsBento` passes unrecognized prop `columns={4}` instead of `cols={4}`
- **Severity:** Low
- **Category:** Frontend
- **Affected file(s):**
  - `static/react/components/BikeDetailsBento.jsx` (line 235)
  - `static/react/components/MagicBento.jsx` (lines 955, 1002)
- **Description:**
  `BikeDetailsBento` renders `<MagicBento items={items} columns={4} ... />`. `MagicBento` accepts `cols` (defaulting to `4`), not `columns`. While the grid currently renders 4 columns via the default value, the prop itself is silently ignored.
- **Steps to reproduce:**
  Inspect `BikeDetailsBento.jsx:235` and `MagicBento.jsx:955`.
- **Expected behavior:**
  Use the component's documented `cols` prop (`cols={4}`).
- **Actual behavior:**
  `columns={4}` is ignored and falls back to `cols = 4`.
- **Suggested fix:**
  Rename `columns={4}` to `cols={4}` in `static/react/components/BikeDetailsBento.jsx`.

---

### BUG-007: Unhandled exception handler suppresses server-side error logging
- **Bug ID:** BUG-007
- **Title:** Global `unhandled_exception_handler` swallows exceptions without logging
- **Severity:** Low
- **Category:** Backend / Configuration
- **Affected file(s):**
  - `app/main.py` (lines 66–72)
- **Description:**
  `unhandled_exception_handler` catches all unhandled `Exception`s and returns a sanitized HTTP 500 JSON response without logging the exception or traceback. When an endpoint fails (such as `BUG-002` on `/api/catalog/audit`), no diagnostic traceback is recorded in server logs.
- **Steps to reproduce:**
  Trigger any unhandled 500 error (e.g., `GET /api/catalog/audit` on PostgreSQL) and inspect uvicorn stdout/stderr.
- **Expected behavior:**
  The client receives a sanitized 500 response while the server logs the full exception traceback for debugging.
- **Actual behavior:**
  No exception details are logged.
- **Suggested fix:**
  Call `logging.getLogger(__name__).exception("Unhandled error on %s", request.url.path)` inside `unhandled_exception_handler`.

---

### BUG-008: Unused variables in `renderListingDetail`
- **Bug ID:** BUG-008
- **Title:** Unused `extraThumbs` and `sellerInitials` computations in `marketplace.js`
- **Severity:** Low
- **Category:** Frontend
- **Affected file(s):**
  - `static/js/pages/marketplace.js` (lines 218–226)
- **Description:**
  `renderListingDetail` builds HTML for `extraThumbs` (additional gallery images beyond the primary photo) and `sellerInitials`, but neither variable is inserted into the rendered DOM.
- **Steps to reproduce:**
  Inspect `static/js/pages/marketplace.js:218-226`.
- **Expected behavior:**
  Either render `extraThumbs` if additional gallery images should be displayed outside the bento card, or remove the dead code.
- **Actual behavior:**
  Both variables are computed and discarded.
- **Suggested fix:**
  Remove the unused variables if `BikeDetailsBento` already handles thumbnails, or render `extraThumbs` in the showroom stage.
