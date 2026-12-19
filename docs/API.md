# API Reference Summary

Interactive OpenAPI documentation is available locally at `/docs` and `/openapi.json` when running the server.

## Key Route Groups
- **Auth & Profile (`/api/auth/*`)**: `register`, `login`, `logout`, `me`, `profile`, `verifications`, `notifications`, `demo-accounts` (dev metadata only).
- **Files (`/api/files/*`)**: `POST /upload`, `GET /{file_id}` (strict visibility & ownership enforcement).
- **Marketplace (`/api/listings/*`)**: public search/filter, detail, `GET /mine`, `POST /`, `PATCH /{id}/moderate`.
- **Vehicle I Want (`/api/vehicle-want`)**: external vehicle evaluation + indicative range + similar listings.
- **Inspections (`/api/inspections/*`)**: `bookings`, `workforce`, `assign`, `respond`, `checklist`, `evidence`, `report`, `review`, `report.pdf`.
- **My Garage (`/api/garage/*`)**: `vehicles`, `services`, `services/provider-verified`, `replacements`, `reminders`, `expenses`, `documents`, `share`, public `shared/{share_token}`.
- **Parts (`/api/parts/*`)**: search/compatibility, `listings`, `orders` (simulated), `{id}/alerts`, `identify-image` (assistive).
- **Reverse Auction (`/api/reverse-auction/*`)**: `requests`, `quotations`, `counter`, `accept` (simulated order), `reopen`.
- **Communication (`/api/conversations/*`, `/api/complaints`, `/api/reviews`)**: threads, messages, `simulate-call`, `block`.
- **Orders & Settings (`/api/orders/*`)**: order/payment/commission ledger, public configurable fee settings.
- **Admin (`/api/admin/*`)**: `overview`, `users`, `users/{id}/roles`, `listings`, `verifications`, `complaints`, `settings`, `commissions/{id}/settle`, `audit-logs`.
