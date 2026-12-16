# Backend Clean Architecture execution plan

Source reviewed at `33b45bb` on 15 December 2026. The checked-in Graphify report is from `86be6050`. It identified `StudioStore` as a dependency hub, and the findings below were checked against current source.

## Review findings

| Priority | Finding | Consequence |
| --- | --- | --- |
| High | `DocumentsController` calls `StudioStore` directly for saves, commits, restores, and reads. The store decides whether edits are stale, evidence is valid, and an assessment is ready. [`documents.controller.ts`](../apps/api/src/documents/documents.controller.ts#L52) · [`studio-store.ts`](../apps/api/src/persistence/studio-store.ts#L398) · [Readiness and restore](../apps/api/src/persistence/studio-store.ts#L511) | Document policy is split between controller, service, and persistence. Testing a business rule in isolation requires extracting it from code that also holds locks and writes data. |
| High | `GenerationService` claims jobs, interprets persisted stages, serializes job data, drives the workflow, and calls the Gemini adapter directly. Assessment validation imports `ProviderError` from the HTTP-provider helper. [`generation.service.ts`](../apps/api/src/generation/generation.service.ts#L142) · [Finalization](../apps/api/src/generation/generation.service.ts#L272) · [`assessment-validation.ts`](../apps/api/src/generation/assessment/assessment-validation.ts#L1) | Changes in SQL, queue recovery, and providers can all affect the same workflow. The dependency on a provider helper also makes a validation failure look like a network or adapter failure. |
| High | `SourcesService` handles multipart input, writes files, owns SQL and indexing, and runs an extraction worker. `storeFile` unlinks a written upload whenever its transaction throws. [`sources.service.ts`](../apps/api/src/sources/sources.service.ts#L88) · [Extraction and indexing](../apps/api/src/sources/sources.service.ts#L181) | PostgreSQL and the filesystem have separate failure modes. If the upload transaction commits and the acknowledgment is lost, the catch path can remove the file while its row survives. This failure path was identified in source and needs reproduction before a fix. |
| Medium | `ClassroomsService` and `DocumentTypesService` use the store as a SQL client and issue Nest HTTP exceptions. `ClassLibraryController` coordinates validation, topic lookup, and material operations. [`classrooms.service.ts`](../apps/api/src/classrooms/classrooms.service.ts#L135) · [`document-types.service.ts`](../apps/api/src/document-types/document-types.service.ts#L10) · [`class-library.controller.ts`](../apps/api/src/sources/class-library.controller.ts#L13) | SQL row shapes, business decisions, and HTTP behavior change together. Document types are a small feature that exposes all three boundaries and has existing API coverage. |
| Medium | Retrieval consumes `SourceRow` and `Chunk` from persistence, while the Qdrant adapter also imports `Chunk` from the store. `ExportsController` chooses the data to export and reads it directly from the store. [`retrieval.ts`](../apps/api/src/sources/retrieval.ts#L1) · [`qdrant-index.ts`](../apps/api/src/providers/qdrant-index.ts#L1) · [`exports.controller.ts`](../apps/api/src/exports/exports.controller.ts#L12) | Storage shapes influence ranking policy and build-time dependencies between adapters. A change to draft or revision lookup also reaches the HTTP delivery code for exports. |

## Target dependencies

Keep the existing feature modules and migrate one workflow at a time. HTTP controllers and queue runners call application operations. Those operations own the workflow and call small interfaces that express what they need from persistence or other services. PostgreSQL, filesystem, extraction, Ollama, Qdrant, and Gemini adapters implement those interfaces. Nest modules assemble the implementations.

```mermaid
flowchart LR
    Inbound["HTTP controllers and queue runners"] --> Application["Application operations"]
    Application --> Policy["Domain rules and validation"]
    Application --> Ports["Application-owned interfaces"]
    Adapters["PostgreSQL, filesystem and provider adapters"] --> Ports
```

- Application code owns decisions such as a stale edit, an invalid source selection, or eligibility to finalize a job. PostgreSQL adapters own SQL, row mapping, locks, storage error translation, and transaction execution. Any application decision that depends on a locked read remains inside the same transaction as the write.
- At the HTTP boundary, parse input and translate expected application errors to the route's existing status and body. Preserve structured details such as readiness `issues`, and let unexpected errors use the existing server error path. Translate provider errors at the adapter boundary and preserve the safe user-facing job or source messages at their current boundary.
- Reuse existing pure assessment logic, `Generator`, and `VectorIndex` where their signatures fit. Use shared contract types and pure cross-app rules such as `readinessIssues` without duplicating them. Keep route-specific schemas, Nest exceptions, PostgreSQL rows, and concrete provider calls at their respective edges.

## Execution sequence

Each implementation phase should produce a separately reviewable diff. Keep the existing API, stored data, migrations, provider selection, prompts, and teacher workflows as compatibility requirements. The repository guide requires approval before the architectural implementation begins.

### 0. Establish the baseline

1. Run the pinned Node and Yarn versions, `yarn install --immutable` if setup is needed, API lint and build, and the complete `yarn test` target against PostgreSQL. Record existing failures before touching production code. Use the existing isolated schemas for database checks.
2. Record current HTTP status, message, and structured payload behavior for the first feature, then repeat when each subsequent feature is migrated. Include both public endpoints and operational callers. `scripts/studio-backup.mjs` directly uses `StudioStore` and `migrationFiles`, so changes to persistence startup or connection ownership need the backup and restore checks.
3. Keep existing tests as characterization. Add a focused regression only where current tests leave a meaningful behavior unverified. Run the affected tests before and after the extraction.

### 1. Pilot with document types

1. Keep the current GET, POST, and PATCH routes. Move list, lookup, insert, and version-checked update SQL into a PostgreSQL adapter for document types. Map row values and database uniqueness failures inside that adapter. Retain the database's atomic edit check and case-insensitive uniqueness constraint for active titles.
2. Inject a document-type repository into the application service using a Nest factory in `document-types.module.ts`. Give the service a framework-free boundary and explicit missing-record, duplicate-title, and stale-edit outcomes. Map those outcomes at the HTTP edge and preserve current messages. Use this slice to establish the import rule and verify that it rejects a deliberate dependency on an outer layer.
3. Verify archived filtering, malformed and unknown IDs, competing edits, duplicate titles including case variants, and the saved guidance snapshot on existing documents. Use the document-type API test and browser workflow, with focused database coverage for any missing concurrency or constraint case. The service should be testable with an in-memory implementation of its repository.

### 2. Establish the document and export boundary

1. Route document list, search, activity, and revision queries through application operations backed by typed reads. Route save, commit, restore, and rename through command operations. Keep SQL row representations private and preserve response fields such as `restoreCheckpoint`.
2. Move the decisions for stale edits, allowed evidence, readiness, warning acknowledgment, and restore checkpoints into document application code or pure policy. Preserve the current transaction scope, lock order, revision creation, edit increments, and no-op saves. Keep evidence lookup across the current draft, revisions, and generation previews. Continue to share readiness rules with the web client.
3. Preserve atomic document creation with attached classroom material and preserve the source/revision behavior of duplication. Use the existing connection and transaction handling for operations that span multiple adapters. Check save races, restore, filing, duplication, revision naming, backup and restore, and the relevant browser workflows.
4. Route export through a document read operation that selects the current draft or requested version. Keep DOCX generation and print rendering at the edge. Verify student and teacher copy content, filenames, headers, and no-draft behavior against the existing API flow.

### 3. Separate classroom, source, and retrieval responsibilities

1. Move classroom SQL behind feature-owned operations for class, topic, and lesson data. Put class-library orchestration behind an application entry point. Preserve archive and ownership rules, topic order, and the class-subject fallback. Test a new classroom document with selected topics and content or format material.
2. Map `Express.Multer.File` at the controller to the upload data the application uses. Separate source commands from processing the next extraction or indexing job. Move raw file operations and the child-process invocation into adapters. Keep upload validation, worker limits, retry policy, persisted statuses, and the shutdown behavior of `BackgroundQueue`.
3. Give retrieval an application-owned source and passage representation and have PostgreSQL map to it. Keep Qdrant as a rebuildable projection of PostgreSQL passages. Verify document and source scoping, source archive behavior, retry after rollback without duplicate passages, and existing Basic, Advanced, Graph, and Off behavior.
4. Characterize failure before and after the upload commit acknowledgment. If the missing-file path reproduces, fix it in its own change. Prove a rolled-back upload is cleaned up and a committed row can still access its original file after a connection loss. Run removal failure tests as well as TXT, PDF, and DOCX ingestion checks.

### 4. Separate the generation workflow from its worker and adapters

1. Separate request and status operations from the operation that processes one persisted job. Keep boot, wake, retries, and shutdown in a worker adapter. Give the PostgreSQL adapter operations for a request-key lookup, guarded claim and stage writes, and atomic finalization. Keep `JobRow`, stored JSON conversion, and SQL predicates inside persistence.
2. Put persisted-stage recovery, source selection, review sequencing, and the decision to return a preview or a revision in application code. Depend on application-owned source reads and cloud review interfaces. Keep Gemini credentials, request shaping, and HTTP validation in the adapter. Preserve explicit cloud review consent, queued model identity, and the current cloud payload. Distinguish invalid assessment output from provider failures while keeping the existing job audit behavior.
3. Prove that retrieval can be requeued, interruption after the model stage does not repeat the model call, and a lost acknowledgment cannot overwrite a committed terminal job. Verify repeated request keys, concurrent teacher edits, and completion that atomically records the revision and terminal audit. Run queue, API, generation-quality, telemetry, and stubbed provider tests. Run `yarn test:live` with the configured Ollama, Qdrant, and PostgreSQL services when available.

### 5. Finish composition and enforce dependencies

1. Put studio model discovery and Gemini connection behind application operations. Keep HTTP parsing and response formatting in `StudioController`, and keep credential verification and storage behind the configured provider boundary. Preserve the loopback and origin checks, redaction, and telemetry route and span behavior.
2. Extend the pilot's import check to each migrated feature. Check value imports, type imports, and re-exports for inward dependency direction. Controllers and workers may use application entry points. Application and policy modules may use shared rules and their own interfaces. Adapter implementations and Nest modules supply concrete I/O. Report the offending source and import when a boundary is crossed.
3. Remove obsolete paths after checking consumers, including operational scripts. Update `AGENTS.md` to document the verified boundaries and refresh the Graphify map. Re-run `yarn lint`, `yarn build`, `yarn test`, and `yarn test:browser`. Record the live smoke result or its blocker. A phase can be reverted before dependent phases land, with no database migration rollback.

## Baseline observed during the review

- API compilation with `node apps/api/build.mjs` and backend plus contracts lint with the installed ESLint executable passed.
- The generation-quality, provider adapter, and telemetry suites passed all 27 tests. Both non-database queue tests passed.
- PostgreSQL-backed API and persistence checks and browser workflows remain unverified. Docker's engine pipe was inaccessible and the default PostgreSQL port timed out. Corepack could not resolve the Yarn download host for pinned Yarn 4.18.1, so the passing checks used installed dependencies directly. The shell's Node version was 24.19.0, while `.node-version` pins 26.14.0.
