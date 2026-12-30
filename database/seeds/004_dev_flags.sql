BEGIN;

-- =================================================================================================
-- Geographic Entity Flags (Covers all 78 entities + major historical flag changes)
-- =================================================================================================

INSERT INTO app.geographic_entity_flag (
    geographic_entity_id,
    storage_key,
    valid_from_year,
    valid_to_year,
    notes
)
VALUES
    -- ---------------------------------------------------------------------------------------------
    -- AFRICA
    -- ---------------------------------------------------------------------------------------------
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Egypt'), 'egy-1923.svg', 1923, 1958, 'Green flag with white crescent and three stars (Kingdom / early Republic).'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Egypt'), 'egy-1984.svg', 1984, NULL, 'Current red-white-black tricolor with the golden Eagle of Saladin.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Nigeria'), 'nga-1960.svg', 1960, NULL, 'Green-white-green vertical triband adopted at independence.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'South Africa'), 'zaf-1928.svg', 1928, 1994, 'Oranje, Blanje, Blou flag used during the Union and Apartheid eras.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'South Africa'), 'zaf-1994.svg', 1994, NULL, 'Current six-color Y-shaped flag adopted after the end of Apartheid.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Kenya'), 'ken-1963.svg', 1963, NULL, 'Black-red-green horizontal tricolor with Maasai shield and spears.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Morocco'), 'mar-1915.svg', 1915, NULL, 'Red field with green interlaced pentagram (Seal of Solomon).'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Ethiopia'), 'eth-1996.svg', 1996, NULL, 'Green-yellow-red tricolor with central blue disc and yellow pentagram.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Ghana'), 'gha-1957.svg', 1957, NULL, 'Red-gold-green tricolor with central black five-pointed star.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Algeria'), 'dza-1962.svg', 1962, NULL, 'Vertical green and white bicolor with red crescent and star.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Democratic Republic of the Congo'), 'cod-1997.svg', 1997, 2006, 'Royal blue flag with one large yellow star and six smaller stars.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Democratic Republic of the Congo'), 'cod-2006.svg', 2006, NULL, 'Sky blue flag with red diagonal stripe fimbriated in yellow and single yellow star.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Zaire'), 'zaire-1971.svg', 1971, 1997, 'Green flag with yellow disc and flaming torch emblem.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Senegal'), 'sen-1960.svg', 1960, NULL, 'Green-yellow-red vertical tricolor with central green star.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Cameroon'), 'cmr-1975.svg', 1975, NULL, 'Green-red-yellow vertical tricolor with single central yellow star.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Saint Helena'), 'shn-1984.svg', 1984, NULL, 'British Blue Ensign defaced with the coat of arms of Saint Helena.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'West African States'), 'west_african_states-1994.svg', 1994, NULL, 'Emblem/flag of UEMOA / BCEAO.'),

    -- ---------------------------------------------------------------------------------------------
    -- NORTH AMERICA
    -- ---------------------------------------------------------------------------------------------
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'United States'), 'usa-1912.svg', 1912, 1959, '48-star flag of the United States.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'United States'), 'usa-1960.svg', 1960, NULL, 'Current 50-star flag of the United States.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Canada'), 'can-1921.svg', 1921, 1965, 'Canadian Red Ensign used prior to the Maple Leaf flag.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Canada'), 'can-1965.svg', 1965, NULL, 'Current red-white-red triband with stylized 11-point maple leaf.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Mexico'), 'mex-1968.svg', 1968, NULL, 'Green-white-red tricolor with current national coat of arms.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Cuba'), 'cub-1902.svg', 1902, NULL, 'Blue and white stripes with red equilateral triangle and white star.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Jamaica'), 'jam-1962.svg', 1962, NULL, 'Gold diagonal cross dividing green and black triangles.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Costa Rica'), 'cri-1906.svg', 1906, NULL, 'Blue-white-red-white-blue horizontal stripes.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Panama'), 'pan-1925.svg', 1925, NULL, 'Quartered white, red, and blue flag with blue and red stars.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Bahamas'), 'bhs-1973.svg', 1973, NULL, 'Aquamarine and gold stripes with black equilateral triangle.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Barbados'), 'brb-1966.svg', 1966, NULL, 'Ultramarine and gold vertical triband with black trident head.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Bermuda'), 'bmu-1910.svg', 1910, NULL, 'British Red Ensign defaced with the coat of arms of Bermuda.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Cayman Islands'), 'cym-1999.svg', 1999, NULL, 'British Blue Ensign with the Cayman Islands coat of arms.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Puerto Rico'), 'pri-1952.svg', 1952, NULL, 'Red and white stripes with blue triangle and single white star.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Eastern Caribbean States'), 'eastern_caribbean_states-1983.svg', 1983, NULL, 'Emblem/flag of the Eastern Caribbean Currency Union (ECCB).'),

    -- ---------------------------------------------------------------------------------------------
    -- SOUTH AMERICA
    -- ---------------------------------------------------------------------------------------------
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Brazil'), 'bra-1889.svg', 1889, 1960, '21-star republican flag of the United States of Brazil.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Brazil'), 'bra-1992.svg', 1992, NULL, 'Current 27-star green and yellow flag of Brazil.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Argentina'), 'arg-1818.svg', 1818, NULL, 'Light blue and white horizontal triband with the Sun of May.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Chile'), 'chl-1817.svg', 1817, NULL, 'White and red horizontal bands with blue canton and white star.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Colombia'), 'col-1861.svg', 1861, NULL, 'Yellow, blue, and red horizontal tricolor (2:1:1 ratio).'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Peru'), 'per-1825.svg', 1825, NULL, 'Red-white-red vertical triband.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Venezuela'), 'ven-1954.svg', 1954, 2006, 'Yellow-blue-red tricolor with arc of seven white stars.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Venezuela'), 'ven-2006.svg', 2006, NULL, 'Yellow-blue-red tricolor with arc of eight white stars.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Ecuador'), 'ecu-1900.svg', 1900, NULL, 'Yellow-blue-red tricolor with Ecuadorian coat of arms.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Bolivia'), 'bol-1851.svg', 1851, NULL, 'Red-yellow-green horizontal tricolor.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Uruguay'), 'ury-1830.svg', 1830, NULL, 'White and blue horizontal stripes with Sun of May in canton.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Paraguay'), 'pry-2013.svg', 2013, NULL, 'Red-white-blue tricolor with updated national emblem.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Suriname'), 'sur-1975.svg', 1975, NULL, 'Green, white, and red horizontal bands with central yellow star.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Falkland Islands'), 'flk-1999.svg', 1999, NULL, 'British Blue Ensign with the Falkland Islands coat of arms.'),

    -- ---------------------------------------------------------------------------------------------
    -- ASIA
    -- ---------------------------------------------------------------------------------------------
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'China'), 'chn-1949.svg', 1949, NULL, 'Red field with five yellow stars in the canton.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Japan'), 'jpn-1870.svg', 1870, 1999, 'Traditional Hinomaru flag (Empire of Japan / post-war era).'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'Japan'), 'jpn-1999.svg', 1999, NULL, 'Standardized proportions and brighter crimson disc (Act on National Flag and Anthem).'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'India'), 'ind-1947.svg', 1947, NULL, 'Saffron-white-green tricolor with navy blue Ashoka Chakra.'),
    ((SELECT id FROM app.geographic_entity WHERE short_name = 'South Korea'), 'kor-1997.svg', 1997, NULL, 'White field with red-blue Taegeuk and four black trigrams.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Indonesia'), 'idn-1945.svg', 1945, NULL, 'Sang Saka Merah-Putih (red and white horizontal bicolor).'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Thailand'), 'tha-1917.svg', 1917, NULL, 'Thong Trairong (red-white-blue-white-red horizontal stripes).'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Vietnam'), 'vnm-1955.svg', 1955, NULL, 'Red field with large central yellow five-pointed star.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Singapore'), 'sgp-1959.svg', 1959, NULL, 'Red and white horizontal bicolor with white crescent and five stars.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Malaysia'), 'mys-1963.svg', 1963, NULL, 'Jalur Gemilang (14 red and white stripes with blue canton, crescent, and 14-point star).'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Saudi Arabia'), 'sau-1973.svg', 1973, NULL, 'Green field with white Shahada inscription and sword.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Iran'), 'irn-1964.svg', 1964, 1980, 'Green-white-red tricolor with Lion and Sun emblem (Imperial State of Iran).'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Iran'), 'irn-1980.svg', 1980, NULL, 'Green-white-red tricolor with red Islamic Republic emblem and Kufic script.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Kazakhstan'), 'kaz-1992.svg', 1992, NULL, 'Sky blue field with golden sun, steppe eagle, and ornamental hoist pattern.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Hong Kong'), 'hkg-1997.svg', 1997, NULL, 'Red field with stylized white five-petal Bauhinia flower.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Macao'), 'mac-1999.svg', 1999, NULL, 'Light green field with white lotus flower, bridge, water, and five yellow stars.'),
-- ---------------------------------------------------------------------------------------------
-- EUROPE
-- ---------------------------------------------------------------------------------------------
((SELECT id FROM app.geographic_entity WHERE short_name = 'United Kingdom'), 'gbr-1801.svg', 1801, NULL, 'Union Jack combining crosses of St George, St Andrew, and St Patrick.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Germany'), 'deu-1949.svg', 1949, NULL, 'Black-red-gold horizontal tricolor of the Federal Republic of Germany.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'France'), 'fra-1794.svg', 1794, NULL, 'Blue-white-red vertical tricolor.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Italy'), 'ita-1861.svg', 1861, 1946, 'Green-white-red tricolor defaced with the House of Savoy shield (Kingdom of Italy).'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Italy'), 'ita-1946.svg', 1946, NULL, 'Plain green-white-red vertical tricolor of the Italian Republic.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Spain'), 'esp-1981.svg', 1981, NULL, 'Red-yellow-red horizontal triband with current constitutional coat of arms.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Switzerland'), 'che-1889.svg', 1889, NULL, 'Square red field with upright white cross.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Sweden'), 'swe-1906.svg', 1906, NULL, 'Blue field with yellow Nordic cross.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Poland'), 'pol-1919.svg', 1919, NULL, 'White and red horizontal bicolor.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Russia'), 'rus-1991.svg', 1991, 1993, 'White-azure-scarlet tricolor (1:2 ratio) used immediately post-USSR.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Russia'), 'rus-1993.svg', 1993, NULL, 'Current white-blue-red horizontal tricolor (2:3 ratio).'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Turkey'), 'tur-1936.svg', 1936, NULL, 'Red field with white star and crescent (Turkish Flag Law).'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Soviet Union'), 'sun-1955.svg', 1955, 1991, 'Red field with gold hammer, sickle, and star in canton.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Czechoslovakia'), 'csk-1920.svg', 1920, 1992, 'White and red horizontal bicolor with blue triangle at the hoist.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Czechia'), 'cze-1993.svg', 1993, NULL, 'Retained the former Czechoslovak flag following dissolution.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Scotland'), 'scotland-1542.svg', 1542, NULL, 'Saltire (white diagonal cross on a blue field).'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Eurozone'), 'eurozone-1999.svg', 1999, NULL, 'Flag of Europe (circle of twelve golden stars on azure blue).'),
-- ---------------------------------------------------------------------------------------------
-- OCEANIA
-- ---------------------------------------------------------------------------------------------
((SELECT id FROM app.geographic_entity WHERE short_name = 'Australia'), 'aus-1908.svg', 1908, NULL, 'Blue Ensign with seven-pointed Commonwealth Star and Southern Cross.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'New Zealand'), 'nzl-1902.svg', 1902, NULL, 'Blue Ensign with four red stars fimbriated in white.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Fiji'), 'fji-1970.svg', 1970, NULL, 'Light blue Ensign defaced with the shield from Fiji''s coat of arms.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Papua New Guinea'), 'png-1971.svg', 1971, NULL, 'Diagonally divided red and black flag with Raggiana bird-of-paradise and Southern Cross.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Samoa'), 'wsm-1949.svg', 1949, NULL, 'Red field with blue canton bearing the Southern Cross.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Tonga'), 'ton-1875.svg', 1875, NULL, 'Red field with white canton bearing a red couped cross.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Solomon Islands'), 'slb-1977.svg', 1977, NULL, 'Blue and green triangles divided by yellow diagonal band, with five white stars.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Vanuatu'), 'vut-1980.svg', 1980, NULL, 'Red and green bands divided by black and yellow Y-shape, with boar''s tusk emblem.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'Cook Islands'), 'cok-1979.svg', 1979, NULL, 'Blue Ensign with a ring of 15 white stars in the fly.'),
((SELECT id FROM app.geographic_entity WHERE short_name = 'French Polynesia'), 'pyf-1984.svg', 1984, NULL, 'Red-white-red horizontal triband with central outrigger canoe emblem.');
-- =================================================================================================
-- Record migration
-- =================================================================================================
INSERT INTO migration_meta.schema_migrations (version, description)
VALUES ('004-seed', 'Seed historical and current flags for all geographic entities');
COMMIT;