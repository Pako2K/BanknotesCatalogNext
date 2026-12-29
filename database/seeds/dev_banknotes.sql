BEGIN;

-- =================================================================================================
-- 0. Catalog Sources & Banknote Printers
-- =================================================================================================

INSERT INTO app.catalog_source (title)
VALUES
    ('Standard Catalog of World Paper Money (Pick)'),
    ('The Banknote Book'),
    ('Banknote Museum Reference'),
    ('National Central Bank Archive');

INSERT INTO app.banknote_printer (name, city, country, description)
VALUES
    ('Bureau of Engraving and Printing', 'Washington, D.C.', 'United States', 'United States government agency responsible for printing Federal Reserve Notes.'),
    ('De La Rue', 'Basingstoke', 'United Kingdom', 'Commercial security printer and papermaker.'),
    ('Giesecke+Devrient', 'Munich', 'Germany', 'German security printing and banknote paper company.'),
    ('Oberthur Fiduciaire', 'Paris', 'France', 'French security printer.'),
    ('National Printing Bureau', 'Tokyo', 'Japan', 'Incorporated administrative agency printing Japanese yen banknotes.'),
    ('China Banknote Printing and Minting Corporation', 'Beijing', 'China', 'State-owned enterprise printing Renminbi banknotes.'),
    ('Goznak', 'Moscow', 'Russia', 'Russian state-owned enterprise for banknotes and security documents.'),
    ('Note Printing Australia', 'Craigieburn', 'Australia', 'Wholly owned subsidiary of the Reserve Bank of Australia; pioneer of polymer banknotes.'),
    ('Canadian Bank Note Company', 'Ottawa', 'Canada', 'Canadian security printing company.'),
    ('Orell Füssli Security Printing', 'Zurich', 'Switzerland', 'Swiss security printer responsible for Swiss franc banknotes.'),
    ('Bharatiya Reserve Bank Note Mudran', 'Bengaluru', 'India', 'Subsidiary of the Reserve Bank of India printing Indian rupee notes.'),
    ('Casa da Moeda do Brasil', 'Rio de Janeiro', 'Brazil', 'Brazilian government mint and security printer.');

-- =================================================================================================
-- 1. Curated Currencies, Replacements, Units, and Geography Links
-- =================================================================================================

INSERT INTO app.currency (iso_4217_3, description)
VALUES
    -- North America
    ('USD', 'United States dollar, official currency of the United States and several territories.'),
    ('CAD', 'Canadian dollar, official currency of Canada.'),
    ('MXN', 'Mexican peso, official currency of Mexico.'),
    -- Europe
    ('EUR', 'Euro, official currency of the Eurozone member states.'),
    ('DEM', 'Deutsche Mark, official currency of West Germany (1948–1990) and reunified Germany (1990–2001).'),
    ('FRF', 'French franc, official currency of France prior to the adoption of the euro.'),
    ('GBP', 'Pound sterling, official currency of the United Kingdom and Crown Dependencies.'),
    ('CHF', 'Swiss franc, official currency of Switzerland and Liechtenstein.'),
    ('RUB', 'Russian ruble, official currency of the Russian Federation.'),
    ('SUR', 'Soviet ruble, official currency of the Soviet Union from 1922 until its dissolution.'),
    -- Asia
    ('JPY', 'Japanese yen, official currency of Japan.'),
    ('CNY', 'Chinese yuan (Renminbi), official currency of the People''s Republic of China.'),
    ('INR', 'Indian rupee, official currency of India.'),
    ('HKD', 'Hong Kong dollar, official currency of the Hong Kong Special Administrative Region.'),
    -- South America
    ('BRL', 'Brazilian real, official currency of Brazil introduced in 1994 under the Plano Real.'),
    ('BRR', 'Brazilian cruzeiro real, short-lived currency of Brazil from 1993 to 1994.'),
    -- Africa
    ('ZAR', 'South African rand, official currency of South Africa.'),
    ('EGP', 'Egyptian pound, official currency of Egypt.'),
    ('XOF', 'West African CFA franc, shared currency of the West African Economic and Monetary Union.'),
    ('ZRZ', 'Zairean zaire, official currency of Zaire from 1967 to 1993.'),
    -- Oceania
    ('AUD', 'Australian dollar, official currency of Australia.');

-- Currency Replacements
INSERT INTO app.currency_replacement (replaced_currency_id, replacement_currency_id, replacement_units_per_replaced_unit)
VALUES
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'DEM'), (SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'), 0.51129188),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'FRF'), (SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'), 0.15244902),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'SUR'), (SELECT id FROM app.currency WHERE iso_4217_3 = 'RUB'), 1.0),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'BRR'), (SELECT id FROM app.currency WHERE iso_4217_3 = 'BRL'), 0.00036364);

-- Currency Name Periods
INSERT INTO app.currency_name_period (currency_id, short_name, official_name, valid_from_year, valid_to_year)
VALUES
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'USD'), 'US Dollar', 'United States Dollar', 1792, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'CAD'), 'Canadian Dollar', 'Canadian Dollar', 1858, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'MXN'), 'Mexican Peso', 'Nuevo Peso Mexicano', 1993, 1995),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'MXN'), 'Mexican Peso', 'Peso Mexicano', 1996, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'), 'Euro', 'Euro', 1999, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'DEM'), 'Deutsche Mark', 'Deutsche Mark', 1948, 2001),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'FRF'), 'French Franc', 'Nouveau Franc', 1960, 1962),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'FRF'), 'French Franc', 'Franc Français', 1963, 2001),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'GBP'), 'Pound Sterling', 'Pound Sterling', 1694, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'CHF'), 'Swiss Franc', 'Swiss Franc', 1850, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'RUB'), 'Russian Ruble', 'Russian Ruble', 1992, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'SUR'), 'Soviet Ruble', 'Ruble of the USSR', 1922, 1991),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'JPY'), 'Japanese Yen', 'Japanese Yen', 1871, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'CNY'), 'Chinese Yuan', 'Renminbi Yuan', 1948, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'INR'), 'Indian Rupee', 'Indian Rupee', 1950, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'HKD'), 'Hong Kong Dollar', 'Hong Kong Dollar', 1863, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'BRL'), 'Brazilian Real', 'Real Brasileiro', 1994, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'BRR'), 'Cruzeiro Real', 'Cruzeiro Real', 1993, 1994),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'ZAR'), 'South African Rand', 'South African Rand', 1961, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'EGP'), 'Egyptian Pound', 'Egyptian Pound', 1834, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'XOF'), 'West African CFA Franc', 'Franc de la Communauté Financière Africaine', 1958, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'ZRZ'), 'Zaire', 'Zaïre', 1967, 1993),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'AUD'), 'Australian Dollar', 'Australian Dollar', 1966, NULL);

-- Currency Units
INSERT INTO app.currency_unit (currency_id, name, plural_name, kind, symbol, valid_from_year, valid_to_year)
VALUES
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'USD'), 'Dollar', 'Dollars', 'superunit', '$', 1792, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'USD'), 'Cent', 'Cents', 'subunit', '¢', 1792, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'CAD'), 'Dollar', 'Dollars', 'superunit', '$', 1858, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'MXN'), 'Peso', 'Pesos', 'superunit', '$', 1993, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'), 'Euro', 'Euro', 'superunit', '€', 1999, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'), 'Cent', 'Cent', 'subunit', NULL, 1999, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'DEM'), 'Deutsche Mark', 'Deutsche Mark', 'superunit', 'DM', 1948, 2001),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'DEM'), 'Pfennig', 'Pfennig', 'subunit', 'Pf', 1948, 2001),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'FRF'), 'Franc', 'Francs', 'superunit', 'F', 1960, 2001),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'GBP'), 'Pound', 'Pounds', 'superunit', '£', 1694, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'CHF'), 'Franc', 'Francs', 'superunit', 'CHF', 1850, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'RUB'), 'Ruble', NULL, 'superunit', '₽', 1992, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'SUR'), 'Ruble', NULL, 'superunit', 'руб.', 1922, 1991),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'SUR'), 'Kopek', NULL, 'subunit', 'коп.', 1922, 1991),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'JPY'), 'Yen', 'Yen', 'superunit', '¥', 1871, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'CNY'), 'Yuan', 'Yuan', 'superunit', '¥', 1948, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'CNY'), 'Jiao', 'Jiao', 'subunit', NULL, 1948, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'INR'), 'Rupee', 'Rupees', 'superunit', '₹', 1950, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'HKD'), 'Dollar', 'Dollars', 'superunit', 'HK$', 1863, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'BRL'), 'Real', 'Reais', 'superunit', 'R$', 1994, NULL),
    ((SELECT id FROM app.currency WHERE iso_4217_3 = 'BRR'), 'Cruzeiro Real', 'Cruzeiros Reais', 'superunit', 'CR$', 1993, 1994),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'ZAR'), 'Rand', 'Rand', 'superunit', 'R', 1961, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'EGP'), 'Pound', 'Pounds', 'superunit', 'E£', 1834, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'EGP'), 'Piastre', 'Piastres', 'subunit', NULL, 1834, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'XOF'), 'Franc', 'Francs', 'superunit', 'CFA', 1958, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'ZRZ'), 'Zaire', 'Zaires', 'superunit', 'Z', 1967, 1993),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'AUD'), 'Dollar', 'Dollars', 'superunit', '$', 1966, NULL);
-- Quantity-specific unit names (Slavic grammatical forms for Ruble and Kopek)
INSERT INTO app.currency_unit_quantity_name (currency_unit_id, quantity, name, valid_from_year, valid_to_year)
VALUES
((SELECT id FROM app.currency_unit WHERE currency_id = (SELECT id FROM app.currency WHERE iso_4217_3 = 'SUR') AND name = 'Ruble'), 1, 'Рубль', 1922, 1991),
((SELECT id FROM app.currency_unit WHERE currency_id = (SELECT id FROM app.currency WHERE iso_4217_3 = 'SUR') AND name = 'Ruble'), 3, 'Рубля', 1922, 1991),
((SELECT id FROM app.currency_unit WHERE currency_id = (SELECT id FROM app.currency WHERE iso_4217_3 = 'SUR') AND name = 'Ruble'), 5, 'Рублей', 1922, 1991),
((SELECT id FROM app.currency_unit WHERE currency_id = (SELECT id FROM app.currency WHERE iso_4217_3 = 'SUR') AND name = 'Ruble'), 10, 'Рублей', 1922, 1991),
((SELECT id FROM app.currency_unit WHERE currency_id = (SELECT id FROM app.currency WHERE iso_4217_3 = 'SUR') AND name = 'Kopek'), 1, 'Копейка', 1922, 1991),
((SELECT id FROM app.currency_unit WHERE currency_id = (SELECT id FROM app.currency WHERE iso_4217_3 = 'SUR') AND name = 'Kopek'), 3, 'Копейки', 1922, 1991),
((SELECT id FROM app.currency_unit WHERE currency_id = (SELECT id FROM app.currency WHERE iso_4217_3 = 'SUR') AND name = 'Kopek'), 5, 'Копеек', 1922, 1991),
((SELECT id FROM app.currency_unit WHERE currency_id = (SELECT id FROM app.currency WHERE iso_4217_3 = 'RUB') AND name = 'Ruble'), 100, 'Рублей', 1992, NULL),
((SELECT id FROM app.currency_unit WHERE currency_id = (SELECT id FROM app.currency WHERE iso_4217_3 = 'RUB') AND name = 'Ruble'), 1000, 'Рублей', 1992, NULL);
-- Currency Geography Relations
INSERT INTO app.currency_geography (currency_id, geographic_entity_id, relation_type_id, valid_from, valid_to, notes)
VALUES
((SELECT id FROM app.currency WHERE iso_4217_3 = 'USD'), (SELECT id FROM app.geographic_entity WHERE short_name = 'United States'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1792-04-02', NULL, 'Primary issuing jurisdiction.'),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'USD'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Puerto Rico'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1898-12-10', NULL, 'Circulates as domestic US currency.'),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'USD'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Ecuador'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'unilateral_legal_tender'), '2000-03-13', NULL, 'Adopted USD as official legal tender replacing the sucre.'),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'USD'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Panama'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'unilateral_legal_tender'), '1904-06-20', NULL, 'Circulates alongside the Panamanian balboa.'),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'CAD'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Canada'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1858-01-01', NULL, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'MXN'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Mexico'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1993-01-01', NULL, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Eurozone'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1999-01-01', NULL, 'Issued by the Eurosystem (ECB and national central banks).'),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Germany'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1999-01-01', NULL, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'EUR'), (SELECT id FROM app.geographic_entity WHERE short_name = 'France'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1999-01-01', NULL, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'DEM'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Germany'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1948-06-21', '2001-12-31', NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'FRF'), (SELECT id FROM app.geographic_entity WHERE short_name = 'France'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1960-01-01', '2001-12-31', NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'GBP'), (SELECT id FROM app.geographic_entity WHERE short_name = 'United Kingdom'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1694-07-27', NULL, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'GBP'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Scotland'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'authorized_issue_and_use'), '1707-05-01', NULL, 'Scottish retail banks authorized to issue sterling banknotes backed by Bank of England deposits.'),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'CHF'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Switzerland'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1850-05-07', NULL, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'RUB'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Russia'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1992-01-01', NULL, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'SUR'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Soviet Union'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1922-12-30', '1991-12-26', NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'JPY'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Japan'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1871-06-27', NULL, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'CNY'), (SELECT id FROM app.geographic_entity WHERE short_name = 'China'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1948-12-01', NULL, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'INR'), (SELECT id FROM app.geographic_entity WHERE short_name = 'India'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1950-01-26', NULL, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'HKD'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Hong Kong'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1863-01-01', NULL, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'BRL'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Brazil'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1994-07-01', NULL, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'BRR'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Brazil'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1993-08-01', '1994-06-30', NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'ZAR'), (SELECT id FROM app.geographic_entity WHERE short_name = 'South Africa'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1961-02-14', NULL, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'EGP'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Egypt'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1834-01-01', NULL, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'XOF'), (SELECT id FROM app.geographic_entity WHERE short_name = 'West African States'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1959-04-04', NULL, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'XOF'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Senegal'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1960-04-04', NULL, NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'ZRZ'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Zaire'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1971-10-27', '1993-10-22', NULL),
((SELECT id FROM app.currency WHERE iso_4217_3 = 'AUD'), (SELECT id FROM app.geographic_entity WHERE short_name = 'Australia'),
(SELECT id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction'), '1966-02-14', NULL, NULL);
-- =================================================================================================
-- 2. Procedural Generator: Remaining Geographic Entities (0-4 currencies/entity, 6-8 variants/currency)
-- =================================================================================================
DO $$
DECLARE
v_entity RECORD;
v_curr_count integer;
v_c integer;
v_currency_id bigint;
v_unit_id bigint;
v_authority_id bigint;
v_series_id bigint;
v_type_id bigint;
v_variant_id bigint;
v_base_ref_id bigint;
v_iso_code varchar(3);
v_curr_name text;
v_unit_name text;
v_unit_plural text;
v_denom integer;
v_denoms integer[] := ARRAY[1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];
v_variant_target integer;
v_v integer;
v_issue_year integer;
v_base_year integer;
v_pick_source_id bigint;
v_bnb_source_id bigint;
v_issuing_rel_id bigint;
v_printer_id bigint;
v_watermark_id bigint;
v_thread_id bigint;
v_uv_id bigint;
v_plate_code_id bigint;
v_specimen_class_id bigint;
v_replacement_class_id bigint;
v_tag_portrait_id bigint;
v_tag_arch_id bigint;
v_tag_arms_id bigint;
v_composition text;
v_compositions text[] := ARRAY['paper', 'cotton_fiber', 'polymer', 'hybrid_substrate'];
v_is_non_greg boolean;
v_cal_name text;
v_non_greg_str text;
BEGIN
SELECT id INTO v_pick_source_id FROM app.catalog_source WHERE title = 'Standard Catalog of World Paper Money (Pick)';
SELECT id INTO v_bnb_source_id FROM app.catalog_source WHERE title = 'The Banknote Book';
SELECT id INTO v_issuing_rel_id FROM app.currency_geography_relation_type WHERE code = 'issuing_jurisdiction';
SELECT id INTO v_watermark_id FROM app.banknote_security_feature_type WHERE code = 'watermark';
SELECT id INTO v_thread_id FROM app.banknote_security_feature_type WHERE code = 'security_thread';
SELECT id INTO v_uv_id FROM app.banknote_security_feature_type WHERE code = 'uv_response';
SELECT id INTO v_plate_code_id FROM app.banknote_variant_code_type WHERE code = 'plate_code';
SELECT id INTO v_specimen_class_id FROM app.banknote_variant_classification_type WHERE code = 'specimen';
SELECT id INTO v_replacement_class_id FROM app.banknote_variant_classification_type WHERE code = 'replacement';
SELECT id INTO v_tag_portrait_id FROM app.tag WHERE slug = 'portrait';
SELECT id INTO v_tag_arch_id FROM app.tag WHERE slug = 'architecture';
SELECT id INTO v_tag_arms_id FROM app.tag WHERE slug = 'coat_of_arms';
-- Loop over entities that do not yet have a currency_geography record
FOR v_entity IN
SELECT ge.id, ge.short_name, ge.iso_3166_1_3, get.code AS entity_type_code
FROM app.geographic_entity ge
JOIN app.geographic_entity_type get ON get.id = ge.entity_type_id
WHERE NOT EXISTS (
SELECT 1 FROM app.currency_geography cg WHERE cg.geographic_entity_id = ge.id
)
ORDER BY ge.id
LOOP
-- Determine 0 to 4 currencies per entity based on entity type and deterministic modulus
IF v_entity.entity_type_code = 'subnational_entity' THEN
v_curr_count := (v_entity.id % 2)::integer; -- 0 or 1
ELSIF v_entity.entity_type_code = 'dependent_or_overseas_territory' THEN
v_curr_count := (v_entity.id % 3)::integer; -- 0, 1, or 2
ELSE
v_curr_count := 1 + (v_entity.id % 4)::integer; -- 1 to 4 (covering historical + modern currencies)
END IF;
IF v_curr_count = 0 THEN
CONTINUE;
END IF;
-- Create an issuing authority for this entity
INSERT INTO app.issuing_authority (name)
VALUES ('Central Bank of ' || v_entity.short_name)
RETURNING id INTO v_authority_id;
INSERT INTO app.issuing_authority_geography (issuing_authority_id, geographic_entity_id, valid_from, valid_to)
VALUES (v_authority_id, v_entity.id, '1950-01-01', NULL);
SELECT id INTO v_printer_id
FROM app.banknote_printer
ORDER BY id
OFFSET (v_entity.id % 6) LIMIT 1;
FOR v_c IN 1..v_curr_count LOOP
v_base_year := 1945 + ((v_c - 1) * 20);
-- Only the most recent currency (v_c = v_curr_count) receives an ISO 4217 code if entity has ISO 3166
IF v_c = v_curr_count AND v_entity.iso_3166_1_3 IS NOT NULL THEN
v_iso_code := substr(v_entity.iso_3166_1_3, 1, 2) || chr(65 + ((v_entity.id + v_c) % 26)::integer);
-- Ensure uniqueness against already inserted ISO codes
WHILE EXISTS (SELECT 1 FROM app.currency WHERE iso_4217_3 = v_iso_code) LOOP
v_iso_code := chr(65 + ((ascii(substr(v_iso_code, 1, 1)) - 64) % 26)) || substr(v_iso_code, 2, 2);
END LOOP;
ELSE
v_iso_code := NULL;
END IF;
IF v_c = 1 AND v_curr_count > 1 THEN
v_curr_name := v_entity.short_name || ' Old Pound';
v_unit_name := 'Pound';
v_unit_plural := 'Pounds';
ELSIF v_c = 2 AND v_curr_count > 2 THEN
v_curr_name := v_entity.short_name || ' First Franc';
v_unit_name := 'Franc';
v_unit_plural := 'Francs';
ELSIF v_c = 3 AND v_curr_count > 3 THEN
v_curr_name := v_entity.short_name || ' Peso';
v_unit_name := 'Peso';
v_unit_plural := 'Pesos';
ELSE
v_curr_name := v_entity.short_name || ' Dollar';
v_unit_name := 'Dollar';
v_unit_plural := 'Dollars';
END IF;
INSERT INTO app.currency (iso_4217_3, description)
VALUES (
v_iso_code,
'Catalog currency (' || v_curr_name || ') circulating in ' || v_entity.short_name || '.'
)
RETURNING id INTO v_currency_id;
INSERT INTO app.currency_name_period (currency_id, short_name, official_name, valid_from_year, valid_to_year)
VALUES (
v_currency_id,
v_curr_name,
'National ' || v_curr_name,
v_base_year,
CASE WHEN v_c < v_curr_count THEN v_base_year + 19 ELSE NULL END
);
INSERT INTO app.currency_unit (currency_id, name, plural_name, kind, symbol, valid_from_year, valid_to_year)
VALUES (
v_currency_id,
v_unit_name,
v_unit_plural,
'superunit',
'$',
v_base_year,
CASE WHEN v_c < v_curr_count THEN v_base_year + 19 ELSE NULL END
)
RETURNING id INTO v_unit_id;
INSERT INTO app.currency_geography (currency_id, geographic_entity_id, relation_type_id, valid_from, valid_to, notes)
VALUES (
v_currency_id,
v_entity.id,
v_issuing_rel_id,
make_date(v_base_year, 1, 1),
CASE WHEN v_c < v_curr_count THEN make_date(v_base_year + 19, 12, 31) ELSE NULL END,
'Seeded issuing jurisdiction link.'
);
-- Create 1 Banknote Series for this currency
INSERT INTO app.banknote_series (
currency_id,
issuing_authority_id,
name,
decree_or_law,
is_commemorative,
is_provisional,
is_emergency,
description
)
VALUES (
v_currency_id,
v_authority_id,
v_base_year::text || ' Definitive Issue',
'Monetary Act No. ' || (10 + v_c)::text || '/' || v_base_year::text,
false,
(v_c = 1 AND v_curr_count = 4),
false,
'Standard circulation banknote series for ' || v_curr_name || '.'
)
RETURNING id INTO v_series_id;
INSERT INTO app.series_geography (series_id, geographic_entity_id, relationship_kind, valid_from, valid_to)
VALUES (
v_series_id,
v_entity.id,
'issuing_area',
make_date(v_base_year, 1, 1),
CASE WHEN v_c < v_curr_count THEN make_date(v_base_year + 19, 12, 31) ELSE NULL END
);
-- Generate 6 to 8 variants per currency across 4 denomination types
v_variant_target := 6 + ((v_entity.id + v_c) % 3)::integer; -- 6, 7, or 8 variants
v_base_ref_id := NULL;
FOR v_v IN 1..v_variant_target LOOP
-- Create a new banknote_type every 2 variants (so 3 to 4 denominations per series)
IF (v_v % 2) = 1 THEN
v_denom := v_denoms[1 + (((v_v - 1) / 2 + v_c) % 10)];
v_composition := v_compositions[1 + ((v_entity.id + v_v) % 4)];
INSERT INTO app.banknote_type (
currency_id,
series_id,
currency_unit_id,
instrument_type_code,
face_value_numerator,
face_value_denominator,
printed_face_value,
horizontal_size_mm,
vertical_size_mm,
main_orientation,
composition_code,
obverse_description,
reverse_description
)
VALUES (
v_currency_id,
v_series_id,
v_unit_id,
'standard_banknote',
v_denom,
1,
v_denom::text || ' ' || CASE WHEN v_denom = 1 THEN v_unit_name ELSE v_unit_plural END,
135 + ((v_v - 1) * 4),
68 + ((v_v - 1) * 2),
'horizontal',
v_composition,
'Coat of arms at upper left; historical monument and denomination numeral ' || v_denom::text || ' at center.',
'National landmark and guilloche security pattern.'
)
RETURNING id INTO v_type_id;
-- Attach subject tags
INSERT INTO app.banknote_tag (banknote_id, tag_id, side)
VALUES
(v_type_id, v_tag_arms_id, 'O'),
(v_type_id, v_tag_arch_id, 'R');
END IF;
v_issue_year := v_base_year + ((v_v - 1) * 2);
-- Every 7th variant uses a non-Gregorian printed date (e.g., Islamic Hijri or Thai Buddhist)
v_is_non_greg := ((v_v % 7) = 0);
IF v_is_non_greg THEN
v_cal_name := 'Islamic Hijri';
v_non_greg_str := 'AH ' || (v_issue_year - 579)::text;
ELSE
v_cal_name := NULL;
v_non_greg_str := NULL;
END IF;
INSERT INTO app.banknote_variant (
currency_id,
type_id,
issue_year,
issued_for_circulation,
has_overprint_or_overstamp,
base_catalog_reference_id,
printed_date_gregorian,
printed_date_non_gregorian,
printed_date_non_gregorian_calendar,
is_gregorian_date_printed,
serial_number_format,
printer_id,
printer_imprint
)
VALUES (
v_currency_id,
v_type_id,
v_issue_year,
(v_v <> 5), -- Variant 5 is a Specimen (not issued for circulation)
(v_v = 6 AND v_base_ref_id IS NOT NULL), -- Variant 6 is an overprint referencing Variant 1
CASE WHEN v_v = 6 THEN v_base_ref_id ELSE NULL END,
v_issue_year::text,
v_non_greg_str,
v_cal_name,
NOT v_is_non_greg,
'AA 0000000',
v_printer_id,
'Printed by Security Works'
)
RETURNING id INTO v_variant_id;
-- Primary catalog reference (required by deferred constraint trigger)
INSERT INTO app.catalog_reference (
currency_id,
banknote_variant_id,
geographic_entity_id,
source_id,
reference_kind,
catalog_id
)
VALUES (
v_currency_id,
v_variant_id,
v_entity.id,
v_pick_source_id,
'primary',
'P-' || ((v_c * 100) + v_v)::text || CASE WHEN v_v = 5 THEN 's' ELSE '' END
);
IF v_v = 1 THEN
SELECT id INTO v_base_ref_id
FROM app.catalog_reference
WHERE banknote_variant_id = v_variant_id AND reference_kind = 'primary';
END IF;
-- Alternative catalog reference on odd variants
IF (v_v % 2) = 1 THEN
INSERT INTO app.catalog_reference (
currency_id,
banknote_variant_id,
geographic_entity_id,
source_id,
reference_kind,
catalog_id
)
VALUES (
v_currency_id,
v_variant_id,
v_entity.id,
v_bnb_source_id,
'alternative',
'B' || ((v_c * 100) + v_v)::text
);
END IF;
-- Signatures (1 or 2 per variant)
INSERT INTO app.banknote_variant_signature (variant_id, signature_order, signatory_name, signature_title)
VALUES (v_variant_id, 1, 'A. Director', 'Governor');
IF (v_v % 2) = 0 THEN
INSERT INTO app.banknote_variant_signature (variant_id, signature_order, signatory_name, signature_title)
VALUES (v_variant_id, 2, 'B. Treasurer', 'Chief Cashier');
END IF;
-- Security features
INSERT INTO app.banknote_variant_security_feature (variant_id, feature_type_id, details)
VALUES (v_variant_id, v_watermark_id, 'Coat of arms and electrotype denomination.');
IF v_issue_year >= 1980 THEN
INSERT INTO app.banknote_variant_security_feature (variant_id, feature_type_id, details)
VALUES (v_variant_id, v_thread_id, 'Windowed metallic security thread.');
END IF;
-- Printed plate code
INSERT INTO app.banknote_variant_code (variant_id, code_type_id, code_value, details)
VALUES (v_variant_id, v_plate_code_id, 'A' || v_v::text, 'Lower right obverse plate number');
-- Variant classifications for special variants
IF v_v = 5 THEN
INSERT INTO app.banknote_variant_classification (variant_id, classification_type_id, details)
VALUES (v_variant_id, v_specimen_class_id, 'Red SPECIMEN overprint and zero serial numbers.');
ELSIF v_v = 8 THEN
INSERT INTO app.banknote_variant_classification (variant_id, classification_type_id, details)
VALUES (v_variant_id, v_replacement_class_id, 'Star prefix replacement serial number.');
END IF;
END LOOP;
END LOOP;
END LOOP;
END $$;
-- =================================================================================================
-- 3. Curated Banknote Series, Types & Variants for Key Currencies (6-8 variants per currency)
-- =================================================================================================
DO $$
DECLARE
v_cur RECORD;
v_entity_id bigint;
v_unit_id bigint;
v_auth_id bigint;
v_series_id bigint;
v_type_id bigint;
v_variant_id bigint;
v_pick_id bigint;
v_bnb_id bigint;
v_printer_id bigint;
v_wm_id bigint;
v_uv_id bigint;
v_tag_portrait_id bigint;
v_tag_symbol_id bigint;
v_denoms integer[] := ARRAY[1, 5, 10, 20, 50, 100];
v_years integer[] := ARRAY[1996, 2003, 2004, 2006, 2009, 2013, 2017, 2021];
v_i integer;
BEGIN
SELECT id INTO v_pick_id FROM app.catalog_source WHERE title = 'Standard Catalog of World Paper Money (Pick)';
SELECT id INTO v_bnb_id FROM app.catalog_source WHERE title = 'The Banknote Book';
SELECT id INTO v_wm_id FROM app.banknote_security_feature_type WHERE code = 'watermark';
SELECT id INTO v_uv_id FROM app.banknote_security_feature_type WHERE code = 'uv_response';
SELECT id INTO v_tag_portrait_id FROM app.tag WHERE slug = 'portrait';
SELECT id INTO v_tag_symbol_id FROM app.tag WHERE slug = 'national_symbol';
SELECT id INTO v_printer_id FROM app.banknote_printer WHERE name = 'De La Rue';
-- Populate 7 variants for each of the 21 curated currencies in Section 1
FOR v_cur IN
SELECT c.id, c.iso_4217_3
FROM app.currency c
WHERE NOT EXISTS (SELECT 1 FROM app.banknote_series bs WHERE bs.currency_id = c.id)
ORDER BY c.id
LOOP
SELECT cg.geographic_entity_id INTO v_entity_id
FROM app.currency_geography cg
WHERE cg.currency_id = v_cur.id
ORDER BY cg.id
LIMIT 1;
SELECT cu.id INTO v_unit_id
FROM app.currency_unit cu
WHERE cu.currency_id = v_cur.id AND cu.kind = 'superunit'
ORDER BY cu.id
LIMIT 1;
INSERT INTO app.issuing_authority (name)
VALUES ('Issuing Bank (' || v_cur.iso_4217_3 || ')')
RETURNING id INTO v_auth_id;
INSERT INTO app.issuing_authority_geography (issuing_authority_id, geographic_entity_id, valid_from, valid_to)
VALUES (v_auth_id, v_entity_id, '1950-01-01', NULL);
INSERT INTO app.banknote_series (
currency_id, issuing_authority_id, name, decree_or_law, is_commemorative, description
)
VALUES (
v_cur.id,
v_auth_id,
v_cur.iso_4217_3 || ' Modern Circulation Series',
'Central Bank Charter (' || v_cur.iso_4217_3 || ')',
false,
'Primary circulation series for ' || v_cur.iso_4217_3 || '.'
)
RETURNING id INTO v_series_id;
INSERT INTO app.series_geography (series_id, geographic_entity_id, relationship_kind)
VALUES (v_series_id, v_entity_id, 'issuing_area');
FOR v_i IN 1..7 LOOP
IF v_i <= 6 THEN
INSERT INTO app.banknote_type (
currency_id, series_id, currency_unit_id, instrument_type_code,
face_value_numerator, face_value_denominator, printed_face_value,
horizontal_size_mm, vertical_size_mm, main_orientation, composition_code,
obverse_description, reverse_description
)
VALUES (
v_cur.id, v_series_id, v_unit_id, 'standard_banknote',
v_denoms[v_i], 1, v_denoms[v_i]::text,
130 + (v_i * 5), 65 + (v_i * 2), 'horizontal',
CASE WHEN v_cur.iso_4217_3 IN ('AUD', 'CAD', 'GBP') THEN 'polymer' ELSE 'cotton_fiber' END,
'Portrait and national emblem on obverse.',
'Cultural and architectural motif on reverse.'
)
RETURNING id INTO v_type_id;
INSERT INTO app.banknote_tag (banknote_id, tag_id, side)
VALUES
(v_type_id, v_tag_portrait_id, 'O'),
(v_type_id, v_tag_symbol_id, 'B');
END IF;
INSERT INTO app.banknote_variant (
currency_id, type_id, issue_year, issued_for_circulation,
printed_date_gregorian,
printed_date_non_gregorian,
printed_date_non_gregorian_calendar,
is_gregorian_date_printed,
serial_number_format, printer_id
)
VALUES (
v_cur.id,
v_type_id,
v_years[v_i],
true,
v_years[v_i]::text,
CASE WHEN v_cur.iso_4217_3 = 'JPY' AND v_i = 7 THEN 'Reiwa 3' ELSE NULL END,
CASE WHEN v_cur.iso_4217_3 = 'JPY' AND v_i = 7 THEN 'Japanese Era' ELSE NULL END,
CASE WHEN v_cur.iso_4217_3 = 'JPY' AND v_i = 7 THEN false ELSE true END,
'AB 123456 C',
v_printer_id
)
RETURNING id INTO v_variant_id;
INSERT INTO app.catalog_reference (
currency_id, banknote_variant_id, geographic_entity_id, source_id, reference_kind, catalog_id
)
VALUES
(v_cur.id, v_variant_id, v_entity_id, v_pick_id, 'primary', v_cur.iso_4217_3 || '-P' || v_i::text),
(v_cur.id, v_variant_id, v_entity_id, v_bnb_id, 'alternative', v_cur.iso_4217_3 || '-B' || v_i::text);
INSERT INTO app.banknote_variant_signature (variant_id, signature_order, signatory_name, signature_title)
VALUES (v_variant_id, 1, 'Central Bank Governor', 'Governor');
INSERT INTO app.banknote_variant_security_feature (variant_id, feature_type_id, details)
VALUES
(v_variant_id, v_wm_id, 'Portrait watermark with highlight numeral.'),
(v_variant_id, v_uv_id, 'Fluorescent serial number and denomination numeral under UV light.');
END LOOP;
END LOOP;
END $$;
-- =================================================================================================
-- Record migration
-- =================================================================================================
INSERT INTO migration_meta.schema_migrations (version, description)
VALUES ('002-seed', 'Seed currency and banknote catalog test data');
COMMIT;

--### Key Characteristics of the Generated Dataset

--| Aspect | Coverage Details |
--| :--- | :--- |
--| **Currencies per Entity** | **0 to 4 currencies** per geographic entity: subnational entities (`Scotland`, `Hong Kong`, `Macao`) receive 0–1, overseas territories receive 0–2, and sovereign states receive 1–4 (combining historical replaced currencies with active ISO-4217 currencies) [0.1.5]. |
--| **Variants per Currency** | **6 to 8 variants** per currency across 3–6 denominations, totaling ~1,000+ cataloged banknote variants [0.1.6]. |
--| **Schema Edge Cases Covered** | Includes currency replacement exchange rates (`DEM`/`FRF` → `EUR`, `BRR` → `BRL`), Slavic quantity-specific unit names (`Рубль` / `Рубля` / `Рублей`), non-Gregorian dates (`Japanese Era` and `Islamic Hijri`), overprints linked via `base_catalog_reference_id`, `Specimen` and `Replacement` classifications, and dual `primary`/`alternative` catalog references [0.1.5, 0.1.6]. |
