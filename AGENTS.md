# Classroom Studio engineering guide

## Working in this repository

- Read the shared [working agreements](../agent-home/steering/working-agreements.md) and any scoped `AGENTS.md` before editing. Check Git status and preserve existing changes. Surface conflicting instructions before changing their scope.
- Classroom Studio is a local teacher workspace for organizing course material and creating, revising, and exporting assessments. Use Yarn as pinned in `package.json`, Node as pinned in `.node-version`, and the existing Nx project targets. Keep `yarn.lock` consistent and use `yarn install --immutable` for fresh installs and CI.
- For every coding task, refresh the [Graphify map](graphify-out/GRAPH_REPORT.md) **before editing**, query the affected area, and verify the graph findings in source. Refresh the map **again after the final code change** so the checked-in report and graph reflect the result. Do not treat a failed launcher as permission to skip these steps.
- On Windows PowerShell, use the working uv-installed Python module for both steps: `& "$(uv tool dir)\graphifyy\Scripts\python.exe" -m graphify update .` and `& "$(uv tool dir)\graphifyy\Scripts\python.exe" -m graphify query "<affected area>"`. The `graphify.exe` launcher can be blocked by Windows application control. On other platforms, use `graphify update .` and `graphify query "<affected area>"`.

## Responsibilities and dependencies

| Area | Responsibility |
| --- | --- |
| `apps/web/src/app` | Angular standalone components and templates present the teacher workflow. `features/` owns workflow state and coordination, `core/` holds browser API and localization services, and `shared/` holds reusable presentation code. |
| `apps/web/src/app/features/workspace` | `WorkspaceStore` owns the working document, navigation, and conflict UI. `WorkspaceAutosave` coordinates delayed saves and shares one in-flight save sequence across callers. |
| `apps/web/src/app/features/generation` | `GenerationApi` owns generation requests and retry keys. `GenerationTracker` reconciles submissions with polling and updates notifications. |
| `apps/api/src` | NestJS controllers validate transport input and translate application errors. Feature application code owns workflows and defines the interfaces its adapters implement. Nest modules assemble the features and adapters. |
| `apps/api/src/generation` | `GenerationRequests` owns submission and status. `GenerationService` owns generation and persisted-stage recovery. `GenerationWorker` manages queue lifecycle. `PostgresGenerationJobs` implements job persistence and guarded stage writes. |
| `apps/api/src/documents` | `DocumentChanges` owns save, readiness, and revision policy inside the existing database transaction. `DocumentsService` owns document creation, filing, and duplication. |
| `apps/api/src/classrooms` and `apps/api/src/sources` | Classroom and source services own application decisions. `SourceProcessor` advances extraction and indexing. PostgreSQL adapters map database rows, `LocalSourceFiles` owns the original files and extraction subprocess, and `SourceWorker` manages queue lifecycle. |
| `apps/api/src/generation/assessment` | Assessment requirements, planning, and validation live here. Keep new policy functions independent of NestJS and external services. |
| `apps/api/src/grading` and `apps/web/src/app/features/grading` | Grade approved revisions separately from drafts. The grading service validates teacher decisions and starts a local review directly for each submitted paper. The sheet owns unsaved paper edits. Keep student data out of material indexing, generation audit, cloud review and exam exports. |
| `apps/api/src/persistence` and `apps/api/migrations` | `StudioStore` assembles storage for the API and backup tools. `PostgresDatabase` owns the connection, transactions, and startup migrations. `PostgresDocuments` and `PostgresSources` own their queries and row mapping. Original uploads live under the configured data directory. |
| `apps/api/src/providers` | The provider module selects demo or live adapters. Ollama handles local model calls, Qdrant stores a rebuildable retrieval index, and Gemini handles optional cloud review. |
| `apps/api/src/telemetry` | Framework-independent logger and tracer factories share OpenTelemetry context. The NestJS adapter owns SDK startup, HTTP instrumentation, and shutdown. Use fixed log messages and registered route templates. |
| `libs/contracts/src` | Shared Zod schemas and inferred TypeScript types define the HTTP data contract. |
| `tests`, `fixtures`, and `scripts` | Node test suites, Playwright workflows, teaching fixtures, and operational commands. |

- Both apps may import `libs/contracts`. Within contracts, import definitions from their owning modules and expose them through `index.ts`. Keep application, framework, filesystem, database, and network dependencies out of contracts. Keep the web app independent of API implementation modules and communicate through HTTP and shared contracts.
- Keep dependencies pointing toward the policy they serve. Put framework and I/O concerns at the edges. Use existing Nest injection tokens for provider substitution, and keep HTTP handlers, SQL, and provider-specific requests out of generation policy. Keep new dependencies acyclic. Use types and small interfaces at real boundaries.
- Keep policy and application modules free of NestJS, SQL, and concrete I/O adapters. Backend ESLint import restrictions cover new API files by default. Keep adapter and composition exceptions explicit in `eslint.config.mjs` and verify them in `tests/architecture.test.mjs`. Keep locking and transaction execution in adapters and make decisions that depend on locked data within the same transaction as the write.
- In Angular, follow the surrounding standalone, `OnPush`, and signal conventions. Keep request code in API clients and feature state in the owning feature. Preserve document navigation, save, and locale-change behavior. Give each custom translation ID one source string. When changing UI copy, update both locale catalogs and verify message IDs and placeholders.
- Follow the [Classroom Studio design system](docs/design-system.md) when changing frontend layouts, controls, tables, or status treatments.
- Keep relative TypeScript source imports extensionless. The API build rewrites them to Node ESM paths. JavaScript scripts and tests importing compiled code use explicit `.js` paths.

## Code and refactoring

- Use descriptive domain names. Follow the surrounding lower-case hyphenated filenames, PascalCase type and class names, and camelCase functions and fields. Name operations for their effects and use explicit parameters, return values, and side effects at boundaries.
- Give functions and modules cohesive responsibilities. Keep dependencies small and substitutable, and use composition to extend behavior where a real variation exists. Prefer simple control flow, focused interfaces, and immutable values where they clarify ownership. Keep collaborators behind meaningful operations so callers do not need to navigate their internals.
- Keep one source of truth for shared rules. Verify usage before removing code. Use named constants for meaningful domain values and comments for rationale or invariants. Evaluate complexity through responsibilities, coupling, and control flow. Introduce abstractions, patterns, and dependencies only when they solve an observed problem.
- Make small, reversible changes. Characterize observable behavior before structural changes, add regression tests for defects, and use red-green-refactor for new behavior where practical. Address the root cause and improve directly related code as you work.
- Preserve existing clients and stored data. Seek explicit approval for significant architecture, API, schema or migration, security, compatibility, workflow, or major dependency changes, and for destructive actions. Preserve quality gates and use truthful test results. Commit or push only with authorization.

## Reliability and security

- Validate requests at the controller boundary and provider output before persisting it. Return actionable expected errors, retain diagnostic context where appropriate, and keep secrets, private notes, and raw source material out of logs and error responses.
- Keep the API loopback-only and preserve the host and origin checks. Treat cloud review consent and its payload boundaries as security-sensitive behavior. Store secrets outside tracked files and use least privilege for provider and database access.
- Use parameterized SQL for values and keep multi-step writes in the owning transaction. Consider retries, concurrent edits, startup recovery, and file or index cleanup when changing state. Keep upload limits, provider timeouts, and resource cleanup intact.
- Recover background work from its persisted stage. Generation may requeue retrieval, and an interrupted model or validation stage requires a new attempt. Preserve terminal jobs when a commit acknowledgment is lost. Stop scheduling background retries during shutdown.

## Testing and quality gates

| Check | Command and prerequisites |
| --- | --- |
| Dependency reproducibility | `yarn install --immutable` |
| ESLint | `yarn lint` |
| Build and type checking | `yarn build` compiles the API and checks Angular templates. For TypeScript-only checks, use `yarn tsc --noEmit -p apps/api/tsconfig.json` and `yarn tsc --noEmit -p apps/web/tsconfig.json`. |
| Node unit, adapter contract, and PostgreSQL/API integration tests | `yarn test`. The API test target builds first. Start PostgreSQL with `docker compose up -d --wait postgres`. |
| Browser workflows | `yarn test:browser` after `yarn build`, with PostgreSQL and Edge on Windows or Playwright Chromium in CI. Tests use an isolated PostgreSQL schema. |
| Localization | `yarn i18n:extract` to regenerate the source catalog and `yarn i18n:check` to verify English and German coverage. |
| Live provider smoke test | `yarn test:live` when changing the live workflow and the configured PostgreSQL, Ollama models, and Qdrant are available. See the [developer guide](README.md#checks-and-translations). |

- Follow `.prettierrc.json`, `.prettierignore`, and nearby formatting. There is no repository formatting target. Review the diff for formatting churn, duplication, unnecessary complexity, boundary crossings, and changes to security or dependency risk.
- Prefer fast deterministic unit tests for policy, stubbed HTTP adapter tests for provider contracts, PostgreSQL integration tests for persistence behavior, and browser tests for teacher workflows. Assert observable outcomes and cover meaningful error cases and concurrency. Keep fixtures isolated and use coverage to guide gaps.

## Definition of done and continuous improvement

- Confirm the normal entry points work, existing behavior and compatibility are preserved unless approved, and relevant failure and edge cases are covered. Review the diff for clarity, cohesion, safe dependency direction, and compliance with this guide.
- Run the applicable gates and compare with the baseline. Record commands, pre-existing failures, and any unverified behavior with its cause. Never disable checks or suppress failures to obtain a pass.
- Update the README for workflow or operational changes and this guide when verified stack, boundaries, or gates change. Record consequential architectural decisions with context, alternatives, trade-offs, and effects when an ADR adds value. Keep audit findings and temporary plans outside this permanent guide.

## AI-assisted UI/UX work (addendum)
- Prefer deleting or simplifying over adding UI. No new abstractions unless required by the fix.
- Use Spartan UI primitives + Tailwind tokens only. No custom CSS, no raw px, no @media/@container.
- AFB is derived and read-only — never a dropdown.
- Persistent document header stays mounted across tab switches.
- German UI copy; update both locale catalogs (`yarn i18n:extract` then `yarn i18n:check`).
- Do not refactor adjacent code, rename symbols, or change public APIs unless the task names them.
- If symbols or file paths are ambiguous, stop and ask before editing.
- Verify per engineering guide: `yarn lint`, `yarn test`, relevant `yarn test:browser` cases.