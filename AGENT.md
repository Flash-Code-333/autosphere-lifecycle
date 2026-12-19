# AGENT.md --- Unified Automotive Marketplace & Vehicle Lifecycle Platform

> Read this file before planning, editing, generating code, or making
> technical decisions. It is the product brief and operating contract
> for AI coding agents.

## 1. Project vision

Build one integrated automotive platform for cars and bikes, supporting
the complete lifecycle:

**Discover → Inspect → Buy → Own → Maintain → Repair → Resell**

This is a final-year academic project. The owner wants a ₹0-cost
prototype using open-source tools and free tiers where possible.
Production integrations may cost money and must not be activated without
approval.

The platform combines: - Used car and bike marketplace. - "Vehicle I
Want" evaluation for vehicles found elsewhere. - Pre-Purchase Inspection
(PPI/PDI) booking and detailed reports. - My Garage for ownership,
service, documents and expenses. - Smart Parts Finder and spare-parts
marketplace. - Reverse auction where buyers request parts and sellers
submit quotations. - Seller, inspector, garage-partner and admin
workflows. - In-app chat, simulated masked calling and hybrid payment
flows.

Do not reduce the product to a basic classified-ad website or build
disconnected mini-apps. Reuse shared users, vehicles, listings,
inspections, parts, orders and history.

## 2. How to work

1.  Read this file and any repository-specific agent instructions.
2.  Inspect the existing repository, stack, directory structure,
    dependencies, database, scripts and tests before changing anything.
3.  Summarize what exists and identify gaps. Never overwrite an existing
    project blindly.
4.  Propose a small implementation plan, affected files, data/API
    changes and acceptance criteria.
5.  Ask the owner before irreversible actions or material decisions
    involving scope, stack, cost, privacy, security, deployment or
    external integrations.
6.  Implement in small, reviewable increments.
7.  Run relevant tests, lint/type checks and builds; fix failures caused
    by your changes.
8.  Report exactly what was implemented, tested, simulated and left
    incomplete.

Never: - Invent real sellers, vehicles, prices, inspection findings,
credentials, payment confirmations or verification statuses. - Claim a
mock/demo feature is production-ready. - Hardcode secrets, passwords,
tokens or API keys. - Add paid services, create billable accounts,
deploy, publish, send messages or trigger real transactions without
explicit approval. - Show fake success for actions that did not occur. -
Treat an untested vehicle component as passed. - Claim AI proves vehicle
condition, accident history, ownership or part compatibility. - Put all
logic in one file or add unnecessary dependencies.

Ask one focused question when ambiguity affects architecture, security,
cost or data integrity. Use sensible defaults for low-risk details and
document them.

## 3. Product requirements

### 3.1 Vehicle marketplace

-   Home entry points: **Cars** and **Bikes**.
-   Browse/search/filter by category, make, model, variant,
    budget/price, year, kilometres, fuel, transmission and location.
-   Listing details: photos, specifications, description, asking price,
    seller details and status.
-   Both administrators and approved sellers can create listings.
-   Seller types: individual owners and registered dealers.
-   Seller-submitted listings require admin review before publication.
-   Admin can create, edit, approve, reject, pause, remove and archive
    listings.
-   Store relevant fields: category, make, model, variant, year,
    odometer, fuel, transmission, engine details, price, negotiability,
    location, description, media, seller, document-review state and
    listing state.
-   Never expose private identity documents or full
    registration-document images publicly.

### 3.2 Vehicle I Want

A customer can submit details of a vehicle found offline or elsewhere:
type, make/model/variant, year, kilometres, asking price, location,
photos and notes. Collect seller contact/appointment details only when
necessary and with consent.

Return an **indicative estimate**, not a certified valuation. Show a
range, estimate date, data basis/comparables, missing information and
limitations. Then offer: 1. Request PPI/PDI inspection. 2. View similar
platform listings.

### 3.3 PPI/PDI inspection

Use PPI (Pre-Purchase Inspection) in technical descriptions;
customer-facing PDI wording may remain if the owner chooses.

Workforce: - Company-employed inspectors assigned by admin. - Registered
garage/mechanic partners who register capabilities, service area and
availability, then accept/reject assignments.

Workflow: customer booking → admin assignment → partner acceptance if
applicable → appointment → checklist and evidence upload → inspector
submission → admin review/correction/approval → customer report.

Report must contain: - Vehicle/inspection identifiers, date, inspector
and report version. - Component-wise condition, severity, defect
description and remarks. - Photos/videos linked to findings. - Repair
estimates and assumptions/ranges. - Market valuation and negotiation
range only when reliable comparable data exists. - BUY / NEGOTIATE /
AVOID recommendation with reasons. - Per-component state: checked, not
checked, not applicable or not tested. - Limitations and report-date
warning.

Suggested checks: engine, transmission/clutch, brakes,
steering/suspension, tyres/wheels, exterior/body/paint, interior,
electrical, document checklist, visible accident/structural indicators,
OBD diagnostics where equipment exists, and test drive only when safe,
lawful and authorized.

**Critical:** Not tested never means passed. A visual check is not a
full mechanical diagnosis. Never guarantee that hidden faults do not
exist.

### 3.4 My Garage

Users can add multiple vehicles, including vehicles purchased outside
the platform.

Required features: 1. Personal vehicle profiles. 2. Vehicle health
dashboard. 3. Chronological service/repair history. 4. Smart maintenance
reminders. 5. Fuel, repair, accessory and maintenance expense tracker.
6. Parts replacement tracker. 7. RC, insurance, PUC and service document
manager. 8. Expiry reminders. 9. Vehicle ownership cost report. 10.
Compatible parts marketplace integration. 11. Shareable
resale-preparation/service-history summary.

Service entries should support date, odometer, workshop, work performed,
replaced parts, cost, notes and attachments. Distinguish user-entered
records from provider-verified records. Keep private documents
access-controlled.

### 3.5 Smart Parts Finder

Required features: 1. Automatic vehicle-based filtering from My Garage.
2. Compatibility checks using make/model/year/variant/engine/OEM number
where available. 3. OEM/original versus aftermarket comparison. 4.
Used/refurbished parts marketplace. 5. Alternative-part suggestions. 6.
Image-based part identification as an assistive suggestion. 7.
Interactive vehicle-parts explorer/diagram. 8. Multi-seller price
comparison. 9. Availability alerts. 10. Warranty/authenticity
information.

Part listings should include name/category, part number, compatible
vehicles, condition, brand, price, availability, warranty/return terms,
seller/location and photos.

Only label "Confirmed fit" when reliable fitment data supports it.
Otherwise show "Possible match --- verify before purchase". An image
model alone cannot confirm compatibility. Treat safety-critical parts
carefully.

### 3.6 Reverse Auction

This is a **buyer request / seller quotation** workflow, not buyers
bidding against one another.

Buyer submits vehicle, part, OEM number if known, condition preference,
quantity, budget, location and expiry. Features: - Seller matching by
category, compatibility and service area. - Multiple quotations. -
Comparison of price, condition, fitment, warranty, delivery and
reputation. - Counteroffers. - Expiry timer and alternative offers. -
Accepting a quote creates an order record. - Reopen unfulfilled
requests. - Keep request, quotation and counteroffer history. -
Reputation may use completed orders, ratings, complaints, delivery and
accuracy.

Never create a real order/payment without explicit confirmation. Demo
acceptance creates a clearly labelled simulated order.

### 3.7 Verification and trust

Verification differs by seller type.

Individual-owner checks may include mobile/email, identity where
appropriate, vehicle document review and ownership/authorization
evidence. Dealer checks may include business registration, address,
authorized representative and GSTIN where relevant.

Keep labels distinct: - Identity verified. - Vehicle documents
reviewed. - Ownership evidence reviewed. - Business verified. - Address
reviewed. - Authorized dealer --- only when substantiated.

Seller reputation is separate from verification. Badges must describe
exactly what was checked. Restrict sensitive documents and audit
reviewer actions.

### 3.8 Communication

-   In-app chat linked to listing, inspection or parts request.
-   Report/block controls and admin moderation.
-   Optional attachments with file validation.
-   Real masked calling normally needs a third-party provider and may
    cost money. Prototype must use a clearly labelled simulated call
    workflow; never claim a real call was placed or reveal personal
    phone numbers.

### 3.9 Hybrid payments

Selected services (e.g. inspection and eligible parts orders) may use
platform payments; vehicle purchases and some provider transactions may
be direct. Possible revenue: inspection/parts commissions,
vehicle/garage referrals, premium reports, featured listings and
subscriptions.

Prototype: simulate payment/order/commission/settlement states. Do not
collect real payment details, hold funds or make payouts. Do not
integrate live payment providers without approval and appropriate
arrangements. Commission rates must be configurable.

### 3.10 Admin dashboard

User/role management; seller/partner verification; listing moderation;
inspector/garage onboarding and availability; inspection assignment and
report review; parts catalogue/seller management; auction oversight;
complaints/disputes; simulated payments/commissions; analytics and audit
logs.

### 3.11 Roles and authorization

At minimum: customer, individual seller, dealer, parts seller,
inspector, garage/mechanic partner and admin. Enforce authorization on
the backend, not only by hiding UI links. Check ownership for vehicles,
documents, messages, inspections and orders.

## 4. AI and data-science policy

AI direction is not finalized. Candidate features: - Used-vehicle price
prediction. - Similar-vehicle recommendations. - Part-image
classification. - Visible-damage image assistance. - Predictive
maintenance. - Explainable vehicle/listing scoring.

Preferred approach: **hybrid intelligence** --- ML for
prediction/ranking where suitable data exists; transparent rules for
critical workflows.

For each model, identify dataset source/licence, document data quality
and limitations, use proper train/validation/test splits, avoid leakage,
report metrics, show uncertainty and provide a fallback. Never present
model output as professional inspection, legal verification or
guaranteed compatibility. Never describe synthetic data as real-world
data.

## 5. Zero-cost prototype and suggested stack

The owner wants a ₹0-cost academic prototype, not a promise that
production operations are free.

-   Prefer open-source tools and free tiers; check quotas and limits.
-   Avoid paid APIs unless approved.
-   Use local development and clearly labelled demo data.
-   Simulate telephony, payments, payouts, SMS and external
    vehicle-history access.
-   Put integrations behind service interfaces for future replacement.
-   Document any feature requiring a key, account, billing or external
    approval.

Possible stack (not locked): React frontend; Python/FastAPI backend;
local or suitable free-tier database/auth/storage such as Supabase;
Python/pandas/scikit-learn for data science; React chart library;
OpenStreetMap-compatible maps; PDF generation library. Inspect the
repository first and ask before changing an established stack.

## 6. UX and design expectations

Create a polished, modern, trustworthy, responsive automotive product: -
Mobile-first; usable on desktop/tablet. - Clear hierarchy, consistent
spacing and typography. - Accessible contrast, keyboard navigation and
visible focus. - Reusable buttons, forms, cards, tables, badges, dialogs
and navigation. - Loading, empty, error, success and permission-denied
states. - Avoid clutter and excessive decorative gradients. - Do not
rely on colour alone for status. - Clearly label demo content and
simulated actions.

Customer navigation should expose: Home, Cars, Bikes, Vehicle I Want,
Inspections, My Garage, Spare Parts, Reverse Auction/Find a Part,
Messages and Account. Role dashboards show relevant tasks; backend
authorization remains mandatory. Never use vague "100% verified" labels.

## 7. Architecture and data principles

Inspect the existing repository and propose schema changes before
migrations. Likely entities: User, Role/Permission, SellerProfile,
DealerProfile, GaragePartnerProfile, InspectorProfile,
VerificationRecord, Vehicle, VehicleListing, ListingMedia,
VehicleRequest, InspectionBooking, InspectionAssignment, ChecklistItem,
InspectionFinding, InspectionEvidence, InspectionReport,
UserGarageVehicle, ServiceRecord, MaintenanceReminder, ExpenseRecord,
ReplacementRecord, VehicleDocument, Part, PartFitment, PartListing,
PartMedia, PartRequest, SellerQuotation, CounterOffer, Order,
PaymentRecord (simulated), CommissionRecord, Conversation, Message,
Review, Complaint, Notification and AuditLog.

Rules: - Keep business logic out of UI components. - Validate important
input on the server. - Use migrations, indexes and pagination. - Use
consistent API responses/errors. - Track timestamps and status
history. - Reuse shared user/vehicle records. - Isolate integrations
behind adapters. - Secure media storage and reference files from
records. - Audit sensitive admin actions.

## 8. Security and privacy

-   Use a secure auth provider or standard password hashing; never
    plaintext passwords.
-   Secrets belong in environment variables; provide `.env.example` with
    placeholders only.
-   Validate/sanitize server input and enforce authorization on every
    protected endpoint.
-   Restrict uploaded file types, sizes and access.
-   Never expose private documents via public URLs.
-   Protect against injection, broken access control, unsafe uploads and
    XSS.
-   Avoid logging secrets, identity documents or private message
    content.
-   Do not leak stack traces to users.
-   Add abuse controls where appropriate and audit sensitive admin
    actions.
-   Collect location/contact data only with consent and when needed.

This is an academic prototype, not a certified inspection or financial
platform. Disclose limitations.

## 9. Definition of done

A feature is complete only when: 1. It is reachable through intended
navigation. 2. Inputs are validated and errors are understandable. 3.
Data persists where expected. 4. Correct roles can access it and
unauthorized roles cannot. 5. Loading, empty, success and failure states
exist. 6. It works on mobile and desktop. 7. Important business rules
have tests. 8. No fake success is shown. 9. Documentation is updated.
10. Mocks and limitations are disclosed.

Run relevant tests, lint/type checks and a production build where
feasible. Inspect the diff and report failures honestly.

## 10. Required agent output format

At the end of every substantial task, respond with:

### Task summary

One or two sentences.

### Implemented

-   Completed user-visible features and behaviour.

### Files changed

-   Important files created/modified and why.

### Data/API changes

-   Schema, migrations, endpoints, validation and permissions; or
    "None".

### How to run or test

-   Exact commands.
-   Required environment variable names (safe placeholders only).
-   Safe demo account details only if intentionally created.

### Verification

-   Tests and results; build/lint/type-check results; anything not
    tested.

### Limitations

-   Mocks, demo data, unavailable integrations, bugs and assumptions.

### Next recommended step

-   One logical next task.

Never claim everything is complete if anything is mocked, untested or
unfinished.

## 11. Repository documentation

Read existing README and agent instructions. Preserve conventions and do
not create duplicate frontends/backends without approval. Update docs
when setup, environment, APIs, migrations or workflows change.

Maintain where appropriate: - `README.md`: project overview, setup and
run instructions. - `AGENT.md`: agent instructions. - `.env.example`:
variable names and placeholders only. - `docs/`: architecture,
workflows, data model, API notes and decisions. - `CHANGELOG.md`:
meaningful changes where useful.

If the repository already uses `AGENTS.md`, `agent.md` or another
instruction filename, follow that convention and avoid conflicting
duplicates.

## 12. Recommended delivery roadmap

Build in demonstrable vertical slices, not all at once.

  -----------------------------------------------------------------------
  Phase                   Scope                   Expected output
  ----------------------- ----------------------- -----------------------
  0                       Repository audit and    Audit, architecture
                          specification           outline, initial data
                                                  model and prioritized
                                                  backlog

  1                       Foundation              Authentication, roles,
                                                  shared layout,
                                                  profiles,
                                                  database/migrations and
                                                  audit foundation

  2                       Vehicle marketplace     Cars/bikes browsing,
                                                  filters, detail pages,
                                                  seller profiles,
                                                  listing submission and
                                                  admin approval

  3                       Vehicle I Want +        External request,
                          PPI/PDI                 booking, assignment,
                                                  checklist, evidence,
                                                  report and admin review

  4                       My Garage               Profiles, service
                                                  history, reminders,
                                                  expenses, replacements,
                                                  documents and
                                                  cost/resale summary

  5                       Smart Parts Finder      Parts catalogue,
                                                  fitment, compatibility
                                                  search and comparisons

  6                       Reverse Auction         Buyer requests, seller
                                                  matching, quotations,
                                                  counteroffers, expiry
                                                  and simulated order

  7                       AI/data science         One approved,
                                                  measurable model with
                                                  dataset documentation
                                                  and evaluation

  8                       Hardening/demo          Security and role
                                                  tests, responsive
                                                  review, end-to-end
                                                  tests, demo data and
                                                  documentation
  -----------------------------------------------------------------------

Prioritize a complete working journey over a large feature count.

## 13. Overall prototype acceptance journeys

**A --- Buy with inspection:** browse listing → view seller trust
details → request inspection → admin assigns inspector → inspector
completes checklist/evidence → admin reviews → customer sees report and
recommendation.

**B --- Manage a vehicle:** add vehicle to My Garage → record
service/replacement → record expense/document expiry → dashboard shows
reminders → ownership cost reflects entries.

**C --- Find a part:** select My Garage vehicle → search and compare
parts → post requirement if needed → sellers quote/counteroffer →
customer accepts → clearly labelled demo order is created.

**D --- Admin operations:** review seller/listing → approve/reject →
assign inspection → review report → inspect audit history.

These journeys must reuse shared users, vehicles and marketplace data.

## 14. Open decisions --- never silently assume

-   Final product name, logo and branding.
-   Final stack if repository does not already establish it.
-   AI direction and selected ML features.
-   Feasible/lawful verification checks.
-   Inspection pricing, partner compensation, cancellation and dispute
    rules.
-   Live payment provider (out of scope until approved).
-   Masked-call provider (simulated workflow is default).
-   Vehicle valuation data source/licence.
-   OEM/parts fitment data source.
-   Deployment provider and cost.

If one blocks work, explain the issue, recommend a default and ask for
approval.

## 15. Final instruction

Build a coherent, trustworthy and demonstrable academic prototype of the
complete automotive lifecycle platform. Prioritize end-to-end journeys,
secure role permissions, evidence-backed inspections, maintainable
architecture and honest handling of uncertain data.

**Do not chase feature count at the expense of reliability. Do not fake
integrations. Do not invent data. Do not incur costs without approval.**

Inspect first. Plan second. Implement incrementally. Test honestly.
Report exactly what the output does.
