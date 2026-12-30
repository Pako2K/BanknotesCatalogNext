/** Response shapes of the Banknote Catalog API (see banknotes-api/src/schemas). */
export type Continent = {
  id: number;
  code: string;
  display_name: string;
  sort_order: number;
};

export type EntityType = {
  id: number;
  code: string;
  display_name: string;
  description: string;
  sort_order: number;
};

export type GeographicEntity = {
  id: number;
  short_name: string;
  entity_type_id: number;
  iso_3166_1_3: string | null;
  primary_continent_id: number;
  secondary_continent_id: number | null;
  description: string;
  flag_storage_key?: string | null;
  valid_from: number | null;
  valid_to: number | null;
};

export type CatalogStats = {
  total_geographic_entities: number;
  total_currencies: number;
  total_series: number;
  total_denominations: number;
  total_types: number;
  total_variants: number;
  total_issue_years: number;
  oldest_issue_year: number | null;
};