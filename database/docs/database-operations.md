# PostgreSQL database provisioning

DEV and PROD on one server are separate databases. Eventually they can run on separate servers.

## Run from the command line

Prerequisite: PostgreSQL's `psql` client is installed and available on `PATH`. Verify with `psql --version`.

`From the repository root`, run one command at a time using a PostgreSQL admin account and specifying the DB ##HOST## and ##PORT##:

```text
psql -W -h ##HOST## -p ##PORT## -U postgres -d postgres -v env=##ENV## -f database/provision.psql
```

`-W` prompts for the admin password. The script accepts only ##ENV##=`DEV` or `PROD`. It creates `BanknotesCatalog-DEV` or `BanknotesCatalog-PROD`, and adds the following login roles:

| Purpose | DEV role | PROD role |
| --- | --- | --- |
| Server-side application | `banknotes_dev_app` | `banknotes_prod_app` |
| Schema migrations | `banknotes_dev_migrator` | `banknotes_prod_migrator` |

The provisioning script:

- makes the migrator role the database and `app` schema owner;
- revokes public access to the database and `public` schema;
- creates the `app` schema;
- grants the runtime role connection, table, and sequence access;
- applies matching default privileges so tables and sequences created by future
  migrations are accessible to the runtime role.

For each login role a password must be set. First connect once:

```text
psql -W -h ##HOST## -p ##PORT## -U postgres -d postgres
```

Then, at the `psql` prompt, set the DEV or the PROD passwords:

```text
\password banknotes_dev_app
\password banknotes_dev_migrator
```

```text
\password banknotes_prod_app
\password banknotes_prod_migrator
\q
```

Keep passwords safe (e.g. in KeePass) outside of Git.

## Run from pgAdmin

`On Windows, pgAdmin 9.19 has a known PSQL Tool startup bug even when the binary path is valid`. The fix is planned for 9.20; until that release is available, `use the command-line method above`. See the [reported issue](https://github.com/pgadmin-org/pgadmin4/issues/10796).


In pgAdmin's Browser, connect to your server, then right-click its `postgres` database and open **PSQL Tool**. Run one environment at a time:

```text
\set env DEV
\i 'D:/<path-to>/BanknotesCatalogNext/database/provision.psql'
```

```text
\set env PROD
\i 'D:/<path-to>/BanknotesCatalogNext/database/provision.psql'
```


# PostgreSQL database: Apply the initial schema

Apply the initial migrations from the repository root in numeric order using the environment's migrator role:

```text
psql -W -h ##HOST## -p ##PORT## -U banknotes_dev_migrator -d "BanknotesCatalog-DEV" -v ON_ERROR_STOP=1 -f database/migrations/000_bookkeeping.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_dev_migrator -d "BanknotesCatalog-DEV" -v ON_ERROR_STOP=1 -f database/migrations/001_lookup.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_dev_migrator -d "BanknotesCatalog-DEV" -v ON_ERROR_STOP=1 -f database/migrations/002_seed_lookup.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_dev_migrator -d "BanknotesCatalog-DEV" -v ON_ERROR_STOP=1 -f database/migrations/003_geography.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_dev_migrator -d "BanknotesCatalog-DEV" -v ON_ERROR_STOP=1 -f database/migrations/004_currency.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_dev_migrator -d "BanknotesCatalog-DEV" -v ON_ERROR_STOP=1 -f database/migrations/005_banknote.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_dev_migrator -d "BanknotesCatalog-DEV" -v ON_ERROR_STOP=1 -f database/migrations/006_collection.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_dev_migrator -d "BanknotesCatalog-DEV" -v ON_ERROR_STOP=1 -f database/migrations/007_issue_year_index.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_dev_migrator -d "BanknotesCatalog-DEV" -v ON_ERROR_STOP=1 -f database/migrations/008_geography_flag.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_dev_migrator -d "BanknotesCatalog-DEV" -v ON_ERROR_STOP=1 -f database/migrations/009_currency_name_period_invariant.sql
```

Files `001` to `006` and `009` are transactional. `007` and `008` have no `BEGIN`, but
contain their own `COMMIT` statements. Files `001` to `009` record a version in
`migration_meta.schema_migrations`. The lookup migration creates lookup tables
and indexes; the seed migration adds lookup data. The geography and currency
migrations create their respective domain tables and indexes. The banknote
migration creates issuing authorities, series, types, variants, tags,
references, triggers, and views. The collection migration creates accounts and
collection tables. Check the migration records before applying files; do not run
the same version twice.

Check whether a version is already applied with:

```text
psql -W -h ##HOST## -p ##PORT## -U banknotes_dev_migrator -d "BanknotesCatalog-DEV" -c "SELECT version, description, applied_at FROM migration_meta.schema_migrations ORDER BY version"
```

After applying and verifying them in DEV, apply the exact same files in the same order to PROD when you are ready:

```text
psql -W -h ##HOST## -p ##PORT## -U banknotes_prod_migrator -d "BanknotesCatalog-PROD" -v ON_ERROR_STOP=1 -f database/migrations/000_bookkeeping.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_prod_migrator -d "BanknotesCatalog-PROD" -v ON_ERROR_STOP=1 -f database/migrations/001_lookup.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_prod_migrator -d "BanknotesCatalog-PROD" -v ON_ERROR_STOP=1 -f database/migrations/002_seed_lookup.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_prod_migrator -d "BanknotesCatalog-PROD" -v ON_ERROR_STOP=1 -f database/migrations/003_geography.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_prod_migrator -d "BanknotesCatalog-PROD" -v ON_ERROR_STOP=1 -f database/migrations/004_currency.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_prod_migrator -d "BanknotesCatalog-PROD" -v ON_ERROR_STOP=1 -f database/migrations/005_banknote.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_prod_migrator -d "BanknotesCatalog-PROD" -v ON_ERROR_STOP=1 -f database/migrations/006_collection.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_prod_migrator -d "BanknotesCatalog-PROD" -v ON_ERROR_STOP=1 -f database/migrations/007_issue_year_index.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_prod_migrator -d "BanknotesCatalog-PROD" -v ON_ERROR_STOP=1 -f database/migrations/008_geography_flag.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_prod_migrator -d "BanknotesCatalog-PROD" -v ON_ERROR_STOP=1 -f database/migrations/009_currency_name_period_invariant.sql
```

## Future schema changes

Put each subsequent table/key/relation change in a new numbered SQL file under `database/migrations/`. Apply it to DEV, verify, then apply the same file to PROD. Never edit a migration already applied to an environment. Migrations should be transactional where PostgreSQL supports it and should record their version in `migration_meta.schema_migrations`. Seeds are optional synthetic test data in `database/seeds/`.

## DEV seed data

Optional test data, for DEV only. Apply after all migrations, in this order, once:

```text
psql -W -h ##HOST## -p ##PORT## -U banknotes_dev_migrator -d "BanknotesCatalog-DEV" -v ON_ERROR_STOP=1 -f database/seeds/001_dev_geography.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_dev_migrator -d "BanknotesCatalog-DEV" -v ON_ERROR_STOP=1 -f database/seeds/002_dev_banknotes.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_dev_migrator -d "BanknotesCatalog-DEV" -v ON_ERROR_STOP=1 -f database/seeds/003_dev_collection.sql
psql -W -h ##HOST## -p ##PORT## -U banknotes_dev_migrator -d "BanknotesCatalog-DEV" -v ON_ERROR_STOP=1 -f database/seeds/004_dev_flags.sql
```

Each seed file inserts a version-prefixed record into
`migration_meta.schema_migrations` (`001-seed` through `004-seed`) and is not
safe to run repeatedly. Check the migration records before applying seeds.
The flag seed stores file names only. Add the image files separately.