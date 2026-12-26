from pydantic import BaseModel, ConfigDict


class ContinentOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    code: str
    display_name: str
    sort_order: int
