-- Performance indexes for hot marketplace, inspection, and dashboard queries
CREATE INDEX IF NOT EXISTS idx_vl_state_featured_created ON vehicle_listings(listing_state, featured DESC, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_vl_seller_id ON vehicle_listings(seller_id);
CREATE INDEX IF NOT EXISTS idx_vl_vehicle_id ON vehicle_listings(vehicle_id);
CREATE INDEX IF NOT EXISTS idx_vehicles_cat_make_model ON vehicles(category, make, model);
CREATE INDEX IF NOT EXISTS idx_listing_media_lookup ON listing_media(listing_id, is_private_doc, is_primary);
CREATE INDEX IF NOT EXISTS idx_ib_listing_id ON inspection_bookings(listing_id);
CREATE INDEX IF NOT EXISTS idx_ib_customer_id ON inspection_bookings(customer_id);
CREATE INDEX IF NOT EXISTS idx_ir_booking_status ON inspection_reports(booking_id, review_status);
CREATE INDEX IF NOT EXISTS idx_vr_user_status ON verification_records(user_id, status);
CREATE INDEX IF NOT EXISTS idx_orders_seller_status ON orders(seller_id, order_status);
CREATE INDEX IF NOT EXISTS idx_orders_buyer_id ON orders(buyer_id);
CREATE INDEX IF NOT EXISTS idx_reviews_target_user ON reviews(target_user_id);
CREATE INDEX IF NOT EXISTS idx_user_roles_user_id ON user_roles(user_id);
