CREATE INDEX idx_banknote_variant_issue_year ON app.banknote_variant (issue_year);

-- =================================================================================================
-- Record migration
-- =================================================================================================
INSERT INTO migration_meta.schema_migrations (version, description)
VALUES ('008', 'Create index for variants issue year');
COMMIT;