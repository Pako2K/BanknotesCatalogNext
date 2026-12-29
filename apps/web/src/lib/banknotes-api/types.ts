/** Response shapes of the Banknote Catalog API (see banknotes-api/src/schemas). */
export type Continent = {
  id: number;
  code: string;
  display_name: string;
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
};

export type CurrencyNamePeriod = {
  id: number;
  currency_id: number;
  short_name: string;
  official_name: string;
  valid_from_year: number;
  valid_to_year: number | null;
};

export type Currency = {
  id: number;
  iso_4217_3: string | null;
  description: string;
  current_name: CurrencyNamePeriod;
  name_periods: CurrencyNamePeriod[];
};