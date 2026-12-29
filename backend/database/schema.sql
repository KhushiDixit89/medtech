-- ==============================================================================
-- Medtech Omne - Complete Consolidated Supabase Schema
-- Includes Tables, Constraints, Foreign Keys, Trigram Search & Views
-- Paste directly into the Supabase SQL Editor for 1-click execution.
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- 2. CORE RELATIONAL TABLES

-- Table A: medicines
CREATE TABLE IF NOT EXISTS medicines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    medicine_name VARCHAR(255) NOT NULL UNIQUE,
    brand_name VARCHAR(255),
    generic_name VARCHAR(255) NOT NULL,
    salt_composition TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    manufacturer VARCHAR(255) NOT NULL,
    unit VARCHAR(50) NOT NULL DEFAULT 'strip',
    min_stock_level INTEGER NOT NULL DEFAULT 10 CHECK (min_stock_level >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Table B: batches
CREATE TABLE IF NOT EXISTS batches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    medicine_id UUID NOT NULL REFERENCES medicines(id) ON DELETE CASCADE,
    batch_number VARCHAR(100) NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 0 CHECK (quantity >= 0),
    purchase_price NUMERIC(10, 2) NOT NULL CHECK (purchase_price >= 0),
    selling_price NUMERIC(10, 2) NOT NULL CHECK (selling_price >= 0),
    manufacturing_date DATE NOT NULL,
    expiry_date DATE NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    CONSTRAINT uq_medicine_batch UNIQUE (medicine_id, batch_number),
    CONSTRAINT chk_batch_dates CHECK (expiry_date > manufacturing_date)
);

-- Table C: prescriptions
CREATE TABLE IF NOT EXISTS prescriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    image_url TEXT NOT NULL,
    extraction_status VARCHAR(50) NOT NULL DEFAULT 'pending' 
        CHECK (extraction_status IN ('pending', 'processing', 'completed', 'failed')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Table D: prescription_items
CREATE TABLE IF NOT EXISTS prescription_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    prescription_id UUID NOT NULL REFERENCES prescriptions(id) ON DELETE CASCADE,
    medicine_id UUID REFERENCES medicines(id) ON DELETE SET NULL,
    extracted_name VARCHAR(255) NOT NULL,
    extracted_dosage VARCHAR(100),
    extracted_quantity INTEGER CHECK (extracted_quantity IS NULL OR extracted_quantity > 0),
    confidence_score NUMERIC(5, 4) CHECK (confidence_score IS NULL OR (confidence_score >= 0.0 AND confidence_score <= 1.0)),
    pharmacist_status VARCHAR(50) NOT NULL DEFAULT 'pending' 
        CHECK (pharmacist_status IN ('pending', 'verified', 'rejected', 'substituted')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Table E: bills
CREATE TABLE IF NOT EXISTS bills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    bill_number VARCHAR(100) NOT NULL UNIQUE,
    total_amount NUMERIC(12, 2) NOT NULL DEFAULT 0.00 CHECK (total_amount >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Table F: bill_items
CREATE TABLE IF NOT EXISTS bill_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    bill_id UUID NOT NULL REFERENCES bills(id) ON DELETE CASCADE,
    medicine_id UUID NOT NULL REFERENCES medicines(id) ON DELETE RESTRICT,
    batch_id UUID NOT NULL REFERENCES batches(id) ON DELETE RESTRICT,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price NUMERIC(10, 2) NOT NULL CHECK (unit_price >= 0),
    subtotal NUMERIC(10, 2) NOT NULL CHECK (subtotal >= 0)
);

-- Table G: stock_movements
CREATE TABLE IF NOT EXISTS stock_movements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    medicine_id UUID NOT NULL REFERENCES medicines(id) ON DELETE CASCADE,
    batch_id UUID REFERENCES batches(id) ON DELETE SET NULL,
    movement_type VARCHAR(50) NOT NULL 
        CHECK (movement_type IN ('purchase', 'sale', 'adjustment', 'expired_disposal', 'return')),
    quantity INTEGER NOT NULL,
    reference_id VARCHAR(100),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 3. INDEXES & FOREIGN KEYS
CREATE INDEX IF NOT EXISTS idx_batches_medicine_id ON batches(medicine_id);
CREATE INDEX IF NOT EXISTS idx_batches_expiry_quantity ON batches(expiry_date ASC, quantity DESC);
CREATE INDEX IF NOT EXISTS idx_batches_batch_number ON batches(batch_number);

CREATE INDEX IF NOT EXISTS idx_prescription_items_prescription_id ON prescription_items(prescription_id);
CREATE INDEX IF NOT EXISTS idx_prescription_items_medicine_id ON prescription_items(medicine_id);
CREATE INDEX IF NOT EXISTS idx_prescription_items_pharmacist_status ON prescription_items(pharmacist_status);
CREATE INDEX IF NOT EXISTS idx_prescriptions_status_created ON prescriptions(extraction_status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_bill_items_bill_id ON bill_items(bill_id);
CREATE INDEX IF NOT EXISTS idx_bill_items_medicine_id ON bill_items(medicine_id);
CREATE INDEX IF NOT EXISTS idx_bill_items_batch_id ON bill_items(batch_id);
CREATE INDEX IF NOT EXISTS idx_bills_created ON bills(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_stock_movements_medicine_id ON stock_movements(medicine_id);
CREATE INDEX IF NOT EXISTS idx_stock_movements_batch_id ON stock_movements(batch_id);
CREATE INDEX IF NOT EXISTS idx_stock_movements_created ON stock_movements(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_medicines_category ON medicines(category);

-- 4. TRIGRAM & FULL-TEXT SEARCH
CREATE INDEX IF NOT EXISTS idx_medicines_salt_trgm ON medicines USING gin (salt_composition gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_medicines_generic_trgm ON medicines USING gin (generic_name gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_medicines_brand_trgm ON medicines USING gin (brand_name gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_medicines_name_trgm ON medicines USING gin (medicine_name gin_trgm_ops);

ALTER TABLE medicines ADD COLUMN IF NOT EXISTS search_vector tsvector
GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce(medicine_name, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(brand_name, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(generic_name, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(salt_composition, '')), 'A')
) STORED;

CREATE INDEX IF NOT EXISTS idx_medicines_search_vector ON medicines USING gin (search_vector);

-- 5. VIEWS & FUNCTIONS
CREATE OR REPLACE FUNCTION search_medicines(search_term TEXT)
RETURNS TABLE (
    id UUID,
    medicine_name VARCHAR(255),
    brand_name VARCHAR(255),
    generic_name VARCHAR(255),
    salt_composition TEXT,
    category VARCHAR(100),
    manufacturer VARCHAR(255),
    unit VARCHAR(50),
    min_stock_level INTEGER,
    total_stock BIGINT,
    match_source TEXT,
    relevance_score REAL
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    RETURN QUERY
    SELECT 
        m.id,
        m.medicine_name,
        m.brand_name,
        m.generic_name,
        m.salt_composition,
        m.category,
        m.manufacturer,
        m.unit,
        m.min_stock_level,
        COALESCE(SUM(b.quantity), 0)::BIGINT AS total_stock,
        CASE 
            WHEN m.salt_composition ILIKE '%' || search_term || '%' THEN 'salt_composition'
            WHEN m.generic_name ILIKE '%' || search_term || '%' THEN 'generic_name'
            WHEN m.brand_name ILIKE '%' || search_term || '%' THEN 'brand_name'
            ELSE 'medicine_name'
        END AS match_source,
        GREATEST(
            similarity(m.salt_composition, search_term) * 1.2,
            similarity(m.generic_name, search_term) * 1.1,
            similarity(m.medicine_name, search_term),
            similarity(COALESCE(m.brand_name, ''), search_term),
            ts_rank_cd(m.search_vector, plainto_tsquery('english', search_term))
        )::REAL AS relevance_score
    FROM medicines m
    LEFT JOIN batches b ON m.id = b.medicine_id AND b.expiry_date >= CURRENT_DATE
    WHERE 
        m.salt_composition ILIKE '%' || search_term || '%'
        OR m.generic_name ILIKE '%' || search_term || '%'
        OR m.medicine_name ILIKE '%' || search_term || '%'
        OR (m.brand_name IS NOT NULL AND m.brand_name ILIKE '%' || search_term || '%')
        OR m.search_vector @@ plainto_tsquery('english', search_term)
    GROUP BY m.id
    ORDER BY relevance_score DESC, total_stock DESC;
END;
$$;

CREATE OR REPLACE VIEW v_inventory_overview AS
SELECT 
    m.id AS medicine_id,
    m.medicine_name,
    m.brand_name,
    m.generic_name,
    m.salt_composition,
    m.category,
    m.manufacturer,
    m.unit,
    m.min_stock_level,
    COALESCE(SUM(b.quantity), 0)::INTEGER AS current_stock,
    COUNT(b.id)::INTEGER AS total_batches,
    COUNT(b.id) FILTER (WHERE b.expiry_date < CURRENT_DATE)::INTEGER AS expired_batches_count,
    COUNT(b.id) FILTER (WHERE b.expiry_date >= CURRENT_DATE AND b.expiry_date <= CURRENT_DATE + INTERVAL '30 days')::INTEGER AS expiring_30d_count,
    COUNT(b.id) FILTER (WHERE b.expiry_date > CURRENT_DATE + INTERVAL '30 days' AND b.expiry_date <= CURRENT_DATE + INTERVAL '60 days')::INTEGER AS expiring_60d_count,
    COUNT(b.id) FILTER (WHERE b.expiry_date > CURRENT_DATE + INTERVAL '60 days')::INTEGER AS healthy_batches_count,
    COALESCE(SUM(b.quantity * b.purchase_price), 0.00)::NUMERIC(12, 2) AS inventory_valuation,
    CASE 
        WHEN COALESCE(SUM(b.quantity), 0) = 0 THEN 'out_of_stock'
        WHEN COALESCE(SUM(b.quantity), 0) <= m.min_stock_level THEN 'low_stock'
        ELSE 'in_stock'
    END AS stock_status
FROM medicines m
LEFT JOIN batches b ON m.id = b.medicine_id
GROUP BY m.id;

CREATE OR REPLACE VIEW v_fefo_dispensing_queue AS
SELECT 
    b.id AS batch_id,
    m.id AS medicine_id,
    m.medicine_name,
    m.generic_name,
    m.salt_composition,
    b.batch_number,
    b.quantity,
    b.selling_price,
    b.manufacturing_date,
    b.expiry_date,
    (b.expiry_date - CURRENT_DATE) AS days_until_expiry,
    CASE 
        WHEN b.expiry_date < CURRENT_DATE THEN 'expired'
        WHEN b.expiry_date <= CURRENT_DATE + INTERVAL '30 days' THEN 'critical_30d'
        WHEN b.expiry_date <= CURRENT_DATE + INTERVAL '60 days' THEN 'expiring_60d'
        ELSE 'safe'
    END AS expiry_risk_tier
FROM batches b
JOIN medicines m ON b.medicine_id = m.id
WHERE b.quantity > 0
ORDER BY b.expiry_date ASC, b.quantity ASC;

