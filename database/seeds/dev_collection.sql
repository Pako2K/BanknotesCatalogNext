BEGIN;

-- =================================================================================================
-- 1. User Accounts & Roles
-- =================================================================================================

INSERT INTO app.user_account (email, display_name, created_at)
VALUES
    ('anna.mueller@example.de', 'Anna Müller', '2025-03-14 10:15:00+01'),
    ('lukas.weber@example.de', 'Lukas Weber', '2025-06-02 18:40:00+02');

INSERT INTO app.user_role (user_id, role_id)
VALUES
    -- Anna is a regular collector
    ((SELECT id FROM app.user_account WHERE email = 'anna.mueller@example.de'),
     (SELECT id FROM app.role WHERE code = 'collector')),
    -- Lukas has both admin and collector roles
    ((SELECT id FROM app.user_account WHERE email = 'lukas.weber@example.de'),
     (SELECT id FROM app.role WHERE code = 'collector')),
    ((SELECT id FROM app.user_account WHERE email = 'lukas.weber@example.de'),
     (SELECT id FROM app.role WHERE code = 'admin'));

-- =================================================================================================
-- 2. Collection Items (20 total: 10 for Anna, 10 for Lukas)
-- =================================================================================================

INSERT INTO app.collection_item (
    user_id,
    variant_id,
    grade_id,
    acquisition_date,
    seller,
    purchase_price,
    purchase_price_currency_id,
    notes
)
VALUES
    -- ---------------------------------------------------------------------------------------------
    -- User 1: Anna Müller (10 items — focus on European & modern world banknotes)
    -- ---------------------------------------------------------------------------------------------
    ((SELECT id FROM app.user_account WHERE email = 'anna.mueller@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'EUR-P1' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'UNC'),
     '2025-04-10', 'Münzhandlung München', 8.50,
     (SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'),
     'Crisp uncirculated 5 Euro note with consecutive serial suffix.'),

    ((SELECT id FROM app.user_account WHERE email = 'anna.mueller@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'EUR-P3' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'XF'),
     '2025-05-01', NULL, 20.00,
     (SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'),
     'Pulled from ATM circulation; single light center fold.'),

    ((SELECT id FROM app.user_account WHERE email = 'anna.mueller@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'DEM-P4' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'VF'),
     '2025-06-15', 'Flohmarkt Olympiapark', 32.00,
     (SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'),
     'Classic 50 Deutsche Mark note; light handling wear.'),

    ((SELECT id FROM app.user_account WHERE email = 'anna.mueller@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'DEM-P4' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'UNC-'),
     '2025-11-20', 'Numismata Fair', 75.00,
     (SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'),
     'Upgrade copy for the VF 50 DM note; minor counting flick on upper right corner.'),

    ((SELECT id FROM app.user_account WHERE email = 'anna.mueller@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'FRF-P5' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'F'),
     '2025-07-08', 'Paris Marche aux Puces', 18.50,
     (SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'),
     'Soft paper with two vertical creases, clean margins.'),

    ((SELECT id FROM app.user_account WHERE email = 'anna.mueller@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'CHF-P2' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'UNC'),
     '2025-08-19', 'Zurich Coin & Banknote Shop', 14.00,
     (SELECT id FROM app.currency WHERE iso_4217_3 = 'CHF'),
     'Vertical-style Swiss Franc series; acquired during trip to Switzerland.'),

    ((SELECT id FROM app.user_account WHERE email = 'anna.mueller@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'GBP-P3' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'UNC-'),
     '2025-09-12', 'London Numismatics Ltd', 24.00,
     (SELECT id FROM app.currency WHERE iso_4217_3 = 'GBP'),
     'Polymer issue with clear holographic window.'),

    ((SELECT id FROM app.user_account WHERE email = 'anna.mueller@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'SUR-P6' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'VG'),
     NULL, NULL, NULL, NULL,
     'Inherited from family album; heavy center fold and staple holes at left.'),

    ((SELECT id FROM app.user_account WHERE email = 'anna.mueller@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'JPY-P7' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'UNC'),
     '2026-01-14', 'Tokyo Stamp & Coin', 18.00,
     (SELECT id FROM app.currency WHERE iso_4217_3 = 'USD'),
     'Reiwa era printed date variant.'),

    ((SELECT id FROM app.user_account WHERE email = 'anna.mueller@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'AUD-P4' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'XF'),
     '2026-02-22', 'eBay Private Seller', 38.00,
     (SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'),
     'Early polymer issue; slight wave along top edge.'),

    -- ---------------------------------------------------------------------------------------------
    -- User 2: Lukas Weber (10 items — focus on Americas, Asia, Africa & specimens/types)
    -- ---------------------------------------------------------------------------------------------
    ((SELECT id FROM app.user_account WHERE email = 'lukas.weber@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'USD-P1' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'UNC'),
     '2025-06-10', 'Heritage Auctions', 4.50,
     (SELECT id FROM app.currency WHERE iso_4217_3 = 'USD'),
     '1 Dollar Federal Reserve Note, centered margins.'),

    ((SELECT id FROM app.user_account WHERE email = 'lukas.weber@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'USD-P6' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'XF'),
     '2025-07-25', 'Banknote World', 118.00,
     (SELECT id FROM app.currency WHERE iso_4217_3 = 'USD'),
     '100 Dollar note with 3D security ribbon.'),

    ((SELECT id FROM app.user_account WHERE email = 'lukas.weber@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'CAD-P2' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'UNC'),
     '2025-08-03', 'Ottawa Collectibles', 11.50,
     (SELECT id FROM app.currency WHERE iso_4217_3 = 'CAD'),
     'Polymer 5 Dollar note; gift-grade condition.'),

    ((SELECT id FROM app.user_account WHERE email = 'lukas.weber@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'BRL-P5' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'VF'),
     '2025-09-18', 'Rio Paper Money Exchange', 22.00,
     (SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'),
     '50 Reais second family issue; three vertical folds.'),

    ((SELECT id FROM app.user_account WHERE email = 'lukas.weber@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'BRR-P3' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'G'),
     '2025-10-04', 'Local Club Trade', 0.00,
     (SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'),
     'Received in a swap; small edge tear and heavy creasing.'),

    ((SELECT id FROM app.user_account WHERE email = 'lukas.weber@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'CNY-P6' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'UNC'),
     '2025-11-11', 'Asia Numismatics', 21.00,
     (SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'),
     '100 Yuan Fifth Series with color-shifting numeral.'),

    ((SELECT id FROM app.user_account WHERE email = 'lukas.weber@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'INR-P4' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'UNC-'),
     '2025-12-05', 'Mumbai Currency Dealer', 9.00,
     (SELECT id FROM app.currency WHERE iso_4217_3 = 'USD'),
     '50 Rupee Mahatma Gandhi New Series.'),

    ((SELECT id FROM app.user_account WHERE email = 'lukas.weber@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'ZAR-P3' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'XF'),
     '2026-01-29', 'Cape Town Coins', 6.50,
     (SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'),
     'Big Five wildlife series; sharp corners with one teller bend.'),

    ((SELECT id FROM app.user_account WHERE email = 'lukas.weber@example.de'),
     (SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'ZRZ-P2' AND reference_kind = 'primary'),
     (SELECT id FROM app.grade WHERE code = 'P'),
     NULL, NULL, NULL, NULL,
     'Filler copy from a bulk world lot; missing lower-left tip and tape repair on reverse.'),
((SELECT id FROM app.user_account WHERE email = 'lukas.weber@example.de'),
(SELECT banknote_variant_id FROM app.catalog_reference WHERE catalog_id = 'HKD-P5' AND reference_kind = 'primary'),
(SELECT id FROM app.grade WHERE code = 'REP'),
'2026-03-02', 'Museum Souvenir Shop', 3.00,
(SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'),
'Marked FACSIMILE on reverse; kept as a display reference piece.');
-- =================================================================================================
-- Record migration
-- =================================================================================================
INSERT INTO migration_meta.schema_migrations (version, description)
VALUES ('003-seed', 'Seed user accounts, roles, and collection items');
COMMIT;

--### Summary of Seeded Collection Data

--| User | Roles | Items | Grades Represented | Purchase Currencies Used |
--| :--- | :--- | :---: | :--- | :--- |
--| **Anna Müller** (`anna.mueller@example.de`) | `collector` | 10 | `UNC` (3), `UNC-` (2), `XF` (2), `VF` (1), `F` (1), `VG` (1) | `EUR`, `CHF`, `GBP`, `USD`, plus 1 `NULL` |
--| **Lukas Weber** (`lukas.weber@example.de`) | `collector`, `admin` | 10 | `UNC` (3), `UNC-` (1), `XF` (2), `VF` (1), `G` (1), `P` (1), `REP` (1) | `USD`, `CAD`, `EUR` (including `0.00` trade), plus 1 `NULL` |
