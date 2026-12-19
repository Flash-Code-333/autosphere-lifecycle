-- 005_normalized_catalog.sql (SQLite)
-- Normalized relational catalog:
-- brands, motorcycle_models, suppliers, part_categories, spare_parts,
-- motorcycle_part_compatibility, motorcycle_images, part_images.

CREATE TABLE IF NOT EXISTS brands (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    country TEXT,
    description TEXT,
    logo_path TEXT
);

CREATE TABLE IF NOT EXISTS motorcycle_models (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    brand_id INTEGER NOT NULL REFERENCES brands(id) ON DELETE CASCADE,
    brand_name TEXT NOT NULL,
    model_name TEXT NOT NULL,
    manufacturing_year INTEGER NOT NULL,
    engine_cc REAL NOT NULL,
    engine_type TEXT NOT NULL,
    max_power TEXT NOT NULL,
    max_torque TEXT NOT NULL,
    mileage TEXT,
    fuel_tank_capacity TEXT,
    transmission TEXT NOT NULL,
    bike_category TEXT NOT NULL,
    ex_showroom_price REAL NOT NULL,
    description TEXT NOT NULL,
    specifications_json TEXT NOT NULL DEFAULT '{}',
    main_image TEXT,
    image_status TEXT NOT NULL DEFAULT 'missing' CHECK (image_status IN ('verified', 'missing')),
    UNIQUE(brand_id, model_name)
);

CREATE TABLE IF NOT EXISTS suppliers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company_name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    company_logo TEXT,
    description TEXT NOT NULL,
    location TEXT NOT NULL,
    website TEXT NOT NULL,
    contact_info TEXT NOT NULL,
    parts_supplied_json TEXT NOT NULL DEFAULT '[]',
    brand_compatibility_json TEXT NOT NULL DEFAULT '[]'
);

CREATE TABLE IF NOT EXISTS part_categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    description TEXT
);

CREATE TABLE IF NOT EXISTS spare_parts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    part_name TEXT NOT NULL,
    category_id INTEGER NOT NULL REFERENCES part_categories(id) ON DELETE RESTRICT,
    supplier_id INTEGER NOT NULL REFERENCES suppliers(id) ON DELETE CASCADE,
    manufacturer TEXT NOT NULL,
    part_number TEXT UNIQUE,
    price REAL NOT NULL,
    stock_quantity INTEGER NOT NULL DEFAULT 0,
    description TEXT NOT NULL,
    specifications_json TEXT NOT NULL DEFAULT '{}',
    image_path TEXT,
    image_status TEXT NOT NULL DEFAULT 'missing' CHECK (image_status IN ('verified', 'missing'))
);

CREATE TABLE IF NOT EXISTS motorcycle_part_compatibility (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    motorcycle_model_id INTEGER NOT NULL REFERENCES motorcycle_models(id) ON DELETE CASCADE,
    spare_part_id INTEGER NOT NULL REFERENCES spare_parts(id) ON DELETE CASCADE,
    fitment_confidence TEXT NOT NULL DEFAULT 'confirmed_fit' CHECK (fitment_confidence IN ('confirmed_fit', 'possible_match')),
    notes TEXT,
    UNIQUE(motorcycle_model_id, spare_part_id)
);

CREATE TABLE IF NOT EXISTS motorcycle_images (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    motorcycle_model_id INTEGER NOT NULL REFERENCES motorcycle_models(id) ON DELETE CASCADE,
    image_path TEXT NOT NULL UNIQUE,
    is_primary INTEGER NOT NULL DEFAULT 0,
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS part_images (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    spare_part_id INTEGER NOT NULL REFERENCES spare_parts(id) ON DELETE CASCADE,
    image_path TEXT NOT NULL UNIQUE,
    is_primary INTEGER NOT NULL DEFAULT 0,
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_mc_models_brand ON motorcycle_models(brand_id, bike_category);
CREATE INDEX IF NOT EXISTS idx_mc_models_name ON motorcycle_models(brand_name, model_name);
CREATE INDEX IF NOT EXISTS idx_spare_parts_cat_sup ON spare_parts(category_id, supplier_id);
CREATE INDEX IF NOT EXISTS idx_mc_compat_part ON motorcycle_part_compatibility(spare_part_id);
CREATE INDEX IF NOT EXISTS idx_mc_compat_model ON motorcycle_part_compatibility(motorcycle_model_id);
