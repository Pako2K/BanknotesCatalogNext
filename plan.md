# Banknotes Catalog: Project Start Plan

## Goal

Start a numismatic reference catalog and personal collection manager from scratch, developing primarily in Visual Studio Code. Begin with a local Windows development setup and keep the design straightforward to move to cloud hosting later.

## Initial decisions and assumptions

- **Client:** Web-first responsive application; decide later whether a PWA/offline behavior is needed or whether separate mobile/desktop apps are justified.
- **Language/runtime/framework:** TypeScript on Node.js with Next.js. Next.js supplies the React web UI and server/API capabilities.
- **Database:** PostgreSQL installed natively on Windows; Docker is optional, not a prerequisite.
- **Database schema changes:** Start with ordered, version-controlled SQL migrations; consider an ORM only if it solves a concrete need.
- **Images:** Excluded from the MVP. If added later, begin with local storage behind an interface and keep the option to move to S3-compatible object storage.
- **Services:** No paid or cloud-dependent services required for local development.
- **Accounts and roles:** Multi-account application remains in the MVP, although the owner expects to be the only initial user. Registered users get the collector role by default; admin is an additional role/capability. Unauthenticated visitors are guests. Authentication must be implemented for the MVP; the specific approach remains to be selected.
- **Authentication entry and collection visibility:** The header provides the login entry. Above 920 px, the navigation is aligned to the right and vertically centered in a single-row header. At 920 px and below, the catalog navigation moves to a second row below the header brand and login control. Below 450 px, the brand icon is hidden and the login control remains aligned with the title. All menu items remain enabled, including “My Collection”; unauthenticated users can open the login window from the login control or My Collection.
- **Styling:** Start with standard CSS/CSS Modules; add a UI framework only if a concrete need appears.
- **GitHub:** Use GitHub for source control and issues. Keep the new repository private initially unless the owner chooses otherwise; do not put credentials, personal collection exports, or unlicensed banknote images in source control.
- **Reference sources:** The initial research references are the *Standard Catalog of World Paper Money* and Colnect. Record provenance for catalog facts; do not assume public availability or attribution alone grants reuse rights.
- **Out of MVP:** Valuation, trading, public sharing (including viewing other users' public collections), advanced offline support, and native mobile/desktop clients.

## Confirmed product requirements

- **Collector:** Can browse the reference catalog and create, view, update, and delete their own collection records. Registered accounts receive this role by default.
- **Admin:** An additional role that can create and update reference-catalog records; admin and collector are additive.
- **Guest:** An unauthenticated visitor, with read-only access to the reference catalog.
- **Initial rollout:** The owner expects to be the only initial user; this does not remove multi-account support from the MVP.
- **Initial admin provisioning:** The owner will register through the normal flow as a collector, then manually grant their account the application Admin role in the local database. PostgreSQL administrator access is separate from the application's Admin role.
- **Collection privacy:** Public collection visibility and sharing are deferred. In the MVP, collectors can access only their own collection.
- **Images:** Not part of the MVP.
- **Banknote catalog structure:** A series groups related banknotes, has one required series-level issuing authority, and has a name unique within its currency. Its issue-year span is derived from the issue years of its variants rather than stored separately. A banknote type belongs to a series and records both its nominal denomination and its printed face-value expression (amount plus currency unit). Different expressions can represent the same nominal value, such as 1 pound and 20 shillings; face-value amounts must accommodate integers, decimals, and fractions. Each variant belongs to one type and has a required issue year, estimated if necessary. Variant details include printed date, up to four signatories and titles, serial-number format, printer/imprint, security features, additional printed codes, and classifications such as specimen, proof, remainder, replacement, error, or numismatic product. Every variant has a primary catalog reference and may have one alternative; IDs are unique across sources within the same currency and geographic entity. Issuer and geographic context are recorded at the series level, while each catalog reference carries its own entity scope. Catalog sources have a title only; editions are not modeled separately. Store catalog identifiers as references, not as database primary keys.
- **Currency and geographic relationships:** Each series must link to a specific currency and may be associated with one or more countries, territories, regions, or economic unions. Do not assume a single country field or a simple geographic hierarchy. Keep the currency-wide relationship to an entity distinct from the issuing authority and from the geography of a particular series. Currency-geography relations distinguish an issuing jurisdiction, an entity authorized by agreement to issue and use a currency, an entity allowed to use it as legal tender by agreement, and an entity that unilaterally declares it legal tender. Series-geography relations record issue-specific areas, such as where a series was issued for or intended to circulate.
- **Currency and geographic codes:** Store optional ISO 4217 alphabetic currency codes (three letters) and optional ISO 3166-1 alpha-3 codes for geographic entities when assigned. Codes are external identifiers, not primary keys, and their absence does not imply a lack of legitimacy or recognition.
- **Currency names and note wording:** A currency has a current short name and official name. Preserve superseded names with the kind of name and validity years without creating a new currency identity or changing its ISO code. Currency units can store a direct plural name or dated quantity-specific names when the plural form varies by quantity. A banknote type can override the unit name when exceptional printed wording differs from the currency-unit definition. If a qualifier is part of the face-value unit printed on banknotes (for example, “peso convertible”), model it as a dated alternative currency unit and retain the exact face-value wording on the banknote type.
- **Geographic entity location and kind:** Each geographic entity references one primary continent and may reference a secondary continent. Continents and entity kinds are stored in lookup tables with stable codes, display labels, and sort order; entity types also have explanatory descriptions. The six project continents are Europe, Asia, Africa, Oceania, North America (including Central America and the Caribbean), and South America. Entity kinds are state, subnational entity, dependent/overseas territory (including colonies and dependencies), supranational union, or other. This is a practical catalog taxonomy, not an international determination of sovereignty or recognition; dated relations record colonial administration, recognition, and other political relationships.
- **Collection records:** Each collection item represents one physical banknote and references a banknote variant. A grading/condition value from the agreed scale below is required. Acquisition date, seller, purchase price, and notes are optional. Notes can capture condition descriptions, serial numbers, or other details specific to that physical note.
- **MVP workflows:** Browsing/searching the reference catalog and managing a collector's own collection are a first approximation.

### Agreed banknote grading scale

The grades are listed in order from best to worst. `UNC-` is an additional intermediate grade between `UNC` and `XF`.

| Code | Grade | Description |
| --- | --- | --- |
| `UNC` | Uncirculated | Perfect or nearly perfect. |
| `UNC-` | Uncirculated- | Nearly perfect but with some noticeable light defect. |
| `XF` | Extremely Fine | Paper is clean with only 1–2 light folds or creases. Corners are sharp. |
| `VF` | Very Fine | Evidence of handling and light wear; may have several folds. Paper may be dirty or have some color loss. Corners are not sharp. |
| `F` | Fine | Used note with clear signs of use, several folds and creases. Paper is soft and may have stains. Corners are rounded. |
| `VG` | Very Good | Heavily used note; may have holes in the center from folding, staple marks, or pinholes. |
| `G` | Good | Damaged note with holes, stains, strong folds and creases, or small missing pieces. |
| `P` | Poor | Severely damaged note with stains, holes, missing pieces, or tape holding pieces together. |
| `REP` | Reproduction | A copy, photocopy, or facsimile. |

## Detailed steps

### 1. Agree on a small first release

The core scope decisions are set: multiple accounts, additive admin/collector roles, guests as unauthenticated visitors, no images, no public collection sharing/viewing, and no valuation/trading/offline/native clients in the MVP. The initial banknote schema is defined in the migration and its design reference; future schema changes should use new migrations.

Review the terms and permitted use for each reference source before importing or reproducing any of its data. In particular, Colnect reuse is not approved for the app unless written permission/license covers the app's storage and display of that data to users.

**Exit condition:** Authorization behavior for the MVP is implemented as specified; reference-data sources and permitted uses are documented; the initial schema is reviewed before applying it to DEV.

### 2. Prepare the Windows development environment in VS Code

- Install or verify Visual Studio Code, Git for Windows, and a current Node.js LTS release (npm is included).
- Install PostgreSQL for Windows. pgAdmin is an optional graphical tool for creating the development database and inspecting it.
- Use VS Code's built-in Source Control and integrated PowerShell terminal. Sign in to GitHub through VS Code when prompted.
- Add only useful extensions: GitHub Pull Requests and Issues if managing issues/PRs in the editor is desired, and a PostgreSQL client extension only if pgAdmin is not convenient.
- Verify Git, Node.js, npm, and PostgreSQL are available from the terminal. Do not install Docker unless a later task benefits from it.

**Exit condition:** VS Code can run Node/npm commands, Git works, and PostgreSQL is running locally.

### 3. Create and publish the GitHub repository

- Create a project folder and open it in VS Code.
- Initialize Git and add a concise README, `.gitignore`, and this architecture/start plan (store the maintained copy in the repository, such as `docs/architecture.md`).
- Create a GitHub repository from VS Code's Source Control **Publish to GitHub** flow, or create it on GitHub and add it as the remote. Private is the safe default for an early project.
- Make the initial commit and verify the `main` branch is pushed.
- Keep secrets in untracked environment files; commit a placeholder `.env.example`, never real passwords or keys. Do not commit the local database, personal collection data, or images without appropriate rights.

**Exit condition:** A clean repository exists on GitHub and can be opened, edited, committed, and pushed from VS Code.

### 4. Scaffold and verify the application

- From VS Code's integrated terminal, create a Next.js project using the current `create-next-app` prompts/options.
- Select TypeScript, the App Router, and ESLint. Use npm. Prefer the `src` directory and the default import alias if offered.
- Start with the generated page and replace it only after confirming the development server and production build work.
- Add a README section with the exact local setup/run commands; commit this working baseline.

**Exit condition:** The starter app runs locally and passes its initial lint/build checks.

### 5. Connect local PostgreSQL safely

- Create a dedicated development database and a non-superuser application role; do not use the PostgreSQL administrator account from the app.
- Keep database provisioning separate from ordered SQL migrations for PostgreSQL schema changes.
- Store the local connection string in an ignored environment file. Add only a redacted placeholder to `.env.example`.
- Apply and verify `database/migrations/000_bookkeeping.sql` through `006_collection.sql` in numeric order in DEV; apply the same files to PROD only when ready.
- Add a small, clearly fake seed dataset for development; never seed real personal collection data.
- After registering normally, the owner will use pgAdmin/SQL with PostgreSQL administrator access to add the application Admin role to their own account. The running application must use a separate, least-privilege database role, never the PostgreSQL superuser.

**Exit condition:** The app can connect to PostgreSQL, apply a migration, and read/write development records locally.

### 6. Build on the initial domain model and define application boundaries

- Separate the shared catalog from each user's collection: a banknote type has variants, and each collection item represents one physical banknote linked to a variant. Collection items belong to an account and store the required grading/condition plus optional acquisition date, seller, purchase price, and notes.
- Use the initial currency, series, issuer, geographic, type, variant, account, and collection relationships in [database-design.md](./docs/database/database-design.md). Add more detailed historical and political relationships through later migrations as requirements become concrete.
- Keep database access on the server side and expose client-independent HTTP endpoints for future clients.
- Images are out of MVP scope, so do not build file upload/storage yet.
- Add focused tests for role-based authorization, ownership boundaries, validation, and key domain behavior before expanding the model.

**Exit condition:** The schema supports multiple accounts and the agreed permissions without mixing catalog facts and user collection data.

### 7. Build the MVP incrementally

Suggested implementation order:

1. Browse and view reference entries.
2. Search and filter catalog entries.
3. Register/authenticate accounts and enforce the agreed admin, collector, and guest permissions.
4. Add, edit, and remove items from the signed-in collector's own collection.
5. Record the collection details agreed for the MVP; exclude images.
6. Add import/export or backup only after the core data model is stable.

Build each slice end-to-end (screen, server/API behavior, persistence, validation, and tests). Keep the interface responsive and accessible.

### 8. Establish a safe VS Code + Copilot working loop

- Work in small, reviewable tasks and keep the plan/README current as decisions change.
- For each coding task, ask Copilot to inspect the relevant code first, make a bounded change, and add or update focused tests.
- Review the diff in Source Control, run lint/tests/build in the integrated terminal, then commit with a clear message.
- Use branches and pull requests when a change is substantial; for small solo changes, direct commits to `main` are acceptable if the user prefers.
- Never paste credentials or private collection data into prompts or commit them to GitHub.

### 9. Prepare for later hosting without requiring it now

- Keep configuration in environment variables and use ordered SQL migrations as the database change history.
- Document how to back up and restore local PostgreSQL data and, if introduced later, image files.
- When deployment is wanted, select a container host or other target, managed PostgreSQL if useful, and S3-compatible image storage. Test migrations and backups before moving real collection data.
- Add GitHub Actions CI only when useful; its free usage limits and hosting are optional and are not needed for local development.

## Database design status

The MVP schema is implemented by the ordered migrations [000_bookkeeping.sql](./database/migrations/000_bookkeeping.sql), [001_lookup.sql](./database/migrations/001_lookup.sql), [002_seed_lookup.sql](./database/migrations/002_seed_lookup.sql), [003_geography.sql](./database/migrations/003_geography.sql), [004_currency.sql](./database/migrations/004_currency.sql), [005_banknote.sql](./database/migrations/005_banknote.sql), and [006_collection.sql](./database/migrations/006_collection.sql), and documented in [database-design.md](./docs/database/database-design.md). The design document is authoritative for relationships, tables, fields, and constraints.

## Important decisions to revisit

- Authentication approach and secure account lifecycle (registration, login, password reset).
- Exact admin permission boundaries and how additional admins are assigned. The initial local Admin role will be granted manually after normal registration.
- Whether to add public collection visibility after the MVP.
- Catalog-data maintenance workflow and catalog-source updates.
- Written permission/licensing for use of Colnect data and the *Standard Catalog of World Paper Money*; image licensing if images are added later.
- Deployment target and backup policy before storing valuable real collection data.

## Work items

1. Select an authentication approach and define how admin privileges are assigned.
2. Verify permission to use reference data; until then, do not ingest or republish Colnect content.
3. Prepare Windows tools and create/publish the GitHub repository from VS Code.
4. Scaffold the Next.js TypeScript application and verify it locally.
5. Apply and verify the initial SQL migration in DEV, then connect the application to PostgreSQL using its runtime role.
6. Implement and test authentication, role permissions, catalog, and own-collection workflows in small vertical slices.
7. Document backup/recovery and optional cloud migration before production use.

## Reference-data rights and provenance note

Not using photographs reduces image-rights risk but does not by itself establish permission to reuse catalog text or systematically reproduce a database. In some jurisdictions, individual facts may not be protected by copyright while an original compilation or a database may have separate protections; website terms can also impose contractual limits. Attribution is good provenance practice, but it does not replace permission where permission is required. Laws and terms vary by jurisdiction and source.

The user-provided Colnect Terms of Service state that:

- Website content is for information and personal use; copying, reproducing, distributing, or otherwise exploiting it for other purposes requires prior written consent (Sections 4A and 5A).
- Automated access is restricted; Colnect's API requires prior written permission and access only under the requested, documented license (Sections 4C/F and 10A-D).
- API-derived content may only be made available to third parties as described in the API request; a license may be revoked, and extracted content must then be deleted (Section 10E-F).
- If using the API, the application must visibly include: **"Catalog information courtesy of Colnect, an online collectors community."** and link to a relevant Colnect page (Section 10G).
- Colnect's terms also address rights in user contributions, but the terms disclaim responsibility for the intellectual-property status of user submissions; clarify rights for underlying contributed records before relying on them.

Therefore, the project must not copy, scrape, store, or display Colnect catalog content based only on public website access or attribution. Before any use, obtain written permission whose scope explicitly allows this multi-user application's retention and display of the selected data; confirm any API attribution, redistribution, deletion, and contributor-rights conditions. The exact current terms should be checked again before use.

The owner expects to be the only initial user, which may make a private catalog closer to personal use, but it does not conclusively determine whether copying entries into separate software is allowed. Avoid bulk/manual or automated copying until the source permissions are understood, and obtain permission that explicitly covers multi-user access before other people can access Colnect-derived content.

For the *Standard Catalog of World Paper Money*, separately review the publisher's rights/terms before importing its entries. For any source, keep provenance (source, edition/page or URL, and lookup date where practical), avoid copying expressive descriptions, and do not assume attribution alone grants reuse rights. This is general product guidance, not legal advice.

