-- 001_initial_schema.sql
-- Unified Automotive Marketplace & Vehicle Lifecycle Platform
-- SQLite schema supporting shared users, vehicles, listings, inspections,
-- My Garage, Smart Parts Finder, Reverse Auction, messaging, hybrid payments, and audits.

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS schema_migrations (
    version TEXT PRIMARY KEY,
    applied_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    phone_masked TEXT,
    city TEXT,
    state TEXT,
    password_hash TEXT NOT NULL,
    is_active INTEGER NOT NULL DEFAULT 1,
    is_demo INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS user_roles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN (
        'customer', 'individual_seller', 'dealer', 'parts_seller',
        'inspector', 'garage_partner', 'admin'
    )),
    granted_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL,
    UNIQUE(user_id, role)
);

CREATE TABLE IF NOT EXISTS seller_profiles (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    seller_type TEXT NOT NULL CHECK (seller_type IN ('individual_seller', 'dealer')),
    bio TEXT,
    city TEXT,
    state TEXT,
    completed_sales INTEGER NOT NULL DEFAULT 0,
    rating_avg REAL NOT NULL DEFAULT 0.0,
    rating_count INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS dealer_profiles (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    business_name TEXT NOT NULL,
    gstin_ref TEXT,
    address TEXT,
    authorized_rep TEXT,
    city TEXT,
    state TEXT,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS garage_partner_profiles (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    workshop_name TEXT NOT NULL,
    capabilities_json TEXT NOT NULL DEFAULT '[]',
    service_areas_json TEXT NOT NULL DEFAULT '[]',
    availability_status TEXT NOT NULL DEFAULT 'available' CHECK (availability_status IN ('available', 'busy', 'unavailable')),
    city TEXT,
    state TEXT,
    rating_avg REAL NOT NULL DEFAULT 0.0,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS inspector_profiles (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    employee_code TEXT NOT NULL,
    specializations_json TEXT NOT NULL DEFAULT '[]',
    service_areas_json TEXT NOT NULL DEFAULT '[]',
    availability_status TEXT NOT NULL DEFAULT 'available' CHECK (availability_status IN ('available', 'busy', 'unavailable')),
    city TEXT,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS uploaded_files (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    owner_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    storage_name TEXT NOT NULL UNIQUE,
    original_name TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    size_bytes INTEGER NOT NULL,
    visibility TEXT NOT NULL CHECK (visibility IN (
        'public_listing', 'public_part', 'private_doc',
        'inspection_evidence', 'garage_doc', 'chat_attachment'
    )),
    access_scope_type TEXT,
    access_scope_id INTEGER,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS verification_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    badge_type TEXT NOT NULL CHECK (badge_type IN (
        'identity_verified', 'vehicle_documents_reviewed', 'ownership_evidence_reviewed',
        'business_verified', 'address_reviewed', 'authorized_dealer'
    )),
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'revoked')),
    evidence_note TEXT,
    evidence_file_id INTEGER REFERENCES uploaded_files(id) ON DELETE SET NULL,
    reviewed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    review_notes TEXT,
    reviewed_at TEXT,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS vehicles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category TEXT NOT NULL CHECK (category IN ('car', 'bike')),
    make TEXT NOT NULL,
    model TEXT NOT NULL,
    variant TEXT,
    year INTEGER NOT NULL,
    fuel_type TEXT NOT NULL,
    transmission TEXT NOT NULL,
    engine_spec TEXT,
    color TEXT,
    odometer_km INTEGER NOT NULL DEFAULT 0,
    reg_prefix_masked TEXT,
    city TEXT,
    state TEXT,
    is_demo INTEGER NOT NULL DEFAULT 0,
    created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS vehicle_listings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vehicle_id INTEGER NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
    seller_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    seller_type TEXT NOT NULL CHECK (seller_type IN ('individual_seller', 'dealer')),
    asking_price REAL NOT NULL,
    negotiable INTEGER NOT NULL DEFAULT 1,
    description TEXT NOT NULL,
    document_review_state TEXT NOT NULL DEFAULT 'not_submitted' CHECK (document_review_state IN (
        'not_submitted', 'pending_review', 'reviewed', 'flagged'
    )),
    listing_state TEXT NOT NULL DEFAULT 'pending_review' CHECK (listing_state IN (
        'draft', 'pending_review', 'approved', 'rejected', 'paused', 'sold', 'archived'
    )),
    featured INTEGER NOT NULL DEFAULT 0,
    is_demo INTEGER NOT NULL DEFAULT 0,
    reviewed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    review_notes TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS listing_media (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    listing_id INTEGER NOT NULL REFERENCES vehicle_listings(id) ON DELETE CASCADE,
    file_id INTEGER NOT NULL REFERENCES uploaded_files(id) ON DELETE CASCADE,
    media_role TEXT NOT NULL DEFAULT 'gallery' CHECK (media_role IN ('gallery', 'registration_doc', 'ownership_doc')),
    is_primary INTEGER NOT NULL DEFAULT 0,
    is_private_doc INTEGER NOT NULL DEFAULT 0,
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS vehicle_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    category TEXT NOT NULL CHECK (category IN ('car', 'bike')),
    make TEXT NOT NULL,
    model TEXT NOT NULL,
    variant TEXT,
    year INTEGER NOT NULL,
    odometer_km INTEGER NOT NULL,
    asking_price REAL NOT NULL,
    location TEXT NOT NULL,
    notes TEXT,
    seller_contact_consent INTEGER NOT NULL DEFAULT 0,
    seller_contact_note TEXT,
    photo_file_id INTEGER REFERENCES uploaded_files(id) ON DELETE SET NULL,
    estimate_low REAL,
    estimate_high REAL,
    estimate_date TEXT NOT NULL,
    data_basis TEXT NOT NULL,
    missing_info TEXT,
    limitations TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'evaluated' CHECK (status IN ('evaluated', 'inspection_requested', 'closed')),
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS user_garage_vehicles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    owner_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    vehicle_id INTEGER NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
    nickname TEXT,
    acquired_source TEXT NOT NULL DEFAULT 'external' CHECK (acquired_source IN ('platform', 'external')),
    purchase_date TEXT,
    purchase_price REAL,
    current_odometer INTEGER NOT NULL DEFAULT 0,
    notes TEXT,
    share_token TEXT UNIQUE,
    share_enabled INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS inspection_bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    vehicle_id INTEGER NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
    listing_id INTEGER REFERENCES vehicle_listings(id) ON DELETE SET NULL,
    vehicle_request_id INTEGER REFERENCES vehicle_requests(id) ON DELETE SET NULL,
    garage_vehicle_id INTEGER REFERENCES user_garage_vehicles(id) ON DELETE SET NULL,
    package_type TEXT NOT NULL DEFAULT 'ppi_standard' CHECK (package_type IN ('ppi_standard', 'ppi_comprehensive')),
    preferred_date TEXT NOT NULL,
    location TEXT NOT NULL,
    fee_amount REAL NOT NULL,
    payment_status TEXT NOT NULL DEFAULT 'simulated_pending' CHECK (payment_status IN ('simulated_pending', 'simulated_paid')),
    status TEXT NOT NULL DEFAULT 'requested' CHECK (status IN (
        'requested', 'assigned', 'partner_accepted', 'partner_rejected',
        'scheduled', 'in_progress', 'submitted', 'approved', 'revision_required', 'cancelled'
    )),
    notes TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS inspection_assignments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_id INTEGER NOT NULL REFERENCES inspection_bookings(id) ON DELETE CASCADE,
    assignee_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    assignee_type TEXT NOT NULL CHECK (assignee_type IN ('inspector', 'garage_partner')),
    assigned_by INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    acceptance_state TEXT NOT NULL DEFAULT 'pending' CHECK (acceptance_state IN ('pending', 'accepted', 'rejected')),
    response_note TEXT,
    scheduled_at TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS checklist_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_id INTEGER NOT NULL REFERENCES inspection_bookings(id) ON DELETE CASCADE,
    section TEXT NOT NULL CHECK (section IN (
        'engine', 'transmission_clutch', 'brakes', 'steering_suspension',
        'tyres_wheels', 'exterior_body_paint', 'interior', 'electrical',
        'documents', 'structural_accident', 'obd_diagnostics', 'test_drive'
    )),
    item_key TEXT NOT NULL,
    item_label TEXT NOT NULL,
    state TEXT NOT NULL DEFAULT 'not_tested' CHECK (state IN ('checked', 'not_checked', 'not_applicable', 'not_tested')),
    condition_rating TEXT NOT NULL DEFAULT 'na' CHECK (condition_rating IN ('good', 'fair', 'attention', 'critical', 'na')),
    severity TEXT NOT NULL DEFAULT 'none' CHECK (severity IN ('none', 'minor', 'moderate', 'major', 'critical')),
    defect_description TEXT,
    remarks TEXT,
    repair_est_low REAL NOT NULL DEFAULT 0,
    repair_est_high REAL NOT NULL DEFAULT 0,
    updated_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    updated_at TEXT NOT NULL,
    UNIQUE(booking_id, item_key)
);

CREATE TABLE IF NOT EXISTS inspection_evidence (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_id INTEGER NOT NULL REFERENCES inspection_bookings(id) ON DELETE CASCADE,
    checklist_item_id INTEGER REFERENCES checklist_items(id) ON DELETE SET NULL,
    file_id INTEGER NOT NULL REFERENCES uploaded_files(id) ON DELETE CASCADE,
    caption TEXT,
    uploaded_by INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS inspection_reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_id INTEGER NOT NULL REFERENCES inspection_bookings(id) ON DELETE CASCADE,
    version INTEGER NOT NULL DEFAULT 1,
    recommendation TEXT NOT NULL CHECK (recommendation IN ('BUY', 'NEGOTIATE', 'AVOID')),
    recommendation_reasons TEXT NOT NULL,
    summary_notes TEXT,
    repair_total_low REAL NOT NULL DEFAULT 0,
    repair_total_high REAL NOT NULL DEFAULT 0,
    repair_assumptions TEXT NOT NULL,
    market_val_low REAL,
    market_val_high REAL,
    negotiation_low REAL,
    negotiation_high REAL,
    valuation_basis TEXT,
    limitations TEXT NOT NULL,
    report_date TEXT NOT NULL,
    submitted_by INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    reviewed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    review_status TEXT NOT NULL DEFAULT 'submitted' CHECK (review_status IN ('draft', 'submitted', 'approved', 'revision_required')),
    review_notes TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS service_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    garage_vehicle_id INTEGER NOT NULL REFERENCES user_garage_vehicles(id) ON DELETE CASCADE,
    service_date TEXT NOT NULL,
    odometer_km INTEGER NOT NULL,
    workshop_name TEXT NOT NULL,
    work_performed TEXT NOT NULL,
    total_cost REAL NOT NULL DEFAULT 0,
    record_source TEXT NOT NULL DEFAULT 'user_entered' CHECK (record_source IN ('user_entered', 'provider_verified')),
    provider_user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    notes TEXT,
    attachment_file_id INTEGER REFERENCES uploaded_files(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS parts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    system_zone TEXT NOT NULL CHECK (system_zone IN (
        'engine', 'brakes', 'suspension', 'electrical', 'body', 'transmission', 'filters_fluids'
    )),
    oem_number TEXT,
    brand TEXT NOT NULL,
    is_safety_critical INTEGER NOT NULL DEFAULT 0,
    description TEXT,
    is_demo INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS replacement_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    garage_vehicle_id INTEGER NOT NULL REFERENCES user_garage_vehicles(id) ON DELETE CASCADE,
    service_record_id INTEGER REFERENCES service_records(id) ON DELETE SET NULL,
    part_id INTEGER REFERENCES parts(id) ON DELETE SET NULL,
    part_name TEXT NOT NULL,
    brand TEXT,
    part_type TEXT NOT NULL DEFAULT 'aftermarket' CHECK (part_type IN ('oem', 'aftermarket', 'used')),
    replaced_date TEXT NOT NULL,
    odometer_km INTEGER NOT NULL,
    cost REAL NOT NULL DEFAULT 0,
    warranty_months INTEGER NOT NULL DEFAULT 0,
    notes TEXT,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS maintenance_reminders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    garage_vehicle_id INTEGER NOT NULL REFERENCES user_garage_vehicles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    due_date TEXT,
    due_odometer INTEGER,
    interval_km INTEGER,
    interval_days INTEGER,
    status TEXT NOT NULL DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'due_soon', 'overdue', 'completed')),
    source TEXT NOT NULL DEFAULT 'user' CHECK (source IN ('smart_rule', 'user')),
    notes TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS expense_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    garage_vehicle_id INTEGER NOT NULL REFERENCES user_garage_vehicles(id) ON DELETE CASCADE,
    expense_date TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('fuel', 'repair', 'maintenance', 'accessory', 'insurance', 'tax_fee', 'other')),
    amount REAL NOT NULL,
    odometer_km INTEGER,
    description TEXT,
    attachment_file_id INTEGER REFERENCES uploaded_files(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS vehicle_documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    garage_vehicle_id INTEGER NOT NULL REFERENCES user_garage_vehicles(id) ON DELETE CASCADE,
    doc_type TEXT NOT NULL CHECK (doc_type IN ('rc', 'insurance', 'puc', 'service_bill', 'warranty', 'other')),
    title TEXT NOT NULL,
    doc_number_masked TEXT,
    issue_date TEXT,
    expiry_date TEXT,
    file_id INTEGER REFERENCES uploaded_files(id) ON DELETE SET NULL,
    notes TEXT,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS part_fitments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    part_id INTEGER NOT NULL REFERENCES parts(id) ON DELETE CASCADE,
    vehicle_category TEXT NOT NULL CHECK (vehicle_category IN ('car', 'bike')),
    make TEXT NOT NULL,
    model TEXT NOT NULL,
    variant TEXT,
    year_from INTEGER NOT NULL,
    year_to INTEGER NOT NULL,
    engine_spec TEXT,
    fitment_confidence TEXT NOT NULL DEFAULT 'confirmed_fit' CHECK (fitment_confidence IN ('confirmed_fit', 'possible_match')),
    fitment_notes TEXT
);

CREATE TABLE IF NOT EXISTS part_listings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    part_id INTEGER NOT NULL REFERENCES parts(id) ON DELETE CASCADE,
    seller_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    condition TEXT NOT NULL CHECK (condition IN ('new_oem', 'new_aftermarket', 'refurbished', 'used')),
    price REAL NOT NULL,
    stock_qty INTEGER NOT NULL DEFAULT 1,
    warranty_terms TEXT NOT NULL,
    return_terms TEXT NOT NULL,
    location TEXT NOT NULL,
    image_file_id INTEGER REFERENCES uploaded_files(id) ON DELETE SET NULL,
    is_demo INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'paused', 'archived')),
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS part_availability_alerts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    part_id INTEGER NOT NULL REFERENCES parts(id) ON DELETE CASCADE,
    garage_vehicle_id INTEGER REFERENCES user_garage_vehicles(id) ON DELETE SET NULL,
    active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    UNIQUE(user_id, part_id)
);

CREATE TABLE IF NOT EXISTS part_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    buyer_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    garage_vehicle_id INTEGER REFERENCES user_garage_vehicles(id) ON DELETE SET NULL,
    vehicle_category TEXT NOT NULL CHECK (vehicle_category IN ('car', 'bike')),
    make TEXT NOT NULL,
    model TEXT NOT NULL,
    variant TEXT,
    year INTEGER NOT NULL,
    part_name TEXT NOT NULL,
    part_category TEXT NOT NULL,
    oem_number TEXT,
    condition_pref TEXT NOT NULL DEFAULT 'any' CHECK (condition_pref IN ('any', 'new_oem', 'new_aftermarket', 'refurbished', 'used')),
    quantity INTEGER NOT NULL DEFAULT 1,
    budget_max REAL,
    location TEXT NOT NULL,
    notes TEXT,
    expires_at TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'quoted', 'accepted', 'expired', 'reopened', 'cancelled')),
    reopen_count INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS seller_quotations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    part_request_id INTEGER NOT NULL REFERENCES part_requests(id) ON DELETE CASCADE,
    seller_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    part_listing_id INTEGER REFERENCES part_listings(id) ON DELETE SET NULL,
    unit_price REAL NOT NULL,
    delivery_fee REAL NOT NULL DEFAULT 0,
    condition TEXT NOT NULL CHECK (condition IN ('new_oem', 'new_aftermarket', 'refurbished', 'used')),
    fitment_confidence TEXT NOT NULL DEFAULT 'possible_match' CHECK (fitment_confidence IN ('confirmed_fit', 'possible_match')),
    warranty_terms TEXT NOT NULL,
    delivery_days INTEGER NOT NULL DEFAULT 3,
    notes TEXT,
    status TEXT NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'countered', 'accepted', 'rejected', 'withdrawn')),
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS counter_offers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    quotation_id INTEGER NOT NULL REFERENCES seller_quotations(id) ON DELETE CASCADE,
    sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    sender_role TEXT NOT NULL CHECK (sender_role IN ('buyer', 'seller')),
    proposed_price REAL NOT NULL,
    message TEXT,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_type TEXT NOT NULL CHECK (order_type IN ('inspection', 'part_listing', 'reverse_auction')),
    buyer_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    seller_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    reference_id INTEGER NOT NULL,
    item_summary TEXT NOT NULL,
    subtotal REAL NOT NULL,
    commission_rate REAL NOT NULL DEFAULT 0.0,
    commission_amount REAL NOT NULL DEFAULT 0.0,
    total_amount REAL NOT NULL,
    payment_mode TEXT NOT NULL DEFAULT 'simulated_platform' CHECK (payment_mode IN ('simulated_platform', 'direct_offline')),
    order_status TEXT NOT NULL DEFAULT 'created_simulated' CHECK (order_status IN (
        'created_simulated', 'confirmed_simulated', 'completed_simulated', 'cancelled'
    )),
    is_simulated INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS payment_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    payer_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    amount REAL NOT NULL,
    method TEXT NOT NULL CHECK (method IN ('simulated_upi', 'simulated_card', 'simulated_netbanking', 'direct_agreed')),
    status TEXT NOT NULL DEFAULT 'simulated_pending' CHECK (status IN ('simulated_pending', 'simulated_paid', 'simulated_refunded')),
    simulated_ref TEXT NOT NULL,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS commission_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    payee_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    gross_amount REAL NOT NULL,
    commission_rate REAL NOT NULL,
    commission_amount REAL NOT NULL,
    net_amount REAL NOT NULL,
    settlement_status TEXT NOT NULL DEFAULT 'simulated_pending' CHECK (settlement_status IN ('simulated_pending', 'simulated_settled')),
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS platform_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    description TEXT,
    updated_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS conversations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    context_type TEXT NOT NULL CHECK (context_type IN ('listing', 'inspection', 'part_request', 'part_listing', 'general')),
    context_id INTEGER,
    participant_a_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    participant_b_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'blocked', 'archived')),
    blocked_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    conversation_id INTEGER NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
    sender_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    body TEXT NOT NULL,
    attachment_file_id INTEGER REFERENCES uploaded_files(id) ON DELETE SET NULL,
    is_simulated_call_event INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reviewer_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    target_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    order_id INTEGER REFERENCES orders(id) ON DELETE SET NULL,
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    accuracy_score INTEGER NOT NULL DEFAULT 5 CHECK (accuracy_score BETWEEN 1 AND 5),
    delivery_score INTEGER NOT NULL DEFAULT 5 CHECK (delivery_score BETWEEN 1 AND 5),
    comment TEXT,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS complaints (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    target_type TEXT NOT NULL CHECK (target_type IN ('user', 'listing', 'conversation', 'order', 'inspection')),
    target_id INTEGER NOT NULL,
    reason TEXT NOT NULL,
    details TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'under_review', 'resolved', 'dismissed')),
    resolution_notes TEXT,
    resolved_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    link_path TEXT,
    is_read INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS audit_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    actor_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    actor_role TEXT,
    action TEXT NOT NULL,
    target_type TEXT NOT NULL,
    target_id INTEGER,
    metadata_json TEXT,
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS status_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    entity_type TEXT NOT NULL,
    entity_id INTEGER NOT NULL,
    old_status TEXT,
    new_status TEXT NOT NULL,
    changed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    note TEXT,
    created_at TEXT NOT NULL
);

-- Indexes for common query paths
CREATE INDEX IF NOT EXISTS idx_user_roles_user ON user_roles(user_id);
CREATE INDEX IF NOT EXISTS idx_verifications_user ON verification_records(user_id, status);
CREATE INDEX IF NOT EXISTS idx_vehicles_lookup ON vehicles(category, make, model, year);
CREATE INDEX IF NOT EXISTS idx_listings_state_cat ON vehicle_listings(listing_state, seller_id);
CREATE INDEX IF NOT EXISTS idx_listing_media_listing ON listing_media(listing_id);
CREATE INDEX IF NOT EXISTS idx_inspections_customer ON inspection_bookings(customer_id, status);
CREATE INDEX IF NOT EXISTS idx_assignments_assignee ON inspection_assignments(assignee_user_id, acceptance_state);
CREATE INDEX IF NOT EXISTS idx_checklist_booking ON checklist_items(booking_id);
CREATE INDEX IF NOT EXISTS idx_garage_owner ON user_garage_vehicles(owner_id);
CREATE INDEX IF NOT EXISTS idx_service_garage ON service_records(garage_vehicle_id, service_date);
CREATE INDEX IF NOT EXISTS idx_reminders_garage ON maintenance_reminders(garage_vehicle_id, status);
CREATE INDEX IF NOT EXISTS idx_expenses_garage ON expense_records(garage_vehicle_id, expense_date);
CREATE INDEX IF NOT EXISTS idx_docs_garage ON vehicle_documents(garage_vehicle_id, expiry_date);
CREATE INDEX IF NOT EXISTS idx_part_fitments_lookup ON part_fitments(vehicle_category, make, model, year_from, year_to);
CREATE INDEX IF NOT EXISTS idx_part_listings_part ON part_listings(part_id, status);
CREATE INDEX IF NOT EXISTS idx_part_requests_status ON part_requests(status, expires_at);
CREATE INDEX IF NOT EXISTS idx_quotations_req ON seller_quotations(part_request_id, seller_id);
CREATE INDEX IF NOT EXISTS idx_orders_buyer_seller ON orders(buyer_id, seller_id, order_type);
CREATE INDEX IF NOT EXISTS idx_messages_conv ON messages(conversation_id, created_at);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id, is_read);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON audit_logs(created_at);
CREATE INDEX IF NOT EXISTS idx_status_history_entity ON status_history(entity_type, entity_id);
