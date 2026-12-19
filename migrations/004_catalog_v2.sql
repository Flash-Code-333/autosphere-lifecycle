-- 004_catalog_v2.sql (SQLite)
-- Structured catalog tables for 15 bike brands x 5 models (75 bikes) and 5 parts companies x 8+ products (40+ parts).

CREATE TABLE IF NOT EXISTS bike_brands (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    logo_image TEXT,
    description TEXT,
    is_active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS bike_models (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    brand_id INTEGER NOT NULL REFERENCES bike_brands(id) ON DELETE CASCADE,
    model_name TEXT NOT NULL,
    variant TEXT,
    engine_capacity TEXT,
    category TEXT NOT NULL DEFAULT 'motorcycle',
    specifications TEXT,
    status TEXT NOT NULL DEFAULT 'active',
    image_path TEXT NOT NULL UNIQUE,
    image_width INTEGER NOT NULL DEFAULT 0,
    image_height INTEGER NOT NULL DEFAULT 0,
    has_transparency INTEGER NOT NULL DEFAULT 0,
    is_active INTEGER NOT NULL DEFAULT 1,
    UNIQUE(brand_id, model_name)
);

CREATE TABLE IF NOT EXISTS parts_companies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    company_name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    description TEXT NOT NULL,
    specialization TEXT NOT NULL,
    address TEXT NOT NULL,
    contact TEXT NOT NULL,
    logo_path TEXT NOT NULL UNIQUE,
    is_active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS parts_products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company_id INTEGER NOT NULL REFERENCES parts_companies(id) ON DELETE CASCADE,
    product_name TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT,
    vehicle_type TEXT NOT NULL DEFAULT 'Bike',
    compatible_brand TEXT,
    compatible_model TEXT,
    product_type TEXT NOT NULL DEFAULT 'Aftermarket',
    price REAL NOT NULL,
    stock_quantity INTEGER NOT NULL DEFAULT 0,
    image_path TEXT NOT NULL UNIQUE,
    is_active INTEGER NOT NULL DEFAULT 1,
    UNIQUE(company_id, product_name)
);

CREATE INDEX IF NOT EXISTS idx_bike_models_brand ON bike_models(brand_id, is_active);
CREATE INDEX IF NOT EXISTS idx_parts_products_company ON parts_products(company_id, category);
