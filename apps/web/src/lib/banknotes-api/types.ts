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
