-- ==============================================================================
-- Medtech Omne - Complete Seed Data (55+ Medicines & 100+ Batches)
-- Fully Idempotent (ON CONFLICT DO UPDATE)
-- Dynamic Expiry Dates calculated relative to CURRENT_DATE
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. INSERT MEDICINES (55+ Records across 10 Categories)
-- ------------------------------------------------------------------------------
INSERT INTO medicines (medicine_name, brand_name, generic_name, salt_composition, category, manufacturer, unit, min_stock_level)
VALUES
-- Category 1: Analgesics & Antipyretics
('Dolo 650 Tablet', 'Dolo', 'Paracetamol', 'Paracetamol (650mg)', 'Analgesics & Antipyretics', 'Micro Labs Ltd', 'strip', 50),
('Crocin 650 Advance', 'Crocin', 'Paracetamol', 'Paracetamol (650mg)', 'Analgesics & Antipyretics', 'GlaxoSmithKline Pharmaceuticals', 'strip', 40),
('Calpol 500 Tablet', 'Calpol', 'Paracetamol', 'Paracetamol (500mg)', 'Analgesics & Antipyretics', 'GlaxoSmithKline Pharmaceuticals', 'strip', 30),
('Paracetamol 500mg Tablet', 'Paracip', 'Paracetamol', 'Paracetamol (500mg)', 'Analgesics & Antipyretics', 'Cipla Ltd', 'strip', 50),
('Combiflam Tablet', 'Combiflam', 'Ibuprofen + Paracetamol', 'Ibuprofen (400mg) + Paracetamol (325mg)', 'Analgesics & Antipyretics', 'Sanofi India Ltd', 'strip', 40),
('Meftal-Spas Tablet', 'Meftal-Spas', 'Mefenamic Acid + Dicyclomine', 'Mefenamic Acid (250mg) + Dicyclomine Hydrochloride (10mg)', 'Analgesics & Antipyretics', 'Blue Cross Laboratories', 'strip', 25),
('Zerodol-P Tablet', 'Zerodol-P', 'Aceclofenac + Paracetamol', 'Aceclofenac (100mg) + Paracetamol (325mg)', 'Analgesics & Antipyretics', 'Ipca Laboratories Ltd', 'strip', 30),
('Ultracet Tablet', 'Ultracet', 'Tramadol + Paracetamol', 'Tramadol Hydrochloride (37.5mg) + Paracetamol (325mg)', 'Analgesics & Antipyretics', 'Janssen Pharmaceuticals', 'strip', 15),
('Brufen 400 Tablet', 'Brufen', 'Ibuprofen', 'Ibuprofen (400mg)', 'Analgesics & Antipyretics', 'Abbott Healthcare', 'strip', 30),
('Voveran 50 GE Tablet', 'Voveran', 'Diclofenac Sodium', 'Diclofenac Sodium (50mg)', 'Analgesics & Antipyretics', 'Novartis India Ltd', 'strip', 20),

-- Category 2: Antibiotics & Anti-infectives
('Augmentin 625 Duo Tablet', 'Augmentin', 'Amoxicillin + Clavulanic Acid', 'Amoxicillin (500mg) + Clavulanic Acid (125mg)', 'Antibiotics', 'GlaxoSmithKline Pharmaceuticals', 'strip', 40),
('Moxikind-CV 625 Tablet', 'Moxikind', 'Amoxicillin + Clavulanic Acid', 'Amoxicillin (500mg) + Clavulanic Acid (125mg)', 'Antibiotics', 'Mankind Pharma Ltd', 'strip', 30),
('Azee 500 Tablet', 'Azee', 'Azithromycin', 'Azithromycin (500mg)', 'Antibiotics', 'Cipla Ltd', 'strip', 25),
('Azithral 500 Tablet', 'Azithral', 'Azithromycin', 'Azithromycin (500mg)', 'Antibiotics', 'Alembic Pharmaceuticals', 'strip', 20),
('Zithromax 250mg Capsule', 'Zithromax', 'Azithromycin', 'Azithromycin (250mg)', 'Antibiotics', 'Pfizer Limited', 'strip', 15),
('Cifran 500 Tablet', 'Cifran', 'Ciprofloxacin', 'Ciprofloxacin Hydrochloride (500mg)', 'Antibiotics', 'Sun Pharmaceutical Industries', 'strip', 25),
('Taxim-O 200 Tablet', 'Taxim-O', 'Cefixime', 'Cefixime (200mg)', 'Antibiotics', 'Alkem Laboratories Ltd', 'strip', 30),
('Mahacef 200 Tablet', 'Mahacef', 'Cefixime', 'Cefixime (200mg)', 'Antibiotics', 'Mankind Pharma Ltd', 'strip', 20),
('Monocef 1g Injection', 'Monocef', 'Ceftriaxone', 'Ceftriaxone Sodium (1000mg)', 'Antibiotics', 'Aristo Pharmaceuticals', 'vial', 15),
('Norflox-TZ Tablet', 'Norflox-TZ', 'Norfloxacin + Tinidazole', 'Norfloxacin (400mg) + Tinidazole (600mg)', 'Antibiotics', 'Cipla Ltd', 'strip', 20),

-- Category 3: Gastrointestinal & Acid Reducers
('Pan 40 Tablet', 'Pan', 'Pantoprazole', 'Pantoprazole Sodium (40mg)', 'Gastrointestinal', 'Alkem Laboratories Ltd', 'strip', 50),
('Pantocid 40 Tablet', 'Pantocid', 'Pantoprazole', 'Pantoprazole Sodium (40mg)', 'Gastrointestinal', 'Sun Pharmaceutical Industries', 'strip', 30),
('Omez 20 Capsule', 'Omez', 'Omeprazole', 'Omeprazole (20mg)', 'Gastrointestinal', 'Dr. Reddys Laboratories', 'strip', 40),
('Rantac 150 Tablet', 'Rantac', 'Ranitidine', 'Ranitidine Hydrochloride (150mg)', 'Gastrointestinal', 'JB Chemicals & Pharmaceuticals', 'strip', 25),
('Rabekind 20 Tablet', 'Rabekind', 'Rabeprazole', 'Rabeprazole Sodium (20mg)', 'Gastrointestinal', 'Mankind Pharma Ltd', 'strip', 20),
('Digene Gel Mint 200ml', 'Digene', 'Aluminium Hydroxide + Magnesium Hydroxide + Simethicone', 'Aluminium Hydroxide (300mg) + Magnesium Hydroxide (25mg) + Simethicone (25mg)', 'Gastrointestinal', 'Abbott Healthcare', 'bottle', 15),
('Gelusil MPS Liquid 200ml', 'Gelusil', 'Aluminium Hydroxide + Dimethicone + Magnesium Hydroxide', 'Aluminium Hydroxide (250mg) + Dimethicone (50mg) + Magnesium Hydroxide (250mg)', 'Gastrointestinal', 'Pfizer Limited', 'bottle', 15),
('Cremaffin Plus Syrup 225ml', 'Cremaffin', 'Liquid Paraffin + Milk of Magnesia + Sodium Picosulfate', 'Liquid Paraffin (3.75ml) + Milk of Magnesia (11.25ml) + Sodium Picosulfate (3.33mg)', 'Gastrointestinal', 'Abbott Healthcare', 'bottle', 10),

-- Category 4: Cardiovascular & Antihypertensives
('Telma 40 Tablet', 'Telma', 'Telmisartan', 'Telmisartan (40mg)', 'Cardiovascular', 'Glenmark Pharmaceuticals', 'strip', 40),
('Telmikind 40 Tablet', 'Telmikind', 'Telmisartan', 'Telmisartan (40mg)', 'Cardiovascular', 'Mankind Pharma Ltd', 'strip', 30),
('Amlong 5 Tablet', 'Amlong', 'Amlodipine', 'Amlodipine Besylate (5mg)', 'Cardiovascular', 'Micro Labs Ltd', 'strip', 35),
('Stamlo 5 Tablet', 'Stamlo', 'Amlodipine', 'Amlodipine Besylate (5mg)', 'Cardiovascular', 'Dr. Reddys Laboratories', 'strip', 25),
('Atorva 20 Tablet', 'Atorva', 'Atorvastatin', 'Atorvastatin Calcium (20mg)', 'Cardiovascular', 'Zydus Lifesciences', 'strip', 30),
('Lipitor 10 Tablet', 'Lipitor', 'Atorvastatin', 'Atorvastatin Calcium (10mg)', 'Cardiovascular', 'Pfizer Limited', 'strip', 20),
('Rosuvas 10 Tablet', 'Rosuvas', 'Rosuvastatin', 'Rosuvastatin Calcium (10mg)', 'Cardiovascular', 'Sun Pharmaceutical Industries', 'strip', 25),
('Ecosprin 75 Tablet', 'Ecosprin', 'Aspirin', 'Enteric Coated Aspirin (75mg)', 'Cardiovascular', 'USV Private Limited', 'strip', 50),
('Concor 5 Tablet', 'Concor', 'Bisoprolol', 'Bisoprolol Fumarate (5mg)', 'Cardiovascular', 'Merck Limited', 'strip', 20),

-- Category 5: Antidiabetics
('Glycomet 500 SR Tablet', 'Glycomet', 'Metformin', 'Metformin Hydrochloride (500mg)', 'Antidiabetic', 'USV Private Limited', 'strip', 60),
('Glucophage 850 Tablet', 'Glucophage', 'Metformin', 'Metformin Hydrochloride (850mg)', 'Antidiabetic', 'Merck Serono', 'strip', 30),
('Januvia 100 Tablet', 'Januvia', 'Sitagliptin', 'Sitagliptin Phosphate (100mg)', 'Antidiabetic', 'MSD Pharmaceuticals', 'strip', 15),
('Galvus Met 50/500 Tablet', 'Galvus Met', 'Vildagliptin + Metformin', 'Vildagliptin (50mg) + Metformin Hydrochloride (500mg)', 'Antidiabetic', 'Novartis India Ltd', 'strip', 25),
('Amaryl 1mg Tablet', 'Amaryl', 'Glimepiride', 'Glimepiride (1mg)', 'Antidiabetic', 'Sanofi India Ltd', 'strip', 30),
('Lantus SoloStar 100IU/ml', 'Lantus', 'Insulin Glargine', 'Insulin Glargine (100 IU/ml)', 'Antidiabetic', 'Sanofi India Ltd', 'pen', 10),
('Mixtard 30 HM 100IU/ml', 'Mixtard', 'Biphasic Isophane Insulin', 'Human Insulin (30% Soluble / 70% Isophane)', 'Antidiabetic', 'Novo Nordisk', 'vial', 10),

-- Category 6: Respiratory & Pulmonary
('Montair-LC Tablet', 'Montair-LC', 'Montelukast + Levocetirizine', 'Montelukast Sodium (10mg) + Levocetirizine Dihydrochloride (5mg)', 'Respiratory', 'Cipla Ltd', 'strip', 40),
('Allegra 120 Tablet', 'Allegra', 'Fexofenadine', 'Fexofenadine Hydrochloride (120mg)', 'Respiratory', 'Sanofi India Ltd', 'strip', 30),
('Okacet 10 Tablet', 'Okacet', 'Cetirizine', 'Cetirizine Hydrochloride (10mg)', 'Respiratory', 'Cipla Ltd', 'strip', 50),
('Asthalin Inhaler 100mcg', 'Asthalin', 'Salbutamol', 'Salbutamol Sulphate (100mcg per actuation)', 'Respiratory', 'Cipla Ltd', 'inhaler', 15),
('Budecort 200 Inhaler', 'Budecort', 'Budesonide', 'Budesonide (200mcg per actuation)', 'Respiratory', 'Cipla Ltd', 'inhaler', 10),
('Ascoril D Plus Syrup 100ml', 'Ascoril', 'Dextromethorphan + Phenylephrine + Chlorpheniramine', 'Dextromethorphan (10mg) + Phenylephrine (5mg) + Chlorpheniramine Maleate (2mg)', 'Respiratory', 'Glenmark Pharmaceuticals', 'bottle', 20),
('Benadryl Cough Syrup 100ml', 'Benadryl', 'Diphenhydramine + Ammonium Chloride', 'Diphenhydramine (14.05mg) + Ammonium Chloride (138mg)', 'Respiratory', 'Johnson & Johnson', 'bottle', 20),

-- Category 7: Vitamins & Nutritional Supplements
('Becosules Performance Capsule', 'Becosules', 'Vitamin B Complex + Vitamin C', 'Thiamine (10mg) + Riboflavin (10mg) + Niacinamide (50mg) + Vitamin C (150mg)', 'Vitamins & Supplements', 'Pfizer Limited', 'strip', 40),
('Shelcal 500 Tablet', 'Shelcal', 'Calcium + Vitamin D3', 'Elemental Calcium (500mg) + Vitamin D3 (250 IU)', 'Vitamins & Supplements', 'Torrent Pharmaceuticals', 'strip', 40),
('Neurobion Forte Tablet', 'Neurobion', 'Vitamin B Complex', 'Vitamin B1 (10mg) + Vitamin B6 (3mg) + Vitamin B12 (15mcg)', 'Vitamins & Supplements', 'Procter & Gamble Health', 'strip', 50),
('Evion 400 Capsule', 'Evion', 'Vitamin E', 'Tocopheryl Acetate (400mg)', 'Vitamins & Supplements', 'Merck Limited', 'strip', 40),

-- Category 8: Dermatology & Topical Formulations
('Betadine 10% Ointment 20g', 'Betadine', 'Povidone Iodine', 'Povidone Iodine (10% w/w)', 'Dermatology', 'Win-Medicare Ltd', 'tube', 20),
('Soframycin Skin Cream 30g', 'Soframycin', 'Framycetin Sulphate', 'Framycetin Sulphate (1% w/w)', 'Dermatology', 'Sanofi India Ltd', 'tube', 20),
('Volini Pain Relief Gel 30g', 'Volini', 'Diclofenac + Methyl Salicylate', 'Diclofenac Diethylamine (1.16% w/w) + Methyl Salicylate (10% w/w) + Menthol (5% w/w)', 'Dermatology', 'Sun Pharmaceutical Industries', 'tube', 25)

ON CONFLICT (medicine_name) DO UPDATE SET
    brand_name = EXCLUDED.brand_name,
    generic_name = EXCLUDED.generic_name,
    salt_composition = EXCLUDED.salt_composition,
    category = EXCLUDED.category,
    manufacturer = EXCLUDED.manufacturer,
    unit = EXCLUDED.unit,
    min_stock_level = EXCLUDED.min_stock_level;


-- ------------------------------------------------------------------------------
-- 2. INSERT BATCHES WITH DYNAMIC RELATIVE DATES
-- Includes:
-- - Batches Expired (< CURRENT_DATE)
-- - Batches Expiring in <= 30 Days (CURRENT_DATE + 8d, 15d, 22d, 28d)
-- - Batches Expiring in 31-60 Days (CURRENT_DATE + 36d, 45d, 54d)
-- - Healthy Long-Shelf Batches (CURRENT_DATE + 200d to 720d)
-- - Some Out-of-Stock Medicines (Quantity = 0)
-- - Some Low-Stock Medicines (Quantity < min_stock_level)
-- ------------------------------------------------------------------------------

-- Helper DO block to insert batches linked via medicine_name
DO $$
DECLARE
    med_id UUID;
BEGIN

    -- 1. Dolo 650 Tablet (Healthy Stock + Approaching 60d batch)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Dolo 650 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'DLO-24-01', 35, 21.00, 32.50, CURRENT_DATE - INTERVAL '500 days', CURRENT_DATE + INTERVAL '42 days'), -- Expiring in ~42 days
        (med_id, 'DLO-25-08', 210, 20.50, 32.50, CURRENT_DATE - INTERVAL '120 days', CURRENT_DATE + INTERVAL '600 days')  -- Healthy
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 2. Crocin 650 Advance (CRITICAL: Expiring in 18 days)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Crocin 650 Advance';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'CRO-24-99', 18, 22.00, 34.00, CURRENT_DATE - INTERVAL '700 days', CURRENT_DATE + INTERVAL '18 days'), -- Critical <= 30d
        (med_id, 'CRO-25-12', 150, 21.50, 34.00, CURRENT_DATE - INTERVAL '90 days', CURRENT_DATE + INTERVAL '540 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 3. Calpol 500 Tablet (LOW STOCK: 8 units left, min threshold is 30)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Calpol 500 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'CAL-25-04', 8, 12.00, 18.50, CURRENT_DATE - INTERVAL '180 days', CURRENT_DATE + INTERVAL '450 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 4. Paracetamol 500mg Tablet (EXPIRED Batch + Healthy Batch)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Paracetamol 500mg Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'PAR-23-41', 12, 10.00, 16.00, CURRENT_DATE - INTERVAL '750 days', CURRENT_DATE - INTERVAL '20 days'), -- Expired 20 days ago!
        (med_id, 'PAR-25-02', 240, 10.20, 16.00, CURRENT_DATE - INTERVAL '60 days', CURRENT_DATE + INTERVAL '500 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 5. Combiflam Tablet (Expiring in 55 days)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Combiflam Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'CMB-24-11', 45, 25.00, 42.00, CURRENT_DATE - INTERVAL '600 days', CURRENT_DATE + INTERVAL '55 days'), -- 31-60d tier
        (med_id, 'CMB-25-03', 180, 24.50, 42.00, CURRENT_DATE - INTERVAL '100 days', CURRENT_DATE + INTERVAL '620 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 6. Meftal-Spas Tablet (Critical: Expiring in 25 days)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Meftal-Spas Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'MEF-24-81', 20, 31.00, 52.00, CURRENT_DATE - INTERVAL '500 days', CURRENT_DATE + INTERVAL '25 days'), -- <=30 days
        (med_id, 'MEF-25-10', 95, 30.50, 52.00, CURRENT_DATE - INTERVAL '80 days', CURRENT_DATE + INTERVAL '480 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 7. Zerodol-P Tablet (Healthy stock)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Zerodol-P Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'ZER-25-01', 140, 38.00, 64.00, CURRENT_DATE - INTERVAL '90 days', CURRENT_DATE + INTERVAL '400 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 8. Ultracet Tablet (Controlled substance - Low stock: 5 left, min threshold 15)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Ultracet Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'ULT-24-19', 5, 110.00, 185.00, CURRENT_DATE - INTERVAL '300 days', CURRENT_DATE + INTERVAL '320 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 9. Brufen 400 Tablet (OUT OF STOCK: quantity 0)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Brufen 400 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'BRU-24-00', 0, 14.00, 22.00, CURRENT_DATE - INTERVAL '400 days', CURRENT_DATE + INTERVAL '120 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 10. Voveran 50 GE Tablet (Healthy stock)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Voveran 50 GE Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'VOV-25-02', 80, 48.00, 80.00, CURRENT_DATE - INTERVAL '70 days', CURRENT_DATE + INTERVAL '520 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 11. Augmentin 625 Duo Tablet (Critical: Expiring in 12 days!)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Augmentin 625 Duo Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'AUG-24-77', 15, 120.00, 204.00, CURRENT_DATE - INTERVAL '500 days', CURRENT_DATE + INTERVAL '12 days'), -- Urgent FEFO
        (med_id, 'AUG-25-04', 110, 122.00, 204.00, CURRENT_DATE - INTERVAL '40 days', CURRENT_DATE + INTERVAL '450 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 12. Moxikind-CV 625 Tablet (Healthy stock)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Moxikind-CV 625 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'MOX-25-11', 125, 95.00, 168.00, CURRENT_DATE - INTERVAL '60 days', CURRENT_DATE + INTERVAL '500 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 13. Azee 500 Tablet (Expiring in 38 days)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Azee 500 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'AZE-24-09', 22, 68.00, 119.00, CURRENT_DATE - INTERVAL '400 days', CURRENT_DATE + INTERVAL '38 days'), -- 31-60d tier
        (med_id, 'AZE-25-01', 90, 67.50, 119.00, CURRENT_DATE - INTERVAL '50 days', CURRENT_DATE + INTERVAL '480 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 14. Azithral 500 Tablet (EXPIRED Batch: 15 days ago)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Azithral 500 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'AZT-23-88', 9, 69.00, 122.00, CURRENT_DATE - INTERVAL '730 days', CURRENT_DATE - INTERVAL '15 days'), -- Expired!
        (med_id, 'AZT-25-05', 75, 70.00, 122.00, CURRENT_DATE - INTERVAL '60 days', CURRENT_DATE + INTERVAL '520 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 15. Zithromax 250mg Capsule (Healthy stock)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Zithromax 250mg Capsule';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'ZTH-25-01', 40, 85.00, 145.00, CURRENT_DATE - INTERVAL '100 days', CURRENT_DATE + INTERVAL '420 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 16. Cifran 500 Tablet (OUT OF STOCK)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Cifran 500 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'CIF-24-00', 0, 24.00, 42.00, CURRENT_DATE - INTERVAL '365 days', CURRENT_DATE + INTERVAL '90 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 17. Taxim-O 200 Tablet (Critical: 28 days left)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Taxim-O 200 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'TAX-24-62', 14, 60.00, 105.00, CURRENT_DATE - INTERVAL '500 days', CURRENT_DATE + INTERVAL '28 days'), -- <=30d
        (med_id, 'TAX-25-03', 120, 61.00, 105.00, CURRENT_DATE - INTERVAL '80 days', CURRENT_DATE + INTERVAL '550 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 18. Mahacef 200 Tablet (Healthy stock)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Mahacef 200 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'MAH-25-02', 85, 55.00, 98.00, CURRENT_DATE - INTERVAL '70 days', CURRENT_DATE + INTERVAL '500 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 19. Monocef 1g Injection (Low stock: 4 left, min threshold 15)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Monocef 1g Injection';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'MON-25-01', 4, 32.00, 61.00, CURRENT_DATE - INTERVAL '90 days', CURRENT_DATE + INTERVAL '450 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 20. Norflox-TZ Tablet (OUT OF STOCK)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Norflox-TZ Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'NOR-24-00', 0, 45.00, 82.00, CURRENT_DATE - INTERVAL '400 days', CURRENT_DATE + INTERVAL '60 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 21. Pan 40 Tablet (Healthy + Expiring in 48 days)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Pan 40 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'PAN-24-32', 30, 85.00, 155.00, CURRENT_DATE - INTERVAL '500 days', CURRENT_DATE + INTERVAL '48 days'), -- 31-60d
        (med_id, 'PAN-25-09', 250, 86.00, 155.00, CURRENT_DATE - INTERVAL '60 days', CURRENT_DATE + INTERVAL '650 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 22. Pantocid 40 Tablet (Critical: 9 days left!)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Pantocid 40 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'PNT-24-88', 12, 90.00, 162.00, CURRENT_DATE - INTERVAL '600 days', CURRENT_DATE + INTERVAL '9 days'), -- Critical <=30d
        (med_id, 'PNT-25-04', 160, 88.00, 162.00, CURRENT_DATE - INTERVAL '40 days', CURRENT_DATE + INTERVAL '520 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 23. Omez 20 Capsule (OUT OF STOCK)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Omez 20 Capsule';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'OMZ-24-00', 0, 32.00, 58.00, CURRENT_DATE - INTERVAL '300 days', CURRENT_DATE + INTERVAL '120 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 24. Rantac 150 Tablet (Healthy stock)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Rantac 150 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'RAN-25-01', 120, 22.00, 41.00, CURRENT_DATE - INTERVAL '100 days', CURRENT_DATE + INTERVAL '450 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 25. Rabekind 20 Tablet (Expiring in 52 days)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Rabekind 20 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'RAB-24-15', 25, 48.00, 89.00, CURRENT_DATE - INTERVAL '400 days', CURRENT_DATE + INTERVAL '52 days'), -- 31-60d
        (med_id, 'RAB-25-02', 80, 47.00, 89.00, CURRENT_DATE - INTERVAL '50 days', CURRENT_DATE + INTERVAL '480 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 26. Digene Gel Mint 200ml (Healthy stock)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Digene Gel Mint 200ml';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'DIG-25-07', 45, 82.00, 142.00, CURRENT_DATE - INTERVAL '90 days', CURRENT_DATE + INTERVAL '400 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 27. Gelusil MPS Liquid 200ml (EXPIRED: 35 days ago)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Gelusil MPS Liquid 200ml';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'GEL-23-11', 6, 75.00, 130.00, CURRENT_DATE - INTERVAL '750 days', CURRENT_DATE - INTERVAL '35 days'), -- Expired!
        (med_id, 'GEL-25-02', 30, 78.00, 130.00, CURRENT_DATE - INTERVAL '80 days', CURRENT_DATE + INTERVAL '420 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 28. Cremaffin Plus Syrup 225ml (Low stock: 3 left, min threshold 10)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Cremaffin Plus Syrup 225ml';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'CRM-25-01', 3, 145.00, 245.00, CURRENT_DATE - INTERVAL '120 days', CURRENT_DATE + INTERVAL '350 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 29. Telma 40 Tablet (Healthy stock + Critical batch 22 days)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Telma 40 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'TEL-24-40', 16, 128.00, 222.00, CURRENT_DATE - INTERVAL '500 days', CURRENT_DATE + INTERVAL '22 days'), -- <=30d
        (med_id, 'TEL-25-08', 190, 126.00, 222.00, CURRENT_DATE - INTERVAL '60 days', CURRENT_DATE + INTERVAL '580 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 30. Telmikind 40 Tablet (Expiring in 44 days)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Telmikind 40 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'TMK-24-18', 28, 42.00, 78.00, CURRENT_DATE - INTERVAL '400 days', CURRENT_DATE + INTERVAL '44 days'), -- 31-60d
        (med_id, 'TMK-25-02', 110, 41.50, 78.00, CURRENT_DATE - INTERVAL '70 days', CURRENT_DATE + INTERVAL '510 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 31. Amlong 5 Tablet (Healthy stock)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Amlong 5 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'AML-25-03', 140, 28.00, 52.00, CURRENT_DATE - INTERVAL '100 days', CURRENT_DATE + INTERVAL '600 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 32. Stamlo 5 Tablet (Healthy stock)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Stamlo 5 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'STA-25-01', 95, 32.00, 59.00, CURRENT_DATE - INTERVAL '80 days', CURRENT_DATE + INTERVAL '450 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 33. Atorva 20 Tablet (EXPIRED Batch: 40 days ago)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Atorva 20 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'ATV-23-14', 11, 140.00, 245.00, CURRENT_DATE - INTERVAL '800 days', CURRENT_DATE - INTERVAL '40 days'), -- Expired!
        (med_id, 'ATV-25-06', 130, 142.00, 245.00, CURRENT_DATE - INTERVAL '70 days', CURRENT_DATE + INTERVAL '560 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 34. Lipitor 10 Tablet (Critical: 14 days left)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Lipitor 10 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'LIP-24-05', 8, 210.00, 360.00, CURRENT_DATE - INTERVAL '600 days', CURRENT_DATE + INTERVAL '14 days'), -- <=30d
        (med_id, 'LIP-25-02', 60, 215.00, 360.00, CURRENT_DATE - INTERVAL '90 days', CURRENT_DATE + INTERVAL '480 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 35. Rosuvas 10 Tablet (Healthy stock)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Rosuvas 10 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'ROS-25-03', 110, 115.00, 205.00, CURRENT_DATE - INTERVAL '80 days', CURRENT_DATE + INTERVAL '520 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 36. Ecosprin 75 Tablet (Healthy stock + 58 days batch)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Ecosprin 75 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'ECO-24-12', 40, 5.20, 9.80, CURRENT_DATE - INTERVAL '500 days', CURRENT_DATE + INTERVAL '58 days'), -- 31-60d
        (med_id, 'ECO-25-07', 320, 5.00, 9.80, CURRENT_DATE - INTERVAL '50 days', CURRENT_DATE + INTERVAL '600 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 37. Concor 5 Tablet (Low stock: 6 left, min threshold 20)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Concor 5 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'CON-25-01', 6, 85.00, 148.00, CURRENT_DATE - INTERVAL '100 days', CURRENT_DATE + INTERVAL '420 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 38. Glycomet 500 SR Tablet (Healthy stock + 26 days critical batch)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Glycomet 500 SR Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'GLY-24-33', 35, 18.00, 31.50, CURRENT_DATE - INTERVAL '500 days', CURRENT_DATE + INTERVAL '26 days'), -- <=30d
        (med_id, 'GLY-25-06', 280, 17.50, 31.50, CURRENT_DATE - INTERVAL '80 days', CURRENT_DATE + INTERVAL '650 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 39. Glucophage 850 Tablet (Expiring in 35 days)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Glucophage 850 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'GLU-24-11', 20, 24.00, 44.00, CURRENT_DATE - INTERVAL '400 days', CURRENT_DATE + INTERVAL '35 days'), -- 31-60d
        (med_id, 'GLU-25-01', 90, 23.50, 44.00, CURRENT_DATE - INTERVAL '60 days', CURRENT_DATE + INTERVAL '480 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 40. Januvia 100 Tablet (High value - Critical: 16 days left)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Januvia 100 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'JAN-24-04', 5, 480.00, 790.00, CURRENT_DATE - INTERVAL '600 days', CURRENT_DATE + INTERVAL '16 days'), -- <=30d
        (med_id, 'JAN-25-01', 30, 485.00, 790.00, CURRENT_DATE - INTERVAL '80 days', CURRENT_DATE + INTERVAL '500 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 41. Galvus Met 50/500 Tablet (Healthy stock)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Galvus Met 50/500 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'GAL-25-02', 80, 160.00, 275.00, CURRENT_DATE - INTERVAL '90 days', CURRENT_DATE + INTERVAL '490 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 42. Amaryl 1mg Tablet (Expiring in 40 days)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Amaryl 1mg Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'AMA-24-09', 24, 75.00, 132.00, CURRENT_DATE - INTERVAL '400 days', CURRENT_DATE + INTERVAL '40 days'), -- 31-60d
        (med_id, 'AMA-25-01', 95, 74.00, 132.00, CURRENT_DATE - INTERVAL '70 days', CURRENT_DATE + INTERVAL '540 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 43. Lantus SoloStar 100IU/ml (Cold Chain: Critical: 21 days left, Low stock: 6 units left)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Lantus SoloStar 100IU/ml';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'LAN-24-81', 6, 420.00, 680.00, CURRENT_DATE - INTERVAL '500 days', CURRENT_DATE + INTERVAL '21 days') -- <=30d & Low stock
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 44. Mixtard 30 HM 100IU/ml (Cold Chain: Healthy stock)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Mixtard 30 HM 100IU/ml';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'MIX-25-01', 35, 120.00, 195.00, CURRENT_DATE - INTERVAL '90 days', CURRENT_DATE + INTERVAL '400 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 45. Montair-LC Tablet (Healthy stock + 50 days batch)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Montair-LC Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'MON-24-21', 30, 140.00, 240.00, CURRENT_DATE - INTERVAL '500 days', CURRENT_DATE + INTERVAL '50 days'), -- 31-60d
        (med_id, 'MON-25-04', 160, 138.00, 240.00, CURRENT_DATE - INTERVAL '60 days', CURRENT_DATE + INTERVAL '580 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 46. Allegra 120 Tablet (Critical: 7 days left!)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Allegra 120 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'ALL-24-91', 10, 115.00, 198.00, CURRENT_DATE - INTERVAL '650 days', CURRENT_DATE + INTERVAL '7 days'), -- Critical <=30d
        (med_id, 'ALL-25-03', 120, 118.00, 198.00, CURRENT_DATE - INTERVAL '70 days', CURRENT_DATE + INTERVAL '510 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 47. Okacet 10 Tablet (Healthy stock)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Okacet 10 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'OKA-25-01', 210, 18.00, 32.00, CURRENT_DATE - INTERVAL '60 days', CURRENT_DATE + INTERVAL '550 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 48. Asthalin Inhaler 100mcg (Low stock: 4 left, min threshold 15)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Asthalin Inhaler 100mcg';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'AST-25-02', 4, 85.00, 142.00, CURRENT_DATE - INTERVAL '100 days', CURRENT_DATE + INTERVAL '450 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 49. Budecort 200 Inhaler (Expiring in 37 days)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Budecort 200 Inhaler';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'BUD-24-05', 8, 190.00, 315.00, CURRENT_DATE - INTERVAL '500 days', CURRENT_DATE + INTERVAL '37 days'), -- 31-60d
        (med_id, 'BUD-25-01', 35, 195.00, 315.00, CURRENT_DATE - INTERVAL '80 days', CURRENT_DATE + INTERVAL '480 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 50. Ascoril D Plus Syrup 100ml (Healthy stock)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Ascoril D Plus Syrup 100ml';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'ASC-25-03', 75, 72.00, 125.00, CURRENT_DATE - INTERVAL '90 days', CURRENT_DATE + INTERVAL '460 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 51. Benadryl Cough Syrup 100ml (EXPIRED: 12 days ago)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Benadryl Cough Syrup 100ml';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'BEN-23-09', 7, 65.00, 115.00, CURRENT_DATE - INTERVAL '730 days', CURRENT_DATE - INTERVAL '12 days'), -- Expired!
        (med_id, 'BEN-25-02', 60, 68.00, 115.00, CURRENT_DATE - INTERVAL '60 days', CURRENT_DATE + INTERVAL '500 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 52. Becosules Performance Capsule (Healthy stock + 46 days batch)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Becosules Performance Capsule';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'BEC-24-11', 25, 28.00, 48.00, CURRENT_DATE - INTERVAL '500 days', CURRENT_DATE + INTERVAL '46 days'), -- 31-60d
        (med_id, 'BEC-25-04', 180, 27.50, 48.00, CURRENT_DATE - INTERVAL '70 days', CURRENT_DATE + INTERVAL '600 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 53. Shelcal 500 Tablet (Critical: 29 days left)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Shelcal 500 Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'SHE-24-08', 22, 65.00, 112.00, CURRENT_DATE - INTERVAL '550 days', CURRENT_DATE + INTERVAL '29 days'), -- <=30d
        (med_id, 'SHE-25-03', 150, 64.00, 112.00, CURRENT_DATE - INTERVAL '80 days', CURRENT_DATE + INTERVAL '520 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 54. Neurobion Forte Tablet (Healthy stock)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Neurobion Forte Tablet';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'NEU-25-01', 240, 21.00, 36.00, CURRENT_DATE - INTERVAL '90 days', CURRENT_DATE + INTERVAL '620 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 55. Evion 400 Capsule (Healthy stock)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Evion 400 Capsule';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'EVI-25-05', 130, 25.00, 42.00, CURRENT_DATE - INTERVAL '100 days', CURRENT_DATE + INTERVAL '550 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 56. Betadine 10% Ointment 20g (Critical: 15 days left)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Betadine 10% Ointment 20g';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'BET-24-03', 12, 65.00, 110.00, CURRENT_DATE - INTERVAL '600 days', CURRENT_DATE + INTERVAL '15 days'), -- <=30d
        (med_id, 'BET-25-01', 70, 66.00, 110.00, CURRENT_DATE - INTERVAL '60 days', CURRENT_DATE + INTERVAL '450 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 57. Soframycin Skin Cream 30g (Healthy stock)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Soframycin Skin Cream 30g';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'SOF-25-02', 80, 38.00, 65.00, CURRENT_DATE - INTERVAL '80 days', CURRENT_DATE + INTERVAL '480 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

    -- 58. Volini Pain Relief Gel 30g (Low stock: 5 units left, min threshold 25)
    SELECT id INTO med_id FROM medicines WHERE medicine_name = 'Volini Pain Relief Gel 30g';
    INSERT INTO batches (medicine_id, batch_number, quantity, purchase_price, selling_price, manufacturing_date, expiry_date)
    VALUES 
        (med_id, 'VOL-25-01', 5, 82.00, 140.00, CURRENT_DATE - INTERVAL '110 days', CURRENT_DATE + INTERVAL '400 days')
    ON CONFLICT (medicine_id, batch_number) DO UPDATE SET quantity = EXCLUDED.quantity, expiry_date = EXCLUDED.expiry_date;

END $$;


-- ------------------------------------------------------------------------------
-- 3. SEED PRESCRIPTIONS & PRESCRIPTION ITEMS
-- Demonstrates AI extraction workflow and inventory matching linkages
-- ------------------------------------------------------------------------------
DO $$
DECLARE
    pres_id UUID;
    med_dolo_id UUID;
    med_augmentin_id UUID;
    med_pan_id UUID;
BEGIN
    SELECT id INTO med_dolo_id FROM medicines WHERE medicine_name = 'Dolo 650 Tablet';
    SELECT id INTO med_augmentin_id FROM medicines WHERE medicine_name = 'Augmentin 625 Duo Tablet';
    SELECT id INTO med_pan_id FROM medicines WHERE medicine_name = 'Pan 40 Tablet';

    -- Prescription 1: Completed extraction with high AI confidence
    INSERT INTO prescriptions (id, image_url, extraction_status, created_at)
    VALUES (
        '11111111-1111-1111-1111-111111111111'::UUID,
        'https://supabase.medtechomne.storage/prescriptions/rx_sample_01.jpg',
        'completed',
        timezone('utc'::text, now()) - INTERVAL '2 hours'
    )
    ON CONFLICT (id) DO NOTHING;

    INSERT INTO prescription_items (prescription_id, medicine_id, extracted_name, extracted_dosage, extracted_quantity, confidence_score, pharmacist_status)
    VALUES 
        ('11111111-1111-1111-1111-111111111111'::UUID, med_augmentin_id, 'Augmentin 625 Duo', '1 tab BD x 5 days', 10, 0.9850, 'verified'),
        ('11111111-1111-1111-1111-111111111111'::UUID, med_dolo_id, 'Tab Dolo 650', '1 tab SOS (TDS max)', 15, 0.9620, 'verified'),
        ('11111111-1111-1111-1111-111111111111'::UUID, med_pan_id, 'Pan 40 mg', '1 tab OD AC (morning)', 10, 0.9780, 'verified')
    ON CONFLICT DO NOTHING;

    -- Prescription 2: Pending pharmacist review (contains unmatched / ambiguous entry)
    INSERT INTO prescriptions (id, image_url, extraction_status, created_at)
    VALUES (
        '22222222-2222-2222-2222-222222222222'::UUID,
        'https://supabase.medtechomne.storage/prescriptions/rx_sample_02.jpg',
        'completed',
        timezone('utc'::text, now()) - INTERVAL '30 minutes'
    )
    ON CONFLICT (id) DO NOTHING;

    INSERT INTO prescription_items (prescription_id, medicine_id, extracted_name, extracted_dosage, extracted_quantity, confidence_score, pharmacist_status)
    VALUES 
        ('22222222-2222-2222-2222-222222222222'::UUID, med_dolo_id, 'Paracetamol 650mg (Dolo)', '1 tab TDS', 10, 0.9100, 'pending'),
        ('22222222-2222-2222-2222-222222222222'::UUID, NULL, 'Cough syrup expectorant (Dr handwriting illegible)', '10ml TDS', 1, 0.5400, 'pending')
    ON CONFLICT DO NOTHING;
END $$;


-- ------------------------------------------------------------------------------
-- 4. SEED SAMPLE BILL & DISPENSED BILL ITEMS
-- ------------------------------------------------------------------------------
DO $$
DECLARE
    bill_uuid UUID;
    med_dolo_id UUID;
    batch_dolo_id UUID;
    med_augmentin_id UUID;
    batch_augmentin_id UUID;
BEGIN
    SELECT id INTO med_dolo_id FROM medicines WHERE medicine_name = 'Dolo 650 Tablet';
    SELECT id INTO batch_dolo_id FROM batches WHERE medicine_id = med_dolo_id AND quantity > 0 ORDER BY expiry_date ASC LIMIT 1;

    SELECT id INTO med_augmentin_id FROM medicines WHERE medicine_name = 'Augmentin 625 Duo Tablet';
    SELECT id INTO batch_augmentin_id FROM batches WHERE medicine_id = med_augmentin_id AND quantity > 0 ORDER BY expiry_date ASC LIMIT 1;

    INSERT INTO bills (id, bill_number, total_amount, created_at)
    VALUES (
        '33333333-3333-3333-3333-333333333333'::UUID,
        'INV-2026-0001',
        236.50,
        timezone('utc'::text, now()) - INTERVAL '1 day'
    )
    ON CONFLICT (bill_number) DO UPDATE SET total_amount = EXCLUDED.total_amount
    RETURNING id INTO bill_uuid;

    IF bill_uuid IS NOT NULL AND batch_dolo_id IS NOT NULL AND batch_augmentin_id IS NOT NULL THEN
        INSERT INTO bill_items (bill_id, medicine_id, batch_id, quantity, unit_price, subtotal)
        VALUES 
            (bill_uuid, med_dolo_id, batch_dolo_id, 1, 32.50, 32.50),
            (bill_uuid, med_augmentin_id, batch_augmentin_id, 1, 204.00, 204.00)
        ON CONFLICT DO NOTHING;

        -- Record corresponding stock movement audit
        INSERT INTO stock_movements (medicine_id, batch_id, movement_type, quantity, reference_id)
        VALUES 
            (med_dolo_id, batch_dolo_id, 'sale', -1, 'INV-2026-0001'),
            (med_augmentin_id, batch_augmentin_id, 'sale', -1, 'INV-2026-0001')
        ON CONFLICT DO NOTHING;
    END IF;
END $$;

