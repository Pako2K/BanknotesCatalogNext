from pydantic import BaseModel, ConfigDict


class CatalogStatsOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    total_geographic_entities: int
    total_currencies: int
    total_series: int
    total_denominations: int
    total_types: int
    total_variants: int
    total_issue_years: int
    oldest_issue_year: int | None
