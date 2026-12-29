from psycopg import AsyncConnection

from src.schemas.stats import CatalogStatsOut


async def get_catalog_stats(conn: AsyncConnection) -> CatalogStatsOut:
    """Compute aggregate catalog counts and distinct denominations directly in PostgreSQL."""
    query = """
        SELECT
            (
                SELECT COUNT(DISTINCT (face_value_numerator / face_value_denominator))
                FROM app.banknote_type
            ) AS total_denominations,
            (SELECT COUNT(*) FROM app.currency) AS total_currencies,
            (SELECT COUNT(*) FROM app.geographic_entity) AS total_geographic_entities,
            (SELECT COUNT(*) FROM app.banknote_series) AS total_series,
            (SELECT COUNT(*) FROM app.banknote_type) AS total_types,
            variant_stats.total_variants,
            variant_stats.total_issue_years,
            variant_stats.oldest_issue_year
              FROM (
                  SELECT
                      COUNT(*) AS total_variants,
                      COUNT(DISTINCT issue_year) AS total_issue_years,
                      MIN(issue_year) AS oldest_issue_year
                  FROM app.banknote_variant
              ) AS variant_stats;
    """
    async with conn.cursor() as cur:
        await cur.execute(query)
        row = await cur.fetchone()

    if row is None:
        return CatalogStatsOut(
            total_geographic_entities=0,
            total_currencies=0,
            total_series=0,
            total_denominations=0,
            total_types=0,
            total_variants=0,
            total_issue_years=0,
            oldest_issue_year=None,
        )
    return CatalogStatsOut.model_validate(row)
