# Project-Wide Error Audit & Resolution Report

This report lists all errors, bugs, security/authorization gaps, and UI issues audited and fixed across the AutoSphere codebase.

---

## 1. Backend Compatibility, Validation & PDF Generation Errors

1. **Python 3.9 `TypeError` on `X | None` union annotations (`app/schemas.py`, `app/config.py`, `app/main.py`, `app/security.py`, `app/adapters/storage.py`, `app/routers/*.py`, `app/services/*.py`, `scripts/seed_demo.py`):**
   - *Error:* Pydantic v2 and FastAPI evaluated `str | None` at runtime on Python 3.9, raising `TypeError: unsupported operand type(s) for |: 'type' and 'NoneType'`.
   - *Fix:* Replaced `| None` annotations with `typing.Optional[...]` across schemas, routers, services, adapters, and scripts.

2. **ReportLab PDF crash on special XML characters (`app/services/pdf_report.py`):**
   - *Error:* User-supplied defect descriptions, remarks, locations, and rationale strings containing `&`, `<`, or `>` caused ReportLab's XML `Paragraph` parser to fail during PDF export (`/api/inspections/bookings/{id}/report.pdf`).
   - *Fix:* Added `_p_esc()` using `html.escape(..., quote=True)` and `.replace("\n", "<br/>")` on all dynamic values inside `Paragraph(...)`.

3. **Whitespace-only payload bypass & missing year range check (`app/schemas.py`, `app/services/communication.py`):**
   - *Error:* Text fields with `min_length >= 1` accepted whitespace-only strings (`"   "`), and `PartListingCreateRequest` allowed `year_to < year_from`.
   - *Fix:* Added `TrimmedModel` (`ConfigDict(str_strip_whitespace=True)`) for non-auth models, validated non-empty stripped message bodies in `send_message`, and enforced `year_to >= year_from` via `@model_validator`.

4. **Partial profile update wiping seller bio (`app/routers/auth.py`):**
   - *Error:* `update_profile` passed `payload.bio or ""` into `ON CONFLICT ... COALESCE(excluded.bio, seller_profiles.bio)`, overwriting existing seller bios with `""` whenever `bio` was omitted.
   - *Fix:* Passed `payload.bio` directly so `None` preserves existing `seller_profiles.bio`.

5. **Missing role profile provisioning on admin role promotion (`app/routers/admin.py`):**
   - *Error:* `update_user_roles` only inserted `inspector_profiles` when granting `inspector`, leaving `garage_partner`, `individual_seller`, and `dealer` promotions without profile rows.
   - *Fix:* Added `INSERT OR IGNORE` profile creation for `garage_partner_profiles`, `seller_profiles`, and `dealer_profiles`.

---

## 2. Authorization, Domain Integrity & Security Gaps

6. **Reassigned inspection still accessible to previous inspector/partner (`app/services/inspections.py`):**
   - *Error:* `_can_view_booking` and `_can_perform_inspection` queried `inspection_assignments` for `assignee_user_id = user["id"]` without verifying that the user was still the *latest* assignee on the booking, allowing superseded assignees to view or edit checklists.
   - *Fix:* Added `_latest_assignment()` (`ORDER BY id DESC LIMIT 1`) and enforced `latest["assignee_user_id"] == user["id"]` across `_can_view_booking`, `_can_perform_inspection`, and `respond_assignment` (which also now requires `acceptance_state == "pending"`).

7. **Retroactive checklist/evidence edits on finalized inspections (`app/services/inspections.py`):**
   - *Error:* `update_checklist` and `add_inspection_evidence` did not block mutations after an inspection booking reached `approved` or `cancelled`, and `add_inspection_evidence` did not reject PDF files.
   - *Fix:* Blocked `update_checklist` and `add_inspection_evidence` when `booking["status"] in ("approved", "cancelled")`, and rejected `application/pdf` files in `add_inspection_evidence`.

8. **Invalid `scope` fallback in inspections listing (`app/routers/inspections.py`):**
   - *Error:* `list_bookings` accepted an unconstrained `scope: str`, silently falling back on typos.
   - *Fix:* Constrained `scope` to `Literal["mine", "assigned", "all"] = "mine"`.

9. **Gallery/private document separation & rejected listing transitions (`app/services/marketplace.py`):**
   - *Error:* `create_listing` allowed overlapping `gallery_file_ids`/`private_doc_file_ids` or PDFs/private docs in `gallery_file_ids`; `moderate_listing` allowed non-admin sellers to move `rejected` listings directly to `sold` or `paused`.
   - *Fix:* Rejected PDF/private files in `gallery_file_ids`, blocked file ID overlap, and restricted non-admin transitions out of `rejected` to `pending_review` or `archived`.

10. **Parts fitment, alert IDOR & reverse auction state checks (`app/services/parts.py`, `app/routers/parts.py`):**
    - *Error:* `search_parts` used one-way model substring matching (`t_model in f_model`), `toggle_part_alert` did not verify `garage_vehicle_id` ownership, `submit_quotation` did not verify `part_listing_id` ownership, and `submit_counter_offer` / `accept_quotation` did not reject already `accepted`/`rejected`/`withdrawn` quotations.
    - *Fix:* Added symmetric model matching, ownership validation on `garage_vehicle_id` and `part_listing_id`, and quotation state guards.

11. **Unverified `order_id` on reviews & missing `part_id` FK check (`app/routers/communication.py`, `app/routers/garage.py`, `app/services/garage.py`):**
    - *Error:* `submit_review` allowed referencing any `order_id` without checking buyer/seller participation; `create_replacement_record` / `add_service_record` threw unhandled SQLite `IntegrityError` 500s on nonexistent `part_id` / `replaced_part_id`.
    - *Fix:* Verified order participation on reviews and returned clean HTTP `404` for invalid part references.

---

## 3. Frontend UI, Layout, Accessibility & Test Harness Errors

12. **Inspections vehicle selection highlight missing & visual glitch on click (`static/js/pages/inspections.js`, `static/css/pages.css`):**
    - *Error:* `selectedId` in `inspections.js` was a `const` read once from URL query params and never updated on button click, so clicking a vehicle never highlighted it. In addition, `loadDetail()` replaced `#insp-detail` with a tiny spinner on every click, collapsing the right-hand container height and causing a ~1s layout jump/visual glitch, while `.insp-item-btn` inherited `.card` GPU transform/padding rules.
    - *Fix:* Added mutable `activeBookingId`, `syncSelectionUI()`, race-guard `detailReqSeq`, dedicated `.insp-item-btn` / `.insp-item-btn.active` CSS, `min-height: 420px`, and non-collapsing `#insp-detail.is-loading` transitions.

13. **Broken 2-column `.form-grid` layout & mismatched select height (`static/css/components.css`):**
    - *Error:* Only `.field.full` had `grid-column: 1 / -1;`, causing `<h2 class="h2 full">` and `<p class="... full">` elements inside `.form-grid` to occupy only column 1 and misalign every subsequent field (e.g., `Create Account` pushing `Full Name` into column 2 and orphaning `State`). Native `<select>` height also differed from `<input>`.
    - *Fix:* Updated rule to `.form-grid .full, .field.full { grid-column: 1 / -1; }`, normalized `min-height: 44px` on `.field input` and `.field select`, and added `.grid > form.card { align-self: start; }`.

14. **`Register Account` CTA styled secondary instead of primary blue (`static/js/pages/account.js`):**
    - *Error:* The submit button in `register-form` used `btn-secondary` instead of `btn-primary`.
    - *Fix:* Changed to `btn-primary` (`#0d6efd`).

15. **JSX double-escaping, modal backdrop click & dead legacy router (`static/react/main.jsx`, `static/js/app.js`):**
    - *Error:* `{esc(platformTitle)}` in React JSX double-escaped special characters; clicking the modal backdrop did not close modals; obsolete `static/js/app.js` referenced removed DOM IDs.
    - *Fix:* Rendered `{platformTitle}` directly in JSX, wired backdrop `onClick` to `closeModal()`, and removed `static/js/app.js`.

16. **Hardcoded dark SVG colors, missing keyboard support & unhandled fetch errors (`static/js/components.js`, `static/js/pages/*.js`):**
    - *Error:* SVG schematics/charts had hardcoded colors, interactive SVG zones lacked keyboard (`Enter`/`Space`) listeners, `marketplace.js` ignored several URL filter query params, and multiple click/submit handlers lacked `try/catch` error toasts.
    - *Fix:* Tokenized SVG colors via CSS variables, added keyboard handlers, pre-filled URL filters, and wrapped async UI actions in `try/catch` with `showToast(..., "error")`.

17. **Starlette 1.10 `FileResponse` cancellation in ASGI test client (`tests/asgi_client.py`):**
    - *Error:* `ASGITestClient.receive()` immediately returned `http.disconnect` on the second call without `"spec_version": "2.4"`, causing Starlette 1.10.0 `FileResponse` to cancel file streaming and return empty response bodies in `test_spa_routes_and_static_assets_served`.
    - *Fix:* Added `"spec_version": "2.4"` and awaited `response_done.wait()` before returning `http.disconnect`.
