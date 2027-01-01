from collections import defaultdict

from psycopg import AsyncConnection

from src.exceptions import CatalogInvariantError
from src.schemas.currency import CurrencyNamePeriodOut, CurrencyOut

_CURRENCY_COLUMNS = """
    id,
    iso_4217_3,
    description
"""

_NAME_PERIOD_COLUMNS = """
    id,
    currency_id,
    short_name,
    official_name,
    valid_from_year,
    valid_to_year
"""


def _resolve_most_recent_name(
    periods: list[CurrencyNamePeriodOut],
) -> CurrencyNamePeriodOut:
    """Return the active name period (valid_to_year is None) or the most recent ended one."""
    if not periods:
        raise CatalogInvariantError(
            "Currency has no associated currency_name_period records."
        )

    return max(
        periods,
        key=lambda p: (
            p.valid_to_year is None,
            p.valid_to_year if p.valid_to_year is not None else p.valid_from_year,
            p.valid_from_year,
            p.id,
        ),
    )


async def list_currencies(conn: AsyncConnection) -> list[CurrencyOut]:
    """Fetch all currencies with their chronological name periods and most recent name."""
    currency_query = f"""
        SELECT {_CURRENCY_COLUMNS}
        FROM app.currency
        ORDER BY id;
    """
    periods_query = f"""
        SELECT {_NAME_PERIOD_COLUMNS}
        FROM app.currency_name_period
        ORDER BY currency_id, valid_from_year, id;
    """
    async with conn.cursor() as cur:
        await cur.execute(currency_query)
        currency_rows = await cur.fetchall()

        if not currency_rows:
            return []

        await cur.execute(periods_query)
        period_rows = await cur.fetchall()

    periods_by_currency: dict[int, list[CurrencyNamePeriodOut]] = defaultdict(list)
    for row in period_rows:
        period = CurrencyNamePeriodOut.model_validate(row)
        periods_by_currency[period.currency_id].append(period)

    result: list[CurrencyOut] = []
    for row in currency_rows:
        cid = row["id"]
        periods = periods_by_currency.get(cid, [])
        result.append(
            CurrencyOut(
                id=cid,
                iso_4217_3=row["iso_4217_3"],
                description=row["description"],
                current_name=_resolve_most_recent_name(periods),
                name_periods=periods,
            )
        )
    return result


async def get_currency_by_id(
    conn: AsyncConnection, currency_id: int
) -> CurrencyOut | None:
    """Fetch a single currency with its name periods and most recent name."""
    currency_query = f"""
        SELECT {_CURRENCY_COLUMNS}
        FROM app.currency
        WHERE id = %s;
    """
    periods_query = f"""
        SELECT {_NAME_PERIOD_COLUMNS}
        FROM app.currency_name_period
        WHERE currency_id = %s
        ORDER BY valid_from_year, id;
    """
    async with conn.cursor() as cur:
        await cur.execute(currency_query, (currency_id,))
        currency_row = await cur.fetchone()
        if currency_row is None:
            return None

        await cur.execute(periods_query, (currency_id,))
        period_rows = await cur.fetchall()

    periods = [CurrencyNamePeriodOut.model_validate(row) for row in period_rows]
    return CurrencyOut(
        id=currency_row["id"],
        iso_4217_3=currency_row["iso_4217_3"],
        description=currency_row["description"],
        current_name=_resolve_most_recent_name(periods),
        name_periods=periods,
    )
