-- ==============================================================================
-- Migration 003: Analytics Views and Search Helper Functions
-- Project: Medtech Omne - AI-Powered Pharmacy Management System
-- Database: Supabase PostgreSQL
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. Helper Function: search_medicines(search_term)
-- Matches medicines by commercial name, brand, generic name, or active salt composition
-- Allows searches like "Paracetamol" to return "Dolo 650", "Crocin 650", "Combiflam", etc.
-- ------------------------------------------------------------------------------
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

-- ------------------------------------------------------------------------------
-- 2. View: v_inventory_overview
-- Aggregate view providing real-time stock levels, expiring batch alerts, and valuation
-- ------------------------------------------------------------------------------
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

-- ------------------------------------------------------------------------------
-- 3. View: v_fefo_dispensing_queue
-- Batches prioritized for dispensing by earliest expiry date first
-- ------------------------------------------------------------------------------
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

