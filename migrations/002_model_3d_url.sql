-- 002_model_3d_url.sql
-- Add optional 3D model URL column to vehicles for interactive ModelViewer stage.
ALTER TABLE vehicles ADD COLUMN model_3d_url TEXT;
