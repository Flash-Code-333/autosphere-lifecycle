-- 003_parts_company_profiles.sql
-- Additive table for parts supplier/company profiles, branding, and marketplace metadata.

CREATE TABLE IF NOT EXISTS parts_company_profiles (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    company_name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    specialization TEXT NOT NULL,
    description TEXT NOT NULL,
    logo_file_id INTEGER REFERENCES uploaded_files(id) ON DELETE SET NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    contact_email TEXT NOT NULL,
    contact_phone_masked TEXT NOT NULL,
    gstin_ref TEXT,
    categories_json TEXT NOT NULL DEFAULT '[]',
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
    rating_avg REAL NOT NULL DEFAULT 0.0,
    rating_count INTEGER NOT NULL DEFAULT 0,
    is_demo INTEGER NOT NULL DEFAULT 1 CHECK (is_demo IN (0, 1)),
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_parts_company_profiles_status
    ON parts_company_profiles(status, city);
