from pydantic import BaseModel, ConfigDict


class ContinentOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    code: str
    display_name: str
    sort_order: int


class DescribedLookupOut(BaseModel):
    """Shared output model for *_type lookup tables with code, display_name, description, sort_order."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    code: str
    display_name: str
    description: str
    sort_order: int


class CalendarTypeOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    description: str


class RoleOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    code: str


class GradeOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    code: str
    name: str
    description: str | None
    display_order: int
