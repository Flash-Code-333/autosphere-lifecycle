# Data Model (`migrations/001_initial_schema.sql`)

All lifecycle modules share canonical `users`, `vehicles`, `uploaded_files`, `orders`, and `audit_logs` records with SQLite foreign keys (`PRAGMA foreign_keys = ON`).

- **Identity & Trust**: `users`, `user_roles`, `seller_profiles`, `dealer_profiles`, `garage_partner_profiles`, `inspector_profiles`, `verification_records`, `uploaded_files`
- **Marketplace & Evaluation**: `vehicles`, `vehicle_listings`, `listing_media`, `vehicle_requests`
- **Inspections (PPI/PDI)**: `inspection_bookings`, `inspection_assignments`, `checklist_items`, `inspection_evidence`, `inspection_reports`
- **My Garage**: `user_garage_vehicles`, `service_records`, `replacement_records`, `maintenance_reminders`, `expense_records`, `vehicle_documents`
- **Smart Parts & Reverse Auction**: `parts`, `part_fitments`, `part_listings`, `part_availability_alerts`, `part_requests`, `seller_quotations`, `counter_offers`
- **Commerce, Comms & Governance**: `orders`, `payment_records`, `commission_records`, `platform_settings`, `conversations`, `messages`, `reviews`, `complaints`, `notifications`, `audit_logs`, `status_history`
