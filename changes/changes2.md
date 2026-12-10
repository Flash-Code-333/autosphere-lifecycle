# Changes Log 2 — Inspections Selection, Visual Glitch & Backend Audit

1. **Fixed missing vehicle selection highlight in `static/js/pages/inspections.js`:**
   - Replaced static `const selectedId = qs.get("booking")` with mutable `let activeBookingId` and a dedicated `syncSelectionUI()` helper.
   - Selecting any vehicle booking button (`.insp-item-btn`) now immediately updates `activeBookingId` and applies `.active`, `aria-pressed="true"`, and `aria-current="true"` before the detail request resolves.
   - Initial page load without `?booking=` now automatically highlights the first loaded booking in the list.
   - Scope filter buttons (`.scope-tab`: `My Bookings`, `Assigned to Me`, `All Bookings (Admin)`) now toggle `btn-primary` / `btn-secondary` and `aria-pressed` to clearly indicate the active scope.

2. **Eliminated the 1-second visual layout glitch on booking click (`static/js/pages/inspections.js`, `static/css/pages.css`):**
   - Removed `.card` (which carried `will-change: transform`, `translateZ(0)`, and heavy padding/box-shadow overrides) from `.insp-item-btn` list buttons and added dedicated `.insp-item-btn` / `.insp-item-btn.active` styles in `static/css/pages.css`.
   - Stopped wiping `#insp-detail` with `<div class="spinner"></div>` when switching between already-loaded bookings; instead applies `#insp-detail.is-loading` (`opacity: 0.62`, `min-height: 420px`) while keeping existing layout height stable until the new booking renders.
   - Added a `detailReqSeq` race-condition guard so rapid clicks cannot cause stale responses to overwrite the latest selected vehicle.
   - Updated checklist/assignment/report submit handlers to refresh the left booking list silently (`loadList(true)`) so status badges stay synchronized without collapsing `#insp-detail`.

3. **Audited and hardened `app/routers/inspections.py` and `app/services/inspections.py`:**
   - Tightened `scope` query parameter in `app/routers/inspections.py` (`list_bookings`) to `Literal["mine", "assigned", "all"] = "mine"`.
   - Added status guards in `app/services/inspections.py` (`update_checklist` and `add_inspection_evidence`) to reject modifications when `booking["status"] in ("approved", "cancelled")`.
   - Added MIME validation in `add_inspection_evidence` to reject `application/pdf` files for photo evidence slots.

4. **Added regression test coverage (`tests/test_marketplace_ppi.py`):**
   - Added assertion confirming `PUT /api/inspections/bookings/{id}/checklist` returns HTTP `400` after an inspection booking is `approved`.

5. **Rebuilt frontend bundle (`static/build/app.css`, `static/build/app.js`):**
   - Ran `npm run build` to compile updated `inspections.js` and `pages.css` into `static/build/`.
