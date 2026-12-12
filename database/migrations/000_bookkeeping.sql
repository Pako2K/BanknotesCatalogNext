BEGIN;

CREATE SCHEMA migration_meta AUTHORIZATION CURRENT_USER;

REVOKE ALL ON SCHEMA migration_meta FROM PUBLIC;

CREATE TABLE migration_meta.schema_migrations (
    version text PRIMARY KEY,
    description text NOT NULL,
    applied_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
);

COMMIT;
