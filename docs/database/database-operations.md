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

Apply the first migration from the repository root using the environment's migrator role:

```text
psql -W -h ##HOST## -p ##PORT## -U banknotes_dev_migrator -d "BanknotesCatalog-DEV" -v ON_ERROR_STOP=1 -f database/migrations/001_initial_schema.sql
```

The single-file migration keeps table structure, indexes, triggers, lookup data, and migration tracking in one transaction. It seeds roles, grades, geographic lookup values, currency-geography relation types, banknote instrument and composition types, calendar types, and banknote-variant feature, code, and classification types. Check the `migration_meta.schema_migrations` record before applying it; do not run the same migration twice.

Check whether a version is already applied with:

```text
psql -W -h ##HOST## -p ##PORT## -U banknotes_dev_migrator -d "BanknotesCatalog-DEV" -c "SELECT version, description, applied_at FROM migration_meta.schema_migrations ORDER BY version"
```

After applying and verifying it in DEV, apply the exact same file to PROD when you are ready:

```text
psql -W -h ##HOST## -p ##PORT## -U banknotes_prod_migrator -d "BanknotesCatalog-PROD" -v ON_ERROR_STOP=1 -f database/migrations/001_initial_schema.sql
```

## Future schema changes

Put each subsequent table/key/relation change in a new numbered SQL file under `database/migrations/`. Apply it to DEV, verify, then apply the same file to PROD. Never edit a migration already applied to an environment. Migrations should be transactional where PostgreSQL supports it and should record their version in `migration_meta.schema_migrations`. Seeds are optional synthetic test data in `database/seeds/`.

