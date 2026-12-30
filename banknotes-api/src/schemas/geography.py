from pydantic import BaseModel, ConfigDict


class GeographicEntityOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    short_name: str
    entity_type_id: int
    iso_3166_1_3: str | None
    primary_continent_id: int
    secondary_continent_id: int | None
    description: str
    flag_storage_key: str | None = None
    valid_from: int | None = None
    valid_to: int | None = None
