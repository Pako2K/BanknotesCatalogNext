BEGIN;

INSERT INTO app.continent (code, display_name, sort_order)
VALUES
    ('europe', 'Europe', 5),
    ('asia', 'Asia', 4),
    ('africa', 'Africa', 1),
    ('oceania', 'Oceania', 6),
    ('north_america', 'North America', 2),
    ('south_america', 'South America', 3);

INSERT INTO app.geographic_entity_type (code, display_name, description, sort_order)
VALUES
    ('state', 'State', 'An entity organized and operating as a state for this catalog. This type does not determine international recognition or settle sovereignty.', 1),
    ('subnational_entity', 'Subdivision', 'A constituent area within a state, such as a province, state, region, or municipality, rather than a separate sovereign entity.', 2),
    ('dependent_or_overseas_territory', 'Territory', 'A territory with a distinct political or administrative status associated with another state, including colonies, overseas territories, dependencies, and protectorates.', 3),
    ('supranational_union', 'Supranational union', 'An organization or union whose members have established shared authority across national boundaries, such as an economic or monetary union.', 4),
    ('other', 'Other', 'A catalog-relevant geographic or political entity that does not fit the other types, including a named region when needed for catalog associations.', 5);

INSERT INTO app.geographic_entity_relation_type (code, display_name, description, sort_order)
VALUES
    ('renamed_successor_of', 'Renamed successor of', 'The subject is a new entity established as the renamed successor to the object.', 1),
    ('successor_of', 'Successor of', 'The subject succeeds to some or all of the political continuity of the object.', 2),
    ('split_from', 'Split from', 'The subject is one entity created by the division of the object.', 3),
    ('merged_into', 'Merged into', 'The subject ceased to exist through merger into the object, which continues or results.', 4),
    ('independent_from', 'Independent from', 'The subject became independent from the object.', 5),
    ('formed_from', 'Formed from', 'The subject was formed from one or more objects.', 6),
    ('incorporated_into', 'Incorporated into', 'The subject entity was formally incorporated into the object during the stated period.', 7),
    ('territory_transferred_to', 'Territory transferred to', 'The subject, representing a separately cataloged territory, was transferred to the object.', 8),
    ('part_of', 'Part of', 'The subject was a constituent or subnational part of the object during the stated period.', 9),
    ('member_of', 'Member of', 'The subject was a member of the object, such as a confederation or supranational union; membership does not imply loss of state identity.', 10),
    ('administered_by', 'Administered by', 'The subject was administered by the object; this records administration, not necessarily legal sovereignty. Multiple rows can represent joint administration.', 11),
    ('occupied_by', 'Occupied by', 'The subject was under military occupation by the object; this does not assert legal sovereignty.', 12),
    ('dependent_on', 'Dependent on', 'The subject had a dependency, protectorate, or similar political relationship with the object.', 13),
    ('claims_sovereignty_over', 'Claims sovereignty over', 'The subject claimed sovereignty over the object; multiple and conflicting claims may coexist.', 14);

INSERT INTO app.currency_geography_relation_type (code, display_name, description, sort_order)
VALUES
    ('issuing_jurisdiction', 'Issuing jurisdiction', 'The entity is an official issuing jurisdiction for this currency, alone or jointly. This identifies the jurisdiction, not the authority or the scope of any particular banknote series.', 1),
    ('authorized_issue_and_use', 'Authorized to issue and use', 'A formal arrangement authorizes the entity to issue this currency and adopt it for official use. Specific limits on issuing banknotes or coins can be recorded in notes.', 2),
    ('agreement_legal_tender', 'Legal tender by agreement', 'A formal arrangement allows this entity to use the currency as legal tender, without recording an authorization for the entity to issue it.', 3),
    ('unilateral_legal_tender', 'Unilateral legal tender', 'The entity declares the currency to be legal tender without a formal agreement with the currency issuer.', 4);

INSERT INTO app.banknote_security_feature_type (code, display_name, description, sort_order)
VALUES
    ('watermark', 'Watermark', 'A watermark visible when the note is viewed against light.', 1),
    ('security_thread', 'Security thread', 'A thread embedded in or applied to the note paper.', 2),
    ('uv_response', 'Ultraviolet response', 'A feature that fluoresces, absorbs, or otherwise responds under ultraviolet light.', 3),
    ('other', 'Other security feature', 'Another security feature not covered by the listed kinds.', 4);

INSERT INTO app.banknote_instrument_type (code, display_name, description, sort_order)
VALUES
    ('standard_banknote', 'Standard banknote', 'A conventional paper currency note; the default instrument form.', 1),
    ('treasury_note', 'Treasury note', 'A government-issued note identified as a Treasury or similar public-debt note.', 2),
    ('treasury_bill', 'Treasury bill', 'A short-term government bill or similar paper debt instrument.', 3),
    ('check', 'Check', 'A written order to pay from an account, including personal, certified, cashier''s, government, or similar checks.', 4),
    ('bond', 'Bond', 'A paper debt security, including bearer, government, savings, or war bonds catalogued with currency.', 5),
    ('certificate', 'Certificate', 'A paper certificate representing a monetary claim or redemption value, such as a gold, silver, currency, or deposit certificate.', 6),
    ('voucher', 'Voucher', 'A paper claim redeemable for a specified amount, goods, or services, including special-purpose payment vouchers.', 7),
    ('money_order', 'Money order', 'A prepaid paper payment order, including postal money orders.', 8),
    ('promissory_note', 'Promissory note', 'A written promise by its issuer to pay a stated amount.', 9),
    ('bill_of_exchange', 'Bill of exchange', 'A written order directing another party to pay a stated amount; excludes checks classified under Check.', 10),
    ('coupon', 'Coupon', 'A detachable paper claim for interest, dividends, or another payment associated with a security or issue.', 11),
    ('scrip', 'Scrip', 'A temporary or local paper substitute for money, often limited to an issuer or community.', 12),
    ('paper_token', 'Paper token', 'A paper token used as a local or emergency substitute for money.', 13),
    ('stamp_money', 'Stamp used as money', 'A postage, revenue, or similar stamp used as currency.', 14),
    ('other', 'Other paper instrument', 'A paper monetary instrument not represented by the listed forms.', 15);

INSERT INTO app.banknote_composition_type (code, display_name, description, sort_order)
VALUES
    ('cotton_fiber', 'Cotton fiber', 'A banknote substrate made primarily from cotton fibers.', 5),
    ('paper', 'Paper', 'A conventional cellulose-paper substrate not otherwise classified as a hybrid.', 1),
    ('polymer', 'Polymer', 'A banknote substrate made from synthetic polymer film.', 2),
    ('hybrid_tm', 'Hybrid™', 'A banknote substrate identified by the Hybrid™ trade name.', 3),
    ('hybrid_substrate', 'Hybrid substrate', 'A composite substrate combining multiple material layers or components without a specific brand classification.', 4),
    ('tyvek', 'Tyvek', 'A nonwoven high-density polyethylene substrate marketed as Tyvek.', 6),
    ('silk', 'Silk', 'A banknote substrate made wholly or partly with silk fibers.', 7);

INSERT INTO app.banknote_variant_code_type (code, display_name, description, sort_order)
VALUES
    ('plate_code', 'Plate code', 'A plate, printing, or production code shown on the banknote.', 1),
    ('country_code', 'Country code', 'A country or territory code shown on a shared-currency banknote.', 2),
    ('issuing_authority_code', 'Issuing authority code', 'A code identifying an issuing authority on the banknote.', 3),
    ('other', 'Other code', 'Another identifying code shown on the banknote.', 4);

INSERT INTO app.banknote_variant_classification_type (code, display_name, description, sort_order)
VALUES
    ('specimen', 'Specimen', 'A note produced or marked as a specimen rather than for ordinary circulation.', 1),
    ('proof', 'Proof', 'A trial or proof printing associated with note production.', 2),
    ('remainder', 'Remainder', 'An unissued note remaining from a print run or issue.', 3),
    ('replacement', 'Replacement', 'A note issued to replace notes with defective or otherwise designated serials.', 4),
    ('error', 'Error note', 'A note with a production or printing error.', 5),
    ('numismatic_product', 'Numismatic product', 'A product issued primarily for collectors rather than ordinary circulation.', 6),
    ('other', 'Other classification', 'Another catalog-relevant classification of the note.', 7);
 
INSERT INTO app.calendar_type (name, description) 
VALUES
    ('Gregorian', 'Gregorian calendar. International civil calendar and the primary official calendar used by most countries worldwide.'),
    ('Solar Hijri', 'Solar Hijri (Persian/Iranian) calendar. Official civil calendar of Iran and Afghanistan.'),
    ('Islamic Hijri', 'Islamic Hijri calendar. Lunar calendar used officially in Saudi Arabia and for religious purposes throughout the Muslim world.'),
    ('Thai Buddhist', 'Thai Solar (Buddhist Era) calendar. Official calendar of Thailand, based on the Gregorian calendar with Buddhist Era year numbering.'),
    ('Japanese Era', 'Japanese era calendar. Officially used in Japan alongside the Gregorian calendar, currently in the Reiwa era.'),
    ('Minguo', 'Minguo calendar, also known as the Republic of China era. Used in Taiwan (Republic of China), counting years from 1912.'),
    ('Juche', 'Juche calendar. Official calendar system of North Korea, counting years from the birth of Kim Il Sung.'),
    ('Dangi', 'Dangi (Dangun) calendar. Official calendar system of South Korea from 1948 to 1961, counting years from the legendary founding of Gojoseon in 2333 BCE.'),
    ('Ethiopian', 'Ethiopian calendar. Official civil calendar of Ethiopia, with its own era and month structure.'),
    ('Shaka', 'Shaka calendar (Indian National Calendar). Official national calendar of India used for certain government publications and communications.'),
    ('Hebrew', 'Hebrew calendar. Officially recognized in Israel for religious observances, holidays and certain state functions.'),
    ('French Republican', 'French Republican calendar. Official calendar of France from 1793 to 1805 and briefly reused by the Paris Commune in 1871.');

INSERT INTO app.tag (name, slug, parent_tag_id) 
VALUES
    ('People','people',NULL),
    ('Animals','animals',NULL),
    ('Plants','plants',NULL),
    ('Architecture','architecture',NULL),
    ('Transport','transport',NULL),
    ('Geography','geography',NULL),
    ('National Symbol','national_symbol',NULL),
    ('Industry','industry',NULL),
    ('Science','science',NULL),
    ('Culture','culture',NULL),
    ('Sport','sport',NULL),
    ('Currency Symbolism','currency_symbolism',NULL),
    ('Portrait','portrait',NULL),
    ('Royal Family','royal_family',NULL),
    ('Military Theme','military_theme',NULL),
    ('Wildlife','wildlife',NULL),
    ('UNESCO Site','unesco_site',NULL),
    ('Independence','independence',NULL),
    ('Revolution','revolution',NULL),
    ('Constitution','constitution',NULL),
    ('Coronation','coronation',NULL),
    ('Commemorative Issue','commemorative_issue',NULL),
    ('Anniversary','anniversary',NULL),
    ('Religion','religion',NULL),
    ('Peace','peace',NULL),
    ('Freedom','freedom',NULL),
    ('National Hero','national_hero',NULL);

INSERT INTO app.tag (name, slug, parent_tag_id)
VALUES
    ('Monarch','monarch', (SELECT id FROM app.tag WHERE slug='people')),
    ('Head of State','head_of_state', (SELECT id FROM app.tag WHERE slug='people')),
    ('Historical Figure','historical_figure', (SELECT id FROM app.tag WHERE slug='people')),
    ('Religious Figure','religious_figure', (SELECT id FROM app.tag WHERE slug='people')),
    ('Indigenous Person','indigenous_person', (SELECT id FROM app.tag WHERE slug='people')),
    ('Group of People','group_of_people', (SELECT id FROM app.tag WHERE slug='people'));

INSERT INTO app.tag (name, slug, parent_tag_id)
VALUES
    ('Queen Elizabeth II','queen_elizabeth_ii', (SELECT id FROM app.tag WHERE slug='monarch')),
    ('King Charles III','king_charles_iii', (SELECT id FROM app.tag WHERE slug='monarch')),
    ('Queen Victoria','queen_victoria', (SELECT id FROM app.tag WHERE slug='monarch')),
    ('King George VI','king_george_vi', (SELECT id FROM app.tag WHERE slug='monarch')),
    ('King George V','king_george_v', (SELECT id FROM app.tag WHERE slug='monarch'));

INSERT INTO app.tag (name, slug, parent_tag_id)
VALUES
    ('Explorer','explorer', (SELECT id FROM app.tag WHERE slug='historical_figure')),
    ('Scientist','scientist', (SELECT id FROM app.tag WHERE slug='historical_figure')),
    ('Inventor','inventor', (SELECT id FROM app.tag WHERE slug='historical_figure')),
    ('Writer','writer', (SELECT id FROM app.tag WHERE slug='historical_figure')),
    ('Poet','poet', (SELECT id FROM app.tag WHERE slug='historical_figure')),
    ('Artist','artist', (SELECT id FROM app.tag WHERE slug='historical_figure')),
    ('Musician','musician', (SELECT id FROM app.tag WHERE slug='historical_figure')),
    ('Composer','composer', (SELECT id FROM app.tag WHERE slug='historical_figure'));

INSERT INTO app.tag (name, slug, parent_tag_id)
VALUES
    ('Mammal','mammal', (SELECT id FROM app.tag WHERE slug='animals')),
    ('Bird','bird', (SELECT id FROM app.tag WHERE slug='animals')),
    ('Fish','fish', (SELECT id FROM app.tag WHERE slug='animals')),
    ('Reptile','reptile', (SELECT id FROM app.tag WHERE slug='animals')),
    ('Marine Life','marine_life', (SELECT id FROM app.tag WHERE slug='animals'));

INSERT INTO app.tag (name, slug, parent_tag_id)
VALUES
    ('Horse', 'horse', (SELECT id FROM app.tag WHERE slug='mammal')),
    ('Elephant', 'elephant', (SELECT id FROM app.tag WHERE slug='mammal')),
    ('Lion', 'lion', (SELECT id FROM app.tag WHERE slug='mammal')),
    ('Tiger', 'tiger', (SELECT id FROM app.tag WHERE slug='mammal')),
    ('Bear', 'bear', (SELECT id FROM app.tag WHERE slug='mammal')),
    ('Kangaroo', 'kangaroo', (SELECT id FROM app.tag WHERE slug='mammal')),
    ('Koala', 'koala', (SELECT id FROM app.tag WHERE slug='mammal')),
    ('Monkey', 'monkey', (SELECT id FROM app.tag WHERE slug='mammal')),
    ('Camel', 'camel', (SELECT id FROM app.tag WHERE slug='mammal')),
    ('Buffalo', 'buffalo', (SELECT id FROM app.tag WHERE slug='mammal'));

INSERT INTO app.tag (name, slug, parent_tag_id)
VALUES
    ('Eagle','eagle', (SELECT id FROM app.tag WHERE slug='bird')),
    ('Falcon','falcon', (SELECT id FROM app.tag WHERE slug='bird')),
    ('Owl','owl', (SELECT id FROM app.tag WHERE slug='bird')),
    ('Parrot','parrot', (SELECT id FROM app.tag WHERE slug='bird')),
    ('Macaw','macaw', (SELECT id FROM app.tag WHERE slug='bird')),
    ('Flamingo','flamingo', (SELECT id FROM app.tag WHERE slug='bird')),
    ('Swan','swan', (SELECT id FROM app.tag WHERE slug='bird')),
    ('Penguin','penguin', (SELECT id FROM app.tag WHERE slug='bird'));

INSERT INTO app.tag (name, slug, parent_tag_id)
VALUES
    ('Shark', 'shark', (SELECT id FROM app.tag WHERE slug='fish')),
    ('Salmon', 'salmon', (SELECT id FROM app.tag WHERE slug='fish')),
    ('Tuna', 'tuna', (SELECT id FROM app.tag WHERE slug='fish'));

INSERT INTO app.tag (name, slug, parent_tag_id)
VALUES
    ('Crocodile','crocodile', (SELECT id FROM app.tag WHERE slug='reptile')),
    ('Alligator','alligator', (SELECT id FROM app.tag WHERE slug='reptile')),
    ('Turtle','turtle', (SELECT id FROM app.tag WHERE slug='reptile')),
    ('Sea Turtle','sea_turtle', (SELECT id FROM app.tag WHERE slug='turtle')),
    ('Snake','snake', (SELECT id FROM app.tag WHERE slug='reptile'));

INSERT INTO app.tag (name, slug, parent_tag_id)
VALUES
    ('Dolphin', 'dolphin', (SELECT id FROM app.tag WHERE slug='marine_life')),
    ('Whale', 'whale', (SELECT id FROM app.tag WHERE slug='marine_life')),
    ('Seal', 'seal', (SELECT id FROM app.tag WHERE slug='marine_life')),
    ('Octopus', 'octopus', (SELECT id FROM app.tag WHERE slug='marine_life'));

INSERT INTO app.tag (name, slug, parent_tag_id)
VALUES
    ('Tree', 'tree', (SELECT id FROM app.tag WHERE slug='plants')),
    ('Flower', 'flower', (SELECT id FROM app.tag WHERE slug='plants')),
    ('Agricultural Crop', 'agricultural_crop', (SELECT id FROM app.tag WHERE slug='plants')),
    ('Forest', 'forest', (SELECT id FROM app.tag WHERE slug='plants'));

INSERT INTO app.tag (name, slug, parent_tag_id)
VALUES
    ('Palm Tree', 'palm_tree', (SELECT id FROM app.tag WHERE slug='tree')),
    ('Oak', 'oak', (SELECT id FROM app.tag WHERE slug='tree')),
    ('Pine', 'pine', (SELECT id FROM app.tag WHERE slug='tree')),
    ('Coconut Palm', 'coconut_palm', (SELECT id FROM app.tag WHERE slug='tree'));

INSERT INTO app.tag (name, slug, parent_tag_id)
VALUES
    ('Rose', 'rose', (SELECT id FROM app.tag WHERE slug='flower')),
    ('Orchid', 'orchid', (SELECT id FROM app.tag WHERE slug='flower')),
    ('Lotus', 'lotus', (SELECT id FROM app.tag WHERE slug='flower')),
    ('Lily', 'lily', (SELECT id FROM app.tag WHERE slug='flower'));

INSERT INTO app.tag (name, slug, parent_tag_id)
VALUES
    ('Castle', 'castle', (SELECT id FROM app.tag WHERE slug='architecture')),
    ('Fortress', 'fortress', (SELECT id FROM app.tag WHERE slug='architecture')),
    ('Temple', 'temple', (SELECT id FROM app.tag WHERE slug='architecture')),
    ('Mosque', 'mosque', (SELECT id FROM app.tag WHERE slug='architecture')),
    ('Church', 'church', (SELECT id FROM app.tag WHERE slug='architecture')),
    ('Cathedral', 'cathedral', (SELECT id FROM app.tag WHERE slug='architecture')),
    ('Parliament', 'parliament', (SELECT id FROM app.tag WHERE slug='architecture')),
    ('Royal Palace', 'royal_palace', (SELECT id FROM app.tag WHERE slug='architecture')),
    ('Bridge', 'bridge', (SELECT id FROM app.tag WHERE slug='architecture')),
    ('Lighthouse', 'lighthouse', (SELECT id FROM app.tag WHERE slug='architecture')),
    ('Monument', 'monument', (SELECT id FROM app.tag WHERE slug='architecture'));

INSERT INTO app.tag (name, slug, parent_tag_id)
VALUES
    ('Ship', 'ship', (SELECT id FROM app.tag WHERE slug='transport')),
    ('Train', 'train', (SELECT id FROM app.tag WHERE slug='transport')),
    ('Aircraft', 'aircraft', (SELECT id FROM app.tag WHERE slug='transport')),
    ('Automobile', 'automobile', (SELECT id FROM app.tag WHERE slug='transport')),
    ('Bicycle', 'bicycle', (SELECT id FROM app.tag WHERE slug='transport')),
    ('Spacecraft', 'spacecraft', (SELECT id FROM app.tag WHERE slug='transport'));

INSERT INTO app.tag (name, slug, parent_tag_id)
VALUES
    ('Sailing Ship', 'sailing_ship', (SELECT id FROM app.tag WHERE slug='ship')),
    ('Warship', 'warship', (SELECT id FROM app.tag WHERE slug='ship')),
    ('Fishing Boat', 'fishing_boat', (SELECT id FROM app.tag WHERE slug='ship')),
    ('Cargo Ship', 'cargo_ship', (SELECT id FROM app.tag WHERE slug='ship'));

INSERT INTO app.tag (name, slug, parent_tag_id)
VALUES
    ('Map', 'map', (SELECT id FROM app.tag WHERE slug='geography')),
    ('Island', 'island', (SELECT id FROM app.tag WHERE slug='geography')),
    ('Mountain', 'mountain', (SELECT id FROM app.tag WHERE slug='geography')),
    ('Volcano', 'volcano', (SELECT id FROM app.tag WHERE slug='geography')),
    ('River', 'river', (SELECT id FROM app.tag WHERE slug='geography')),
    ('Waterfall', 'waterfall', (SELECT id FROM app.tag WHERE slug='geography')),
    ('Lake', 'lake', (SELECT id FROM app.tag WHERE slug='geography')),
    ('Ocean', 'ocean', (SELECT id FROM app.tag WHERE slug='geography')),
    ('Beach', 'beach', (SELECT id FROM app.tag WHERE slug='geography')),
    ('Desert', 'desert', (SELECT id FROM app.tag WHERE slug='geography'));

INSERT INTO app.tag (name, slug, parent_tag_id)
VALUES
    ('Coat of Arms','coat_of_arms', (SELECT id FROM app.tag WHERE slug='national_symbol')),
    ('Flag','flag', (SELECT id FROM app.tag WHERE slug='national_symbol')),
    ('National Emblem','national_emblem', (SELECT id FROM app.tag WHERE slug='national_symbol')),
    ('Crown','crown', (SELECT id FROM app.tag WHERE slug='national_symbol')),
    ('Royal Seal','royal_seal', (SELECT id FROM app.tag WHERE slug='national_symbol')),
    ('Heraldry','heraldry', (SELECT id FROM app.tag WHERE slug='national_symbol'));

INSERT INTO app.tag (name, slug, parent_tag_id)
VALUES
    ('Female Portrait', 'female_portrait', (SELECT id FROM app.tag WHERE slug='portrait')),
    ('Male Portrait', 'male_portrait', (SELECT id FROM app.tag WHERE slug='portrait')),
    ('Endangered Species', 'endangered_species', (SELECT id FROM app.tag WHERE slug='wildlife')),
    ('World Heritage Site', 'world_heritage_site', (SELECT id FROM app.tag WHERE slug='unesco_site'));

INSERT INTO app.role (code)
VALUES ('collector'), ('admin');

INSERT INTO app.grade (code, name, description, display_order)
VALUES
    ('UNC', 'Uncirculated', 'Perfect or nearly perfect.', 1),
    ('UNC-', 'Uncirculated-', 'Nearly perfect but with some noticeable light defect.', 2),
    ('XF', 'Extremely Fine', 'Paper is clean with only 1–2 light folds or creases. Corners are sharp.', 3),
    ('VF', 'Very Fine', 'Evidence of handling and light wear; may have several folds. Paper may be dirty or have some color loss. Corners are not sharp.', 4),
    ('F', 'Fine', 'Used note with clear signs of use, several folds and creases. Paper is soft and may have stains. Corners are rounded.', 5),
    ('VG', 'Very Good', 'Heavily used note; may have holes in the center from folding, staple marks, or pinholes.', 6),
    ('G', 'Good', 'Damaged note with holes, stains, strong folds and creases, or small missing pieces.', 7),
    ('P', 'Poor', 'Severely damaged note with stains, holes, missing pieces, or tape holding pieces together.', 8),
    ('REP', 'Reproduction', 'A copy, photocopy, or facsimile.', 9);

-- Record migration
INSERT INTO migration_meta.schema_migrations (version, description)
VALUES ('002', 'Seed Lookup values');

COMMIT;
