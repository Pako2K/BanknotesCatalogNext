BEGIN;

DO $$
DECLARE
    orphaned_currency_ids bigint[];
BEGIN
    SELECT array_agg(id ORDER BY id)
    INTO orphaned_currency_ids
    FROM app.currency AS c
    WHERE NOT EXISTS (
        SELECT 1
        FROM app.currency_name_period AS p
        WHERE p.currency_id = c.id
    );

    IF orphaned_currency_ids IS NOT NULL THEN
        RAISE EXCEPTION
            'Currencies without a name period: %',
            orphaned_currency_ids;
    END IF;
END;
$$;

CREATE FUNCTION app.assert_currency_has_name_period(p_currency_id bigint)
RETURNS void
LANGUAGE plpgsql
AS $$
BEGIN
    IF EXISTS (
        SELECT 1
        FROM app.currency
        WHERE id = p_currency_id
    )
    AND NOT EXISTS (
        SELECT 1
        FROM app.currency_name_period
        WHERE currency_id = p_currency_id
    ) THEN
        RAISE EXCEPTION
            'Currency % must have at least one name period',
            p_currency_id;
    END IF;
END;
$$;

CREATE FUNCTION app.check_currency_name_period()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
    IF TG_TABLE_NAME = 'currency' THEN
        PERFORM app.assert_currency_has_name_period(NEW.id);
    ELSE
        IF TG_OP IN ('UPDATE', 'DELETE') THEN
            PERFORM app.assert_currency_has_name_period(OLD.currency_id);
        END IF;
        IF TG_OP IN ('INSERT', 'UPDATE') THEN
            PERFORM app.assert_currency_has_name_period(NEW.currency_id);
        END IF;
    END IF;
    RETURN NULL;
END;
$$;

CREATE CONSTRAINT TRIGGER currency_requires_name_period
AFTER INSERT ON app.currency
DEFERRABLE INITIALLY DEFERRED
FOR EACH ROW
EXECUTE FUNCTION app.check_currency_name_period();

CREATE CONSTRAINT TRIGGER currency_name_period_requires_currency_period
AFTER INSERT OR UPDATE OR DELETE ON app.currency_name_period
DEFERRABLE INITIALLY DEFERRED
FOR EACH ROW
EXECUTE FUNCTION app.check_currency_name_period();

INSERT INTO migration_meta.schema_migrations (version, description)
VALUES ('009', 'Require currencies to have name periods');

COMMIT;
