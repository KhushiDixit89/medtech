-- ==============================================================================
-- Migration 002: Indexes, Foreign Key Performance & Trigram Search Engine
-- Project: Medtech Omne - AI-Powered Pharmacy Management System
-- Database: Supabase PostgreSQL
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. Foreign Key Performance Indexes
-- ------------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_batches_medicine_id ON batches(medicine_id);
CREATE INDEX IF NOT EXISTS idx_prescription_items_prescription_id ON prescription_items(prescription_id);
CREATE INDEX IF NOT EXISTS idx_prescription_items_medicine_id ON prescription_items(medicine_id);
CREATE INDEX IF NOT EXISTS idx_bill_items_bill_id ON bill_items(bill_id);
CREATE INDEX IF NOT EXISTS idx_bill_items_medicine_id ON bill_items(medicine_id);
CREATE INDEX IF NOT EXISTS idx_bill_items_batch_id ON bill_items(batch_id);
CREATE INDEX IF NOT EXISTS idx_stock_movements_medicine_id ON stock_movements(medicine_id);
CREATE INDEX IF NOT EXISTS idx_stock_movements_batch_id ON stock_movements(batch_id);

-- ------------------------------------------------------------------------------
-- 2. Operational & Expiry Tracking (FEFO) Indexes
-- ------------------------------------------------------------------------------
-- Composite index for fast FEFO querying and expiry threshold lookups
CREATE INDEX IF NOT EXISTS idx_batches_expiry_quantity ON batches(expiry_date ASC, quantity DESC);
CREATE INDEX IF NOT EXISTS idx_batches_batch_number ON batches(batch_number);

-- Indexes for status filtering and timeline sorting
CREATE INDEX IF NOT EXISTS idx_prescriptions_status_created ON prescriptions(extraction_status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_prescription_items_pharmacist_status ON prescription_items(pharmacist_status);
CREATE INDEX IF NOT EXISTS idx_bills_created ON bills(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_stock_movements_created ON stock_movements(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_medicines_category ON medicines(category);

-- ------------------------------------------------------------------------------
-- 3. Search Engine: Salt Composition & Multi-Attribute Trigram Indexes
-- Supports Requirement 7: Searching for "Paracetamol" finds Dolo 650, Crocin, Calpol, etc.
-- ------------------------------------------------------------------------------

-- Trigram GIN indexes for fuzzy and substring matching (% operator and ILIKE)
CREATE INDEX IF NOT EXISTS idx_medicines_salt_trgm ON medicines USING gin (salt_composition gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_medicines_generic_trgm ON medicines USING gin (generic_name gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_medicines_brand_trgm ON medicines USING gin (brand_name gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_medicines_name_trgm ON medicines USING gin (medicine_name gin_trgm_ops);

-- Add generated full-text search vector combining all identity fields
ALTER TABLE medicines ADD COLUMN IF NOT EXISTS search_vector tsvector
GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce(medicine_name, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(brand_name, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(generic_name, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(salt_composition, '')), 'A')
) STORED;

CREATE INDEX IF NOT EXISTS idx_medicines_search_vector ON medicines USING gin (search_vector);

