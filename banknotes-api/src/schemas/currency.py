from pydantic import BaseModel, ConfigDict


class CurrencyNamePeriodOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    currency_id: int
    short_name: str
    official_name: str
    valid_from_year: int
    valid_to_year: int | None


class CurrencyOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    iso_4217_3: str | None
    description: str
    current_name: CurrencyNamePeriodOut
    name_periods: list[CurrencyNamePeriodOut]
