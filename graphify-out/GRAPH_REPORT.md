# Graph Report - classroom-studio  (2026-12-22)

## Corpus Check
- 197 files · ~109,880 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 9, (none) 6, .example 1)

## Summary
- 1889 nodes · 4909 edges · 85 communities (59 shown, 26 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 316 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7d2aa029`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StudioStore
- classrooms.ts
- DocumentSummary
- src/index.ts
- package.json
- DataTable
- Documented Teacher Workflow
- api/src/main.ts
- GenerationControls
- check
- dependencies Configuration
- hlm.ts
- ui
- ApplicationError
- Job
- compiler Options
- verify Configuration
- DocumentFiling
- web/tsconfig.json Configuration
- nx.json Configuration
- @playwright/test
- DocumentTypesManager
- Settings
- postgres
- assessment-export.ts
- generation.service.ts
- @nestjs/common
- scripts Configuration
- compiler Options
- ollama-generator.ts
- DocumentsPage
- @angular/core
- app.module.ts
- AssessmentEditor
- .enqueue
- ollama-adapters.test.mjs
- SourcesController
- AuditPage
- PostgresClassrooms
- PostgresGenerationJobs
- audit-page.ts
- GenerationWorker
- http/application-error.ts
- SourcesService
- WorkspaceStore
- ClassroomsApi
- Classroom Studio engineering guide
- Revision
- ClassMaterialInput
- studio-backup.mjs
- retrieval.ts
- .run
- ref_node_path
- CreateDocument
- documents.service.ts
- ClassroomsPage
- exports.controller.ts
- ProviderError
- SimplerWording
- sources.service.ts
- ClassLibraryPanel
- Classroom Studio engineering guide
- document-types-manager.ts
- .prettierrc.json
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- ref_node_crypto
- classrooms-page.ts
- ClassroomRepository
- app.ts
- src/application-error.ts
- generation-sources.ts
- smoke-ollama.mjs
- postgres-classrooms.ts
- GenerationAudit
- audit.module.ts
- PostgresDatabase
- assessment-validation.ts
- engines
- ClassMaterialInput
- ClassroomInput
- @typescript-eslint/parser

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 109 edges
2. `ApplicationError` - 59 edges
3. `Job` - 43 edges
4. `ui()` - 42 edges
5. `@angular/core` - 40 edges
6. `check()` - 39 edges
7. `Settings` - 36 edges
8. `StudioStore` - 34 edges
9. `ClassroomsPage` - 32 edges
10. `Assessment` - 31 edges

## Surprising Connections (you probably didn't know these)
- `3. Separate classroom, source, and retrieval responsibilities` --references--> `BackgroundQueue`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/background-queue.ts
- `Review findings` --references--> `ProviderError`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/application-error.ts
- `Review findings` --references--> `ClassroomsService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/classrooms/classrooms.service.ts
- `Review findings` --references--> `DocumentTypesService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/document-types/document-types.service.ts
- `Review findings` --references--> `DocumentsController`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/documents/documents.controller.ts

## Import Cycles
- None detected.

## Communities (85 total, 26 thin omitted)

### Community 0 - "StudioStore"
Cohesion: 0.11
Nodes (13): Chunk, SourceRow, StudioStore, 0. Establish the baseline, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters (+5 more)

### Community 1 - "classrooms.ts"
Cohesion: 0.10
Nodes (18): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, SourceMaterials, ClassChatReply (+10 more)

### Community 2 - "DocumentSummary"
Cohesion: 0.16
Nodes (10): contextView(), kinds, topicTextLimit, DocumentContext, DocumentPage, DocumentSearch, DocumentSummary, documentKind() (+2 more)

### Community 3 - "src/index.ts"
Cohesion: 0.08
Nodes (27): AssessmentBrief, Section, evidenceFor(), Copy, ReviewMode, workspaceTabs, HlmSheet, designCopy (+19 more)

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (43): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, eslint@10.14.0, nx@24.0.5 (+35 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "api/src/main.ts"
Cohesion: 0.09
Nodes (19): AppModule, generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger, logger (+11 more)

### Community 9 - "check"
Cohesion: 0.07
Nodes (6): ClassroomsController, DocumentsController, check(), StudioController, StudioModels, 5. Finish composition and enforce dependencies

### Community 10 - "dependencies Configuration"
Cohesion: 0.06
Nodes (33): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+25 more)

### Community 11 - "hlm.ts"
Cohesion: 0.10
Nodes (27): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+19 more)

### Community 12 - "ui"
Cohesion: 0.24
Nodes (7): ui(), compare(), fields, locate(), Located, orderAmongShared(), VersionComparison

### Community 13 - "ApplicationError"
Cohesion: 0.20
Nodes (3): ApplicationError, DocumentChangeStore, selectSources()

### Community 14 - "Job"
Cohesion: 0.12
Nodes (8): simplifyWording(), GenerationJob, GenerationJobs, DraftReview, briefLimits(), GenerationObserver, GenerationService, Job

### Community 15 - "compiler Options"
Cohesion: 0.15
Nodes (12): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, noEmitOnError, outDir, rootDir (+4 more)

### Community 16 - "verify Configuration"
Cohesion: 0.09
Nodes (21): NX_DAEMON, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, jobs, verify, name, on (+13 more)

### Community 18 - "web/tsconfig.json Configuration"
Cohesion: 0.14
Nodes (13): angularCompilerOptions, strictInjectionParameters, strictTemplates, compilerOptions, allowSyntheticDefaultImports, lib, module, moduleResolution (+5 more)

### Community 19 - "nx.json Configuration"
Cohesion: 0.17
Nodes (11): analytics, cache, defaultBase, cache, neverConnectToCloud, $schema, targetDefaults, build (+3 more)

### Community 21 - "DocumentTypesManager"
Cohesion: 0.06
Nodes (13): DocumentTypesController, DocumentTypesModule, DocumentTypeRepository, DocumentTypesService, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row (+5 more)

### Community 22 - "Settings"
Cohesion: 0.18
Nodes (8): ExportData, PostgresDocuments, decode(), encode(), now(), Side, Assessment, Settings

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.12
Nodes (13): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), rule (+5 more)

### Community 25 - "generation.service.ts"
Cohesion: 0.18
Nodes (11): InvalidAssessmentError, validateAssessment(), generationParameters(), PROMPT_VERSION, GenerationRequests, addUsage(), reviewDraft(), reviewPass() (+3 more)

### Community 26 - "@nestjs/common"
Cohesion: 0.09
Nodes (25): updateSchema, commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema (+17 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "ollama-generator.ts"
Cohesion: 0.12
Nodes (23): assessmentDraftInstructions, assessmentRevisionInstructions, ModelAssessment, ModelQuestion, DemoGenerator, ecosystem, localization, pastExamFactInstructions (+15 more)

### Community 31 - "@angular/core"
Cohesion: 0.24
Nodes (4): ApiError, RequestOptions, StudioApi, @angular/core

### Community 32 - "app.module.ts"
Cohesion: 0.17
Nodes (11): ClassroomsModule, StudioConfigModule, StudioConfig, DocumentsModule, GenerationModule, PersistenceModule, ConfiguredGemini, GENERATOR (+3 more)

### Community 37 - "AuditPage"
Cohesion: 0.06
Nodes (16): AuditRecords, AuditRow, AuditTotals, orderBy, PostgresAuditRecords, AuditApi, AuditDetailSheet, AuditPage (+8 more)

### Community 38 - "PostgresClassrooms"
Cohesion: 0.12
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 39 - "PostgresGenerationJobs"
Cohesion: 0.15
Nodes (5): GenerationInput, JobClaim, jobFromRow(), JobRow, PostgresGenerationJobs

### Community 40 - "audit-page.ts"
Cohesion: 0.16
Nodes (15): interfaceLocale, requested, emptyPage, ClassDocuments, formatTimestamp(), HlmBadge, HlmCard, Icon (+7 more)

### Community 42 - "GenerationWorker"
Cohesion: 0.17
Nodes (4): GenerationWorker, BackgroundQueue, logger, retryDelays

### Community 43 - "http/application-error.ts"
Cohesion: 0.25
Nodes (4): ApplicationErrorFilter, statusByKind, @nestjs/core@12.4.2, @nestjs/core

### Community 44 - "SourcesService"
Cohesion: 0.15
Nodes (3): SourceCommandStorage, Upload, SourcesService

### Community 45 - "WorkspaceStore"
Cohesion: 0.06
Nodes (6): WorkspaceAutosave, WorkspaceStore, Tab, ClassDocumentSelection, Source, SourceRole

### Community 47 - "Classroom Studio engineering guide"
Cohesion: 0.25
Nodes (6): Classroom Studio design system, Foundation, Frontend checks, Page layout and tables, Shared Angular components, Status and feedback

### Community 48 - "Revision"
Cohesion: 0.28
Nodes (3): RevisionRow, VersionHistory, Revision

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 51 - "retrieval.ts"
Cohesion: 0.06
Nodes (28): countResponse, embeddingResponse, hitsResponse, QdrantIndex, extractFile(), LocalSourceFiles, closeText(), cosine() (+20 more)

### Community 53 - "ref_node_path"
Cohesion: 0.20
Nodes (9): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+1 more)

### Community 55 - "documents.service.ts"
Cohesion: 0.11
Nodes (11): Responsibilities and dependencies, DocumentChanges, CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentsService, DocumentWorkspace, DocumentContextInput (+3 more)

### Community 57 - "exports.controller.ts"
Cohesion: 0.24
Nodes (5): ExportDocument, copySchema, ExportsController, formatSchema, ExportsModule

### Community 58 - "ProviderError"
Cohesion: 0.15
Nodes (12): ProviderError, removeCopiedInstructions(), defaultSampling, ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo (+4 more)

### Community 60 - "sources.service.ts"
Cohesion: 0.17
Nodes (16): extractText(), MAX_TEXT, readEntry(), readZip(), wordText(), run(), MAX_UPLOAD, normalize() (+8 more)

### Community 62 - "Classroom Studio engineering guide"
Cohesion: 0.33
Nodes (6): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "ref_node_crypto"
Cohesion: 0.19
Nodes (11): client, start(), terminalJob(), apiClient(), json(), send(), pdf(), readZip() (+3 more)

### Community 69 - "classrooms-page.ts"
Cohesion: 0.17
Nodes (25): labels, emptyClass, example, Form, RemoteTablePage, SortDirection, TableColumn, TableMenuAction (+17 more)

### Community 71 - "app.ts"
Cohesion: 0.10
Nodes (7): App, initializeLocale(), rememberLocale(), DocumentWorkspace, StudioToaster, @angular/common, @angular/platform-browser

### Community 73 - "src/application-error.ts"
Cohesion: 0.26
Nodes (7): canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, StudioGemini, reviewOutputSchema

### Community 74 - "generation-sources.ts"
Cohesion: 0.29
Nodes (7): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), SourceRequest, RetrievalSource

### Community 76 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 78 - "postgres-classrooms.ts"
Cohesion: 0.21
Nodes (5): PositionedTopic, ClassroomRow, LessonRow, Classroom, LessonInput

### Community 80 - "audit.module.ts"
Cohesion: 0.29
Nodes (3): AuditController, AuditModule, AuditService

### Community 81 - "PostgresDatabase"
Cohesion: 0.12
Nodes (7): logger, migrationDirectory, migrationFiles(), PostgresDatabase, ContextRow, DocumentRow, PostgresSources

### Community 83 - "assessment-validation.ts"
Cohesion: 0.16
Nodes (26): assessmentDraftRequest(), formatPatterns, taskInstruction(), modelAssessmentSchema, afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount() (+18 more)

### Community 86 - "ClassMaterialInput"
Cohesion: 0.22
Nodes (5): ClassLibrary, LibraryClassrooms, PendingFile, ClassLibrary, ClassMaterialInput

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 524 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `src/index.ts`, `classrooms-page.ts`, `app.ts`, `audit-page.ts`, `ui`, `Job`, `Revision`, `assessment-validation.ts`, `Settings`, `documents.service.ts`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `StudioStore` be split into smaller, more focused modules?**
  _Cohesion score 0.11255411255411256 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `classrooms.ts`, `.enqueue`, `SourcesController`, `AuditPage`, `ClassMaterialInput`, `DocumentTypesManager`, `assessment-export.ts`, `exports.controller.ts`, `@nestjs/common`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `classrooms.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09803921568627451 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `@angular/core` to `src/index.ts`, `package.json`, `classrooms-page.ts`, `app.ts`, `audit-page.ts`, `dependencies Configuration`, `hlm.ts`, `ui`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0824524312896406 - nodes in this community are weakly interconnected._