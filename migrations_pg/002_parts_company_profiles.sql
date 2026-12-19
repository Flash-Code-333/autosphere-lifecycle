-- 002_parts_company_profiles.sql (PostgreSQL)
-- Additive table for parts supplier/company profiles, branding, and marketplace metadata.

CREATE TABLE IF NOT EXISTS public.parts_company_profiles (
    user_id BIGINT PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
    company_name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    specialization TEXT NOT NULL,
    description TEXT NOT NULL,
    logo_file_id BIGINT REFERENCES public.uploaded_files(id) ON DELETE SET NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    contact_email TEXT NOT NULL,
    contact_phone_masked TEXT NOT NULL,
    gstin_ref TEXT,
    categories_json TEXT NOT NULL DEFAULT '[]',
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
    rating_avg NUMERIC(3,2) NOT NULL DEFAULT 0.0,
    rating_count INTEGER NOT NULL DEFAULT 0,
    is_demo INTEGER NOT NULL DEFAULT 1 CHECK (is_demo IN (0, 1)),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_parts_company_profiles_status
    ON public.parts_company_profiles(status, city);

ALTER TABLE public.parts_company_profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read active parts company profiles"
    ON public.parts_company_profiles;

CREATE POLICY "Public can read active parts company profiles"
    ON public.parts_company_profiles
    FOR SELECT
    TO anon, authenticated
    USING (status = 'active');

GRANT SELECT ON public.parts_company_profiles TO anon, authenticated;
