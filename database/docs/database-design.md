# Database design

The schema is implemented by the ordered transactional migrations
[`000_bookkeeping.sql`](../../database/migrations/000_bookkeeping.sql),
[`001_lookup.sql`](../../database/migrations/001_lookup.sql),
[`002_seed_lookup.sql`](../../database/migrations/002_seed_lookup.sql),
[`003_geography.sql`](../../database/migrations/003_geography.sql),
[`004_currency.sql`](../../database/migrations/004_currency.sql),
[`005_banknote.sql`](../../database/migrations/005_banknote.sql),
[`006_collection.sql`](../../database/migrations/006_collection.sql),
[`007_issue_year_index.sql`](../../database/migrations/007_issue_year_index.sql),
[`008_geography_flag.sql`](../../database/migrations/008_geography_flag.sql),
[`009_currency_name_period_invariant.sql`](../../database/migrations/009_currency_name_period_invariant.sql).
They create migration tracking, lookup tables and data, geography, currency,
banknote catalog, account, and collection tables, indexes, triggers, and views.
Apply them once per environment in numeric order with the migrator role.
This document is the authoritative reference for the schema.

## Relationships

```text
currency 1 ── * currency_name_period                                                ==> Currencies can change their names (e.g. "new" is removed)
currency (replaced) * ── * currency (replacement) through currency_replacement      ==> One currency may be replaced by multiple currencies, and vice versa
currency 1 ── * currency_unit 1 ── * banknote_type                                  ==> Currencies can have multiple units which are used in different banknotes
currency_unit 1 ── * currency_unit_quantity_name                                     ==> Units can define quantity-specific names
currency 1 ── * banknote_series 1 ── * banknote_type 1 ── * banknote_variant        ==> Trivial
banknote_type * ── * tag through banknote_tag                                         ==> A banknote type can have typical subject tags on either side or both sides
banknote_series * ── * geographic_entity through series_geography                   ==> One series can be linked to one or more entities and vice versa
currency * ── * geographic_entity through currency_geography                        ==> One currency can be linked to one or more entities and vice versa
issuing_authority * ── * geographic_entity through issuing_authority_geography      ==> One issuer can be linked to one or more entities and vice versa
banknote_series * ── 1 issuing_authority                                            ==> Each series has exactly one issuer. Each issuer can issue one or more series
banknote_variant (optional printer_id) ── banknote_printer                          ==> Trivial
banknote_variant 1 ── 1..2 catalog_reference                                        ==> Trivial
banknote_variant 1 ── * collection_item * ── 1 user_account                         ==> Trivial
geographic_entity 1 ── * geographic_entity_name_period                              ==> Entities can change their official names
geographic_entity * ── * geographic_entity through geographic_entity_relation       ==> Entities can have multiple relations to other entities
geographic_entity * ── * geographic_entity_group through geographic_entity_group_member ==> Entities can be grouped for instance to represent historical continuity of a territory
geographic_entity 1 ── * geographic_entity_flag                                     ==> Flags change over time, with or without a name change
```

## Tables and fields

Most `app` tables use a generated `bigint` identity primary key named `id`.
The exceptions are association tables or tables with natural composite keys,
such as `banknote_tag` and `currency_unit_quantity_name`. The `?` suffix below
means the field is nullable; fields without it are required. Lookup `code`
values are stable machine identifiers; display names and descriptions are
user-facing text, and sort fields control display order.

### Lookup tables

| Table | Other fields | Purpose |
| --- | --- | --- |
| `continent` | `code`, `display_name`, `sort_order` | Continents used for geographic-entity placement. |
| `geographic_entity_type` | `code`, `display_name`, `description`, `sort_order` | Practical entity taxonomy; its labels do not determine sovereignty or recognition. |
| `geographic_entity_relation_type` | `code`, `display_name`, `description`, `sort_order` | Directed historical and political relationship kinds. |
| `currency_geography_relation_type` | `code`, `display_name`, `description`, `sort_order` | Currency-to-entity relationship kinds described below. |
| `banknote_security_feature_type` | `code`, `display_name`, `description`, `sort_order` | Types such as watermark, security thread, ultraviolet response, and other. |
| `banknote_variant_code_type` | `code`, `display_name`, `description`, `sort_order` | Printed code types such as plate, country, issuing-authority, and other. |
| `banknote_variant_classification_type` | `code`, `display_name`, `description`, `sort_order` | Specimen, proof, remainder, replacement, error, numismatic product, and other. |
| `banknote_instrument_type` | `code`, `display_name`, `description`, `sort_order` | Standard banknote, treasury note/bill, check, bond, certificate, voucher, money order, promissory note, bill of exchange, coupon, scrip, paper token, stamp used as money, and other. |
| `banknote_composition_type` | `code`, `display_name`, `description`, `sort_order` | Lookup of banknote substrate materials, each with a description. |
| `calendar_type` | `id`, `name`, `description` | Calendars used to identify a variant's printed non-Gregorian date. Gregorian is included for completeness but is not used for that field. |
| `role` | `code` | Application roles (`collector`, `admin`). |
| `grade` | `code`, `name`, `description?`, `display_order` | Collection grading scale. |

### Currency

| Table | Other fields | Purpose |
| --- | --- | --- |
| `currency` | `iso_4217_3?`, `description` | Stable currency identity, optional ISO code, and required free-text description. |
| `currency_replacement` | `replaced_currency_id`, `replacement_currency_id`, `replacement_units_per_replaced_unit?` | One row per distinct directed pair; multiple rows allow splits and mergers. The optional positive fixed rate is the number of replacement-currency units for one unit of the replaced currency. |
| `currency_name_period` | `currency_id`, `short_name`, `official_name`, `valid_from_year`, `valid_to_year?` | Paired short and official names over time. |
| `currency_unit` | `currency_id`, `name`, `plural_name?`, `kind`, `symbol?`, `valid_from_year`, `valid_to_year?` | A named denomination unit for the currency. `kind` is `superunit`, `subunit`, or `alternative`; year bounds indicate when the unit is valid. `plural_name` is the unit's direct plural form. When it is absent, use the matching quantity-specific name from `currency_unit_quantity_name`. |
| `currency_unit_quantity_name` | `currency_unit_id`, `quantity`, `name`, `valid_from_year`, `valid_to_year?` | A dated quantity-specific unit name. `quantity` is a positive numeric value and `name` is the form used for that exact quantity. The primary key is the unit, quantity, and start year. |

### Geography and issuing authorities

| Table | Other fields | Purpose |
| --- | --- | --- |
| `geographic_entity` | `short_name`, `entity_type_id`, `iso_3166_1_3?`, `primary_continent_id`, `secondary_continent_id?`, `description` | Stable identity for a country, territory, union, or other catalog entity, with a required free-text description. |
| `geographic_entity_name_period` | `geographic_entity_id`, `official_name`, `valid_from_year`, `valid_to_year?` | Official names over time. |
| `geographic_entity_relation` | `subject_entity_id`, `relation_type_id`, `object_entity_id`, `valid_from_year`, `valid_to_year?`, `notes?` | Directed, dated relationships: the subject is the source entity and the object is the target. |
| `geographic_entity_group` | `short_name`, `description` | Curated group for combined catalog filtering, with a required free-text description. |
| `geographic_entity_group_member` | `group_id`, `geographic_entity_id` | Entities belonging to a group. |
| `issuing_authority` | `name` | Organization responsible for issuing a series. |
| `issuing_authority_geography` | `issuing_authority_id`, `geographic_entity_id`, `valid_from?`, `valid_to?` | The authority's geographic affiliation over time. |
| `currency_geography` | `currency_id`, `geographic_entity_id`, `relation_type_id`, `valid_from?`, `valid_to?`, `notes?` | A currency's relationship to an entity. |
| `geographic_entity_flag` | `geographic_entity_id`, `storage_key`, `valid_from_year`, `valid_to_year?`, `notes?` | Dated flags of an entity. `storage_key` is the image file name; the file is stored outside the database and the repository. One flag per entity and start year, and at most one with no end year. |

### Banknote catalog

| Table | Other fields | Purpose |
| --- | --- | --- |
| `banknote_printer` | `name`, `city?`, `country?`, `description?` | Printer organization and free-text location/details. |
| `banknote_series` | `currency_id`, `issuing_authority_id`, `name`, `decree_or_law?`, `is_commemorative`, `is_provisional`, `is_emergency`, `description?` | Notes grouped by currency, series name, and issuing authority. The optional decree or law is the series-level legal basis. Commemorative, provisional, and emergency flags default to false and describe the series. The optional description stores free-text series context. |
| `series_geography` | `series_id`, `geographic_entity_id`, `relationship_kind`, `valid_from?`, `valid_to?` | Series-specific scope. `relationship_kind` is `issuing_area`, `issued_for`, `circulation_area`, `legal_tender_area`, or `other`. |
| `banknote_type` | `currency_id`, `series_id`, `currency_unit_id`, `instrument_type_code`, `face_value_numerator`, `face_value_denominator`, `printed_face_value?`, `printed_denomination_name?`, `horizontal_size_mm?`, `vertical_size_mm?`, `main_orientation`, `composition_code?`, `obverse_description?`, `reverse_description?` | `instrument_type_code` references the instrument-form lookup and defaults to `standard_banknote`. Denomination is numerator divided by denominator in the linked unit; denominator defaults to 1. `printed_face_value` preserves the complete displayed face-value wording. `printed_denomination_name` is an optional exact printed unit-name override for exceptional cases. Dimensions are optional positive millimeter values and are stored together; `main_orientation` defaults to `horizontal`. `composition_code` references the material lookup. The two optional descriptions distinguish obverse and reverse text. |
| `tag` | `name`, `slug`, `parent_tag_id?` | Hierarchical lookup for typical banknote subjects. Slugs are globally unique; names are unique within their parent, with separate uniqueness for root tags. Deleting a parent tag cascades to its child tags. |
| `banknote_tag` | `banknote_id`, `tag_id`, `side` | Associates a banknote type with a typical subject tag. `side` is `O` (obverse), `R` (reverse), or `B` (both sides). Deleting a tag cascades to its banknote associations. |
| `banknote_variant` | `currency_id`, `type_id`, `issue_year`, `issued_for_circulation`, `has_overprint_or_overstamp`, `base_catalog_reference_id?`, `decree_or_law?`, `printed_date_gregorian`, `printed_date_non_gregorian?`, `printed_date_non_gregorian_calendar?`, `is_gregorian_date_printed`, `serial_number_format?`, `printer_id?`, `printer_imprint?`, `obverse_description?`, `reverse_description?` | A catalog distinction within a banknote type. `issued_for_circulation` defaults to true; `has_overprint_or_overstamp` defaults to false. The variant's optional decree or law overrides the series value when present. The Gregorian date/equivalent is required by design; an optional non-Gregorian date is paired with its calendar. The flag indicates whether the Gregorian date is visibly printed. `base_catalog_reference_id` optionally links to the underlying note's catalog reference. The imprint stores visible text. The two optional descriptions distinguish obverse and reverse text. |
| `banknote_variant_signature` | `variant_id`, `signature_order`, `signatory_name`, `signature_title?` | Ordered signatures; up to four per variant. |
| `banknote_variant_security_feature` | `variant_id`, `feature_type_id`, `details?` | One security feature and optional details. Multiple rows are allowed. |
| `banknote_variant_code` | `variant_id`, `code_type_id`, `code_value`, `details?` | Additional printed codes, with optional details. |
| `banknote_variant_classification` | `variant_id`, `classification_type_id`, `details?` | A searchable classification and optional explanation. |

### Catalog references

| Table | Other fields | Purpose |
| --- | --- | --- |
| `catalog_source` | `title` | Catalog title only; no URL or edition is stored. |
| `catalog_reference` | `currency_id`, `banknote_variant_id`, `geographic_entity_id`, `source_id`, `reference_kind`, `catalog_id` | A primary or alternative catalog ID for one variant and one geographic entity. |

### Accounts and collection

| Table | Other fields | Purpose |
| --- | --- | --- |
| `user_account` | `email`, `display_name?`, `created_at` | Application account. |
| `user_role` | `user_id`, `role_id`, `assigned_at` | Roles assigned to an account; a user may have multiple roles. |
| `collection_item` | `user_id`, `variant_id`, `grade_id`, `acquisition_date?`, `seller?`, `purchase_price?`, `purchase_price_currency_id?`, `notes?` | One owned physical note. Purchase price and its currency must either both be present or both be absent. |

### Migration metadata and view

| Object | Fields | Purpose |
| --- | --- | --- |
| `migration_meta.schema_migrations` | `version`, `description`, `applied_at` | Records migrations already applied. This table is outside `app`. |
| `banknote_series_issue_period` (view) | `series_id`, `start_year?`, `end_year?` | Derives each series' issue-year range from its variants. A series with no variants has null bounds. |

## Modeling rules

- All year periods use inclusive bounds. `valid_from_year` is required;
  `valid_to_year` is nullable for a current period. The schema allows only one
  current currency-name period and one current official-name period per entity.
- Every currency must have at least one `currency_name_period` row. A deferred
  constraint trigger rejects a currency inserted without a period and rejects
  deleting or updating the last period for a currency. Period moves also check
  both the old and new currency. Create the currency and its period in the same
  transaction.
- A geographic entity's short name and type are part of its identity. A change
  creates a new entity with a dated relation to the previous one; an official
  name change alone uses another name-period row. ISO codes are optional
  identifiers, not primary keys or assertions of recognition. Groups support
  combined searches without merging entities.
- Flags belong to the geographic entity, not to a name period, because they
  can change independently of names. The flag shown for an entity is the one
  with no end year, otherwise the one with the latest start year.
- `banknote_variant.issue_year` is indexed for year browsing and statistics.
- Currency-level geography, authority affiliation, and series geography
  record different facts. `currency_geography_relation_type` distinguishes:
  issuing jurisdiction; authorized to issue and use by agreement; legal tender
  by agreement without recorded issue authorization; and unilateral legal
  tender. `issuing_authority_geography` records where an authority belongs.
  `series_geography` records the scope of a particular series; it does not
  establish the currency's status in that entity.
- `currency_replacement` is directional: each row links one replaced currency
  to one replacement. Multiple rows support one-to-many splits and
  many-to-one mergers. The optional rate is measured in replacement-currency
  units per one unit of the replaced currency; null means no fixed rate is
  recorded. A currency cannot replace itself. This relation is independent of
  which entities issue or use either currency.
- A series name is unique within its currency. Its issue-year range is derived
  from its variants rather than stored separately.
- A series-level `decree_or_law` is the default legal basis for its variants.
  A non-null variant-level value overrides it; when the variant value is null,
  use the series value.
- `banknote_type` stores physical dimensions in millimeters. The horizontal
  and vertical sizes are optional but must either both be present or both be
  absent. When both are present, horizontal size must be greater than or equal
  to vertical size. Main orientation defaults to horizontal. `composition_code`
  selects the banknote substrate from the described composition lookup.
- Commemorative status belongs to `banknote_series`; every variant in that
  series inherits it, so it is not duplicated on variants. Whether a variant
  was issued for circulation is a separate variant-level fact and is not
  inferred from specimen, proof, remainder, or numismatic classifications.
- A provisional series contains only provisional banknotes; an emergency
  series records the emergency context, including rudimentary notes, paper
  tokens, or stamps used as money. These series flags are independent of the
  banknote instrument form.
- An overprinted or overstamped note is recorded as its own variant and keeps
  its required primary catalog reference. The optional
  `base_catalog_reference_id` links it to the catalog reference for the
  underlying note when that reference is known; it may be left null otherwise.
- Each variant stores a Gregorian date or Gregorian equivalent. The
  `is_gregorian_date_printed` flag states whether that Gregorian date is
  actually printed on the note. Store a printed date in another calendar in
  `printed_date_non_gregorian` and identify its calendar; if both dates appear,
  store both and set the flag true. If the Gregorian date is not printed, the
  alternate printed date and its calendar should be present.
- `banknote_instrument_type` classifies the paper instrument's form, not its
  issuer, legal-tender status, or special issue purpose. It is a practical
  extensible catalog taxonomy rather than a universal legal classification;
  select the most specific listed form or `other`. The examples draw on
  [U.S. Currency history](https://www.uscurrency.gov/history),
  [TreasuryDirect's note](https://www.treasurydirect.gov/marketable-securities/treasury-notes/)
  and [bond](https://www.treasurydirect.gov/marketable-securities/treasury-bonds/)
  descriptions, Cornell's [check definition](https://www.law.cornell.edu/wex/check),
  and the USPS description of [money orders](https://www.usps.com/shop/money-orders.htm).
- `banknote_type.currency_id` repeats the series currency, and
  `banknote_variant.currency_id` repeats the type currency. Composite foreign
  keys enforce currency consistency and support the catalog-reference
  uniqueness rule; these are not independent currency choices.
- Each variant must have exactly one primary catalog reference and may have
  at most one alternative. Deferred constraint triggers require the primary;
  a unique constraint limits each variant to one reference of each kind.
  Catalog IDs are unique across all sources within a currency and geographic
  entity. Each reference records its entity explicitly so PostgreSQL can
  enforce this without deriving entity scope through a series' many geography
  links. Catalog editions are not modeled.
- `issue_year` is the required estimated-or-known year used for series ranges.
  Printed-date fields preserve the Gregorian date/equivalent and any
  non-Gregorian date as printed. A printer organization is distinct from its
  visible imprint. Signatures, security features, extra codes, and
  classifications are separately stored for searching.
- Collection authorization is enforced by application logic: users may access
  only their own collection items. The MVP does not enable row-level security.

