# Second-Pass QA Audit – Independent Bug Verification

## 1. Executive Summary

- **Total previously reported issues:** 8 (`BUG-001` through `BUG-008`)
- **Confirmed issues:** 6 (`BUG-001`, `BUG-002`, `BUG-003`, `BUG-005`, `BUG-007`, `BUG-008`)
- **Partially confirmed issues:** 1 (`BUG-004` — mitigated for API-registered users by Pydantic email lowercasing, still affects pre-existing/seeded mixed-case emails)
- **False positives:** 1 (`BUG-006` — `MagicBento` legitimately accepts `columns` as its prop and initializes `cols` state from it)
- **Newly discovered issues:** 1 (`BUG-009` — `_PgConnection.close()` returns pooled PostgreSQL connections without `rollback()`, risking `IDLE IN TRANSACTION` and `InFailedSqlTransaction` pool poisoning)
- **Overall stability assessment:**
  - In **SQLite** development/test mode, the application is stable: all 18 unit tests pass (`6.407s`), API input validation returns proper `422`/`404`/`401` status codes, RBAC and file-access controls are solid, and frontend JS API paths align with backend routes.
  - In **Supabase PostgreSQL** mode, the application is **not yet production-ready**: `BUG-001` (checklist updates), `BUG-002` (`/api/catalog/audit`), `BUG-005` (`migrations_pg/` drift), and `BUG-009` (connection pool transaction state on `GET` routes) require fixes before full PostgreSQL testing. Additionally, `BUG-003` (reverse-auction counteroffer bypass) is a confirmed high-severity business-logic vulnerability.

---

## 2. Previous Bug Verification

| Bug ID | Original Severity | Verification Status | Evidence |
|---|---|---|---|
| BUG-001 | Critical | **Confirmed** | `app/db.py:119-136` (`_PgCursor`) defines `fetchone`/`fetchall` and `lastrowid`, with no `rowcount` attribute or `__getattr__`. `app/services/inspections.py:450` checks `if res.rowcount == 0:`, which raises `AttributeError` on PostgreSQL. |
| BUG-002 | High | **Confirmed** | `app/db.py:66-70` (`_PgRow`) subclasses `dict`. `app/routers/catalog.py:243-250` calls `.fetchone()[0]` seven times. Verified live: `GET /api/catalog/audit` returned `HTTP 500`. |
| BUG-003 | High | **Confirmed** | `app/services/parts.py:854` applies `latest_co["proposed_price"]` when `status in ("pending", "accepted")`. Reproduced in isolated temp SQLite DB via `ASGITestClient`: buyer countered ₹5,000 with ₹1 and immediately accepted (`HTTP 200`, `total_amount: 101.0`). |
| BUG-004 | Medium | **Partially Confirmed** | `app/routers/auth.py:55` uses `WHERE email = ?` while `:125` uses `WHERE LOWER(email) = LOWER(?)`. However, `RegisterRequest.check_email` (`app/schemas.py:24-30`) lowercases incoming emails, so duplicates only occur if mixed-case emails were inserted/seeded outside `/api/auth/register`. |
| BUG-005 | Medium | **Confirmed** | `migrations_pg/` ends at `003_catalog_v2.sql` (`bike_brands`, `bike_models`, `parts_companies`, `parts_products`), whereas `app/routers/catalog.py` queries `brands`, `motorcycle_models`, `suppliers`, `part_categories`, `spare_parts`, `motorcycle_part_compatibility`, `motorcycle_images` (only in SQLite `migrations/005_normalized_catalog.sql`). Also `parts_company_profiles` (no `id` column) is missing from `_NO_ID_TABLES` (`app/db.py:25-32`). |
| BUG-006 | Low | **False Positive** | `static/react/components/MagicBento.jsx:467-495` declares `columns = 4` as its prop and initializes `const [cols, setCols] = useState(Math.max(1, Math.round(columns)))`. `BikeDetailsBento.jsx:235` passing `columns={4}` is valid. |
| BUG-007 | Low | **Confirmed** | `app/main.py:66-72` (`unhandled_exception_handler`) returns `JSONResponse(500, ...)` without logging `exc` or a traceback. |
| BUG-008 | Low | **Confirmed** | `static/js/pages/marketplace.js:218-226` computes `extraThumbs` and `sellerInitials`; `grep` across `static/` confirms neither variable is referenced anywhere else. |

---

## 3. Detailed Findings (Verified Existing Bugs)

### BUG-001: Missing `rowcount` support in `_PgCursor`
- **Bug ID:** BUG-001
- **Title:** Missing `rowcount` attribute on `_PgCursor` crashes PPI checklist updates on PostgreSQL
- **Severity:** Critical
- **Category:** Backend / Database
- **Affected files and line numbers:** `app/db.py:119-158`, `app/services/inspections.py:433-451`
- **Root cause:** `_PgCursor` wraps `psycopg2`'s `RealDictCursor` but omits the `rowcount` property expected by `sqlite3.Cursor` callers.
- **Technical explanation:** `update_checklist()` executes `UPDATE checklist_items ... WHERE booking_id = ? AND item_key = ?` and checks `if res.rowcount == 0:` to detect unknown `item_key` values. On PostgreSQL, `res` is `_PgCursor`, so accessing `res.rowcount` raises `AttributeError`.
- **Reproduction steps:**
  1. Connect the app to PostgreSQL (`DATABASE_URL` set).
  2. Call `PUT /api/inspections/bookings/{booking_id}/checklist` as the assigned inspector with any valid checklist item.
- **Expected behavior:** `rowcount` returns `1` for matched rows (or `0` to trigger HTTP 400).
- **Actual behavior:** Raises `AttributeError: '_PgCursor' object has no attribute 'rowcount'` → HTTP 500.
- **Evidence:** Direct inspection of `app/db.py:119-158` and `app/services/inspections.py:450`; `grep -rn "rowcount" app/` confirms this is the only `rowcount` usage.
- **Recommended fix:** Store `self.rowcount = cur.rowcount` in `_PgCursor.__init__` when creating the cursor in `_PgConnection.execute()`.

### BUG-002: Integer indexing on `_PgRow` in `/api/catalog/audit`
- **Bug ID:** BUG-002
- **Title:** `catalog_image_audit` indexes `_PgRow` dict objects with `[0]`, causing HTTP 500 on PostgreSQL
- **Severity:** High
- **Category:** API / Database
- **Affected files and line numbers:** `app/routers/catalog.py:243-250`, `app/db.py:66-70`
- **Root cause:** `_PgRow` subclasses `dict` (`RealDictCursor`) and does not support integer positional indexing (`row[0]`), unlike `sqlite3.Row`.
- **Technical explanation:** `catalog_image_audit()` executes 7 `SELECT COUNT(*)` queries without column aliases and reads `.fetchone()[0]`. In PostgreSQL, the dict key is `"count"`, so `[0]` raises `KeyError: 0`.
- **Reproduction steps:** Run `curl -i http://127.0.0.1:8000/api/catalog/audit` against Supabase PostgreSQL.
- **Expected behavior:** HTTP 200 with catalog audit counts.
- **Actual behavior:** HTTP 500 (`{"detail":"An unexpected internal error occurred. Please try again."}`).
- **Evidence:** Live `curl` test against `http://127.0.0.1:8000/api/catalog/audit` returned `HTTP 500`.
- **Recommended fix:** Alias count columns (`SELECT COUNT(*) AS cnt`) and read `["cnt"]`.

### BUG-003: Reverse-auction counteroffer acceptance vulnerability
- **Bug ID:** BUG-003
- **Title:** Buyer can accept a quotation at their own unaccepted `pending` counteroffer price
- **Severity:** High
- **Category:** Backend / Security (Business Logic)
- **Affected files and line numbers:** `app/services/parts.py:646-647`, `app/services/parts.py:853-856`
- **Root cause:** `accept_quotation()` checks `if latest_co and latest_co["status"] in ("pending", "accepted"):` without verifying that the counteroffer was accepted by the counterparty.
- **Technical explanation:** A buyer can submit a counteroffer (`status = 'pending'`, `sender_role = 'buyer'`) for ₹1 on any seller quotation, then immediately call `POST /api/reverse-auction/quotations/{id}/accept`. `accept_quotation()` uses `latest_co["proposed_price"]` (₹1), marks the counteroffer `accepted`, and creates the order at the buyer's unapproved price.
- **Reproduction steps:**
  1. Seller submits a quotation for `unit_price: 5000`, `delivery_fee: 100`.
  2. Buyer posts `POST /api/reverse-auction/quotations/{id}/counter` with `{"proposed_price": 1}`.
  3. Buyer immediately posts `POST /api/reverse-auction/quotations/{id}/accept` with `{"confirm_simulated_order": true}`.
- **Expected behavior:** Pending counteroffers must not alter the accepted price until the counterparty accepts via `/counter/respond`.
- **Actual behavior:** Reproduced in isolated temp SQLite DB: returned `HTTP 200` with `order.total_amount = 101.0`.
- **Evidence:** Runtime reproduction script using `ASGITestClient` against temp SQLite DB.
- **Recommended fix:** Only apply `latest_co["proposed_price"]` when `latest_co["status"] == "accepted"`, and reject `accept_quotation` if a `pending` counteroffer exists.

### BUG-004: Case-sensitive email check in `register` (Partially Confirmed)
- **Bug ID:** BUG-004
- **Title:** `register` uses case-sensitive `WHERE email = ?` while `login` uses `LOWER(email)`
- **Severity:** Medium (downgraded to Low/Medium due to Pydantic normalization)
- **Category:** Backend / Auth
- **Affected files and line numbers:** `app/routers/auth.py:55`, `app/routers/auth.py:125`, `app/schemas.py:24-30`
- **Root cause:** `users.email` has a case-sensitive `UNIQUE` constraint and `register()` queries `WHERE email = ?`, while `login()` queries `WHERE LOWER(email) = LOWER(?)`.
- **Technical explanation:** `RegisterRequest.check_email` lowercases emails on API registration, preventing two `/api/auth/register` calls from colliding. However, if a mixed-case email exists from direct DB seeding/migration, `/api/auth/register` with the lowercase equivalent will not detect it and will create a duplicate account.
- **Reproduction steps:** Insert `Demo@Example.com` directly in `users`, then register `demo@example.com` via `/api/auth/register`.
- **Expected behavior:** Duplicate email is rejected with HTTP 409 regardless of case.
- **Actual behavior:** Duplicate account is created, making `login()` ambiguous.
- **Evidence:** Source inspection of `app/routers/auth.py:55,125` and `app/schemas.py:24-30`.
- **Recommended fix:** Change `register()` to `WHERE LOWER(email) = LOWER(?)` and add a unique index on `LOWER(email)`.

### BUG-005: PostgreSQL migration schema drift and `_NO_ID_TABLES` omission
- **Bug ID:** BUG-005
- **Title:** `migrations_pg/` lacks normalized catalog tables and `_NO_ID_TABLES` omits `parts_company_profiles`
- **Severity:** Medium
- **Category:** Database / Configuration
- **Affected files and line numbers:** `migrations_pg/003_catalog_v2.sql`, `migrations/005_normalized_catalog.sql`, `app/routers/catalog.py:25-254`, `app/db.py:25-32`
- **Root cause:** `migrations/005_normalized_catalog.sql` was not ported to `migrations_pg/`, and `parts_company_profiles` (keyed by `user_id`) was not added to `_NO_ID_TABLES`.
- **Technical explanation:** Fresh PostgreSQL initialization via `run_migrations()` creates `bike_brands`/`bike_models`/`parts_companies`/`parts_products` instead of `brands`/`motorcycle_models`/`suppliers`/`part_categories`/`spare_parts` queried by `app/routers/catalog.py`. Any `INSERT INTO parts_company_profiles` via `_PgConnection` would also have `RETURNING id` appended and fail.
- **Reproduction steps:** Run `run_migrations()` on an empty PostgreSQL database and query `GET /api/catalog/brands`.
- **Expected behavior:** `migrations_pg/` creates all tables queried by `app/routers/catalog.py`.
- **Actual behavior:** Catalog tables are missing unless created out-of-band.
- **Evidence:** Inspection of `migrations_pg/` vs `migrations/` and `app/db.py:25-32`.
- **Recommended fix:** Add `migrations_pg/004_normalized_catalog.sql` and add `"parts_company_profiles"` to `_NO_ID_TABLES`.

### BUG-007: Silent exception swallowing in global error handler
- **Bug ID:** BUG-007
- **Title:** `unhandled_exception_handler` does not log exceptions
- **Severity:** Low
- **Category:** Backend / Configuration
- **Affected files and line numbers:** `app/main.py:66-72`
- **Root cause:** `unhandled_exception_handler` returns a generic 500 JSON response without calling a logger.
- **Technical explanation:** Runtime 500s (such as `BUG-002`) leave no server-side traceback in logs.
- **Reproduction steps:** Hit `GET /api/catalog/audit` on PostgreSQL and check server logs.
- **Expected behavior:** Exception traceback is logged server-side while client receives sanitized 500 JSON.
- **Actual behavior:** Client gets 500 JSON; server logs show only the HTTP 500 access line.
- **Evidence:** Inspection of `app/main.py:66-72`.
- **Recommended fix:** Add `logging.getLogger(__name__).exception(...)` inside `unhandled_exception_handler`.

### BUG-008: Dead variables in `renderListingDetail`
- **Bug ID:** BUG-008
- **Title:** Unused `extraThumbs` and `sellerInitials` in `marketplace.js`
- **Severity:** Low
- **Category:** Frontend
- **Affected files and line numbers:** `static/js/pages/marketplace.js:218-226`
- **Root cause:** Leftover variables from an earlier layout iteration.
- **Technical explanation:** `extraThumbs` and `sellerInitials` are computed on every bike detail render and never used.
- **Reproduction steps:** Inspect `static/js/pages/marketplace.js:218-226`.
- **Expected behavior:** No dead code in render functions.
- **Actual behavior:** Computed and discarded.
- **Evidence:** `grep -rn "extraThumbs\|sellerInitials" static/` returns only lines 219 and 223 of `marketplace.js`.
- **Recommended fix:** Remove both unused variables.

---

## 4. Newly Discovered Bugs

### BUG-009: `_PgConnection.close()` returns pooled connections without `rollback()`
- **Bug ID:** BUG-009
- **Title:** `_PgConnection.close()` returns connections to `ThreadedConnectionPool` without resetting transaction state
- **Severity:** High
- **Category:** Backend / Database (PostgreSQL Connection Pooling)
- **Affected files and line numbers:** `app/db.py:139-168`, `app/db.py:187-193`
- **Root cause:** `psycopg2` opens connections with `autocommit = False`. All `GET` endpoints call `get_connection()` directly (outside `db_transaction()`) and call `conn.close()` in a `finally` block. `_PgConnection.close()` calls `self._pool.putconn(self._conn)` without `self._conn.rollback()`.
- **Technical explanation:**
  1. On the first `SELECT` in any `GET` route, `psycopg2` implicitly starts a `BEGIN` transaction. When `conn.close()` returns the connection to `_PG_POOLS` without `rollback()`, the connection remains `IDLE IN TRANSACTION` (holding an open snapshot and table locks) until the next request happens to call `commit()` or `rollback()`.
  2. Worse, if any SQL query inside a `GET` route raises a `psycopg2.Error`, the connection enters an aborted transaction state (`INERROR`). Returning it via `putconn()` without `rollback()` poisons that pooled connection, causing subsequent requests that receive it from `_PG_POOLS` to fail with `psycopg2.errors.InFailedSqlTransaction: current transaction is aborted, commands ignored until end of transaction block`.
- **Reproduction steps:**
  1. Run the app with `DATABASE_URL` pointing to PostgreSQL.
  2. Trigger a SQL error in any `GET` route using `get_connection()` (e.g., a query against a missing column/table).
  3. Issue subsequent `GET` requests that reuse the same pooled connection.
- **Expected behavior:** Connections returned to `ThreadedConnectionPool` via `close()` should always be rolled back (clean `IDLE` state, never `IDLE IN TRANSACTION` or `INERROR`).
- **Actual behavior:** `self._pool.putconn(self._conn)` returns the connection in its dirty/aborted transaction state.
- **Evidence:** Direct inspection of `_PgConnection.close()` in `app/db.py:165-168`.
- **Recommended fix:** Call `self._conn.rollback()` inside `_PgConnection.close()` (wrapped in `try/except`) before `self._pool.putconn(self._conn)` whenever `not self._conn.closed`.

---

## 5. Test Execution Summary

- **Commands executed:**
  - `.venv/bin/python -m unittest discover -s tests -v` — **18/18 passed** (6.407s, isolated SQLite).
  - `.venv/bin/python scripts/evaluate_valuation_model.py` — **Passed** (MAE ₹39,408, MAPE 22.38% on synthetic dataset).
  - Isolated `ASGITestClient` Python script reproducing `BUG-003` on temporary SQLite DB — **Reproduced (`HTTP 200`, `total_amount: 101.0`)**.
  - Cross-check script validating all 91 `/api/...` references across `static/js/**/*.js` — **All 91 frontend API paths matched backend routes**.
- **API endpoints tested via `curl` against `http://127.0.0.1:8000` (Supabase PostgreSQL):**
  - `GET /api/health` → `200`
  - `GET /api/catalog/brands`, `/api/catalog/parts`, `/api/parts/companies`, `/api/bikes/brands`, `/api/orders/settings/public`, `/api/auth/demo-accounts` → `200`
  - `GET /api/listings?page=0`, `/api/listings?page_size=500`, `/api/listings/abc`, `/api/parts?year=notanint` → `422`
  - `GET /api/catalog/motorcycles/999999`, `/api/parts/products/999999`, `/api/garage/shared/nonexistent-token`, `/api/listings/999999`, `/api/nonexistent` → `404`
  - `GET /api/garage/vehicles`, `/api/admin/overview` (unauthenticated) → `401`
  - `GET /api/catalog/audit` → **`500`** (`BUG-002`)
- **Unverified areas and testing limitations:**
  - Live PostgreSQL write endpoints (`POST`/`PUT`/`PATCH`/`DELETE`) were not executed due to the audit-only constraint prohibiting mutations on the live Supabase database.
  - Headless browser console testing across all interactive SPA pages was not performed in this pass.

---

## 6. Prioritized Recommendations

- **P0 – Critical (Immediate Attention):**
  - **BUG-001:** Add `rowcount` support to `_PgCursor` in `app/db.py` so PPI checklist updates work on PostgreSQL.
- **P1 – High Priority:**
  - **BUG-009:** Call `self._conn.rollback()` in `_PgConnection.close()` before `putconn()` to prevent `IDLE IN TRANSACTION` and `InFailedSqlTransaction` pool poisoning.
  - **BUG-002:** Fix `.fetchone()[0]` integer indexing in `app/routers/catalog.py:243-250` (`GET /api/catalog/audit`).
  - **BUG-003:** Restrict `accept_quotation()` in `app/services/parts.py` so unaccepted `pending` counteroffers cannot be self-accepted by the buyer.
- **P2 – Medium Priority:**
  - **BUG-005:** Sync `migrations_pg/` with `migrations/005_normalized_catalog.sql` and add `parts_company_profiles` to `_NO_ID_TABLES`.
  - **BUG-004:** Use case-insensitive `LOWER(email)` uniqueness check in `register()` and a unique index on `LOWER(email)`.
- **P3 – Low Priority:**
  - **BUG-007:** Log unhandled exceptions in `app/main.py:66-72`.
  - **BUG-008:** Remove unused `extraThumbs` and `sellerInitials` in `static/js/pages/marketplace.js:218-226`.
