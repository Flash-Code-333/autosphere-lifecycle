-- Additional indexes for motorcycle images and spare parts lookup
CREATE INDEX IF NOT EXISTS idx_mc_images_model_primary ON motorcycle_images(motorcycle_model_id, is_primary);
CREATE INDEX IF NOT EXISTS idx_part_listings_part_status ON part_listings(part_id, status);
CREATE INDEX IF NOT EXISTS idx_part_fitments_part_id ON part_fitments(part_id);
CREATE INDEX IF NOT EXISTS idx_part_fitments_make_model ON part_fitments(make, model);
