# Graph Report - classroom-studio  (2026-12-22)

## Corpus Check
- 197 files · ~111,157 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 9, (none) 6, .example 1)

## Summary
- 1897 nodes · 4924 edges · 85 communities (52 shown, 33 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 314 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `674ec240`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StudioStore
- classrooms.ts
- DocumentPage
- check
- package.json
- DataTable
- Documented Teacher Workflow
- api/src/main.ts
- source-storage.ts
- DocumentsController
- dependencies Configuration
- hlm.ts
- StudioController
- ApplicationError
- Job
- compiler Options
- verify Configuration
- DocumentFiling
- web/tsconfig.json Configuration
- nx.json Configuration
- @playwright/test
- DocumentTypesManager
- PostgresDocuments
- postgres
- assessment-export.ts
- configured-gemini.ts
- @nestjs/common
- scripts Configuration
- compiler Options
- ollama-generator.ts
- DocumentsPage
- ClassMaterialInput
- app.module.ts
- AssessmentEditor
- .enqueue
- ollama-adapters.test.mjs
- SourcesController
- AuditPage
- PostgresClassrooms
- workspace-store.ts
- sources.service.ts
- GenerationWorker
- Execution sequence
- SourcesService
- WorkspaceStore
- ClassroomsApi
- Classroom Studio engineering guide
- Review findings
- studio-backup.mjs
- retrieval.ts
- .run
- ref_node_path
- CreateDocument
- documents.service.ts
- ClassroomsPage
- Source
- ProviderError
- SimplerWording
- sources.service.ts
- ClassLibraryPanel
- Revision
- AuditRecord
- StudioModels
- .prettierrc.json
- postgres-audit-records.ts
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- ref_node_crypto
- ReadinessIssue
- ClassroomRepository
- .change
- generation-requests.ts
- WorkspaceAutosave
- smoke-ollama.mjs
- .open
- GenerationAudit
- audit.module.ts
- PostgresDatabase
- assessment-validation.ts
- AssessmentBrief
- audit.ts
- ClassroomInput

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
- `Responsibilities and dependencies` --references--> `DocumentChanges`  [INFERRED]
  AGENTS.md → apps/api/src/documents/document-changes.ts

## Import Cycles
- None detected.

## Communities (85 total, 33 thin omitted)

### Community 1 - "classrooms.ts"
Cohesion: 0.18
Nodes (13): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+5 more)

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (46): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, eslint@10.14.0, nx@24.0.5 (+38 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "api/src/main.ts"
Cohesion: 0.09
Nodes (19): AppModule, generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger, logger (+11 more)

### Community 8 - "source-storage.ts"
Cohesion: 0.07
Nodes (11): extractFile(), LocalSourceFiles, SourceProcessor, ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage, SourceTransactions (+3 more)

### Community 10 - "dependencies Configuration"
Cohesion: 0.05
Nodes (39): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+31 more)

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 13 - "ApplicationError"
Cohesion: 0.14
Nodes (6): ApplicationError, DocumentChanges, DocumentChangeStore, ApplicationErrorFilter, statusByKind, selectSources()

### Community 14 - "Job"
Cohesion: 0.08
Nodes (15): simplifyWording(), GenerationInput, GenerationJob, GenerationJobs, JobClaim, addUsage(), reviewDraft(), briefLimits() (+7 more)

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

### Community 20 - "@playwright/test"
Cohesion: 0.13
Nodes (3): @playwright/test@1.65.0, @playwright/test, ensureDocumentTypes()

### Community 21 - "DocumentTypesManager"
Cohesion: 0.06
Nodes (12): DocumentTypesController, DocumentTypesModule, DocumentTypeRepository, DocumentTypesService, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row (+4 more)

### Community 22 - "PostgresDocuments"
Cohesion: 0.15
Nodes (11): ContextRow, contextView(), DocumentRow, PostgresDocuments, RevisionRow, decode(), encode(), now() (+3 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.09
Nodes (19): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), rule (+11 more)

### Community 25 - "configured-gemini.ts"
Cohesion: 0.18
Nodes (9): CloudReview, ConfiguredGemini, canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, StudioGemini (+1 more)

### Community 26 - "@nestjs/common"
Cohesion: 0.06
Nodes (38): updateSchema, commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema (+30 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "ollama-generator.ts"
Cohesion: 0.11
Nodes (26): assessmentDraftInstructions, assessmentRevisionInstructions, ModelAssessment, modelAssessmentSchema, ModelQuestion, DemoGenerator, ecosystem, localization (+18 more)

### Community 31 - "ClassMaterialInput"
Cohesion: 0.29
Nodes (6): ClassLibrary, LibraryClassrooms, Upload, PendingFile, ClassLibrary, ClassMaterialInput

### Community 32 - "app.module.ts"
Cohesion: 0.18
Nodes (12): ClassroomsModule, StudioConfigModule, StudioConfig, DocumentsModule, ExportsModule, GenerationModule, PersistenceModule, GENERATOR (+4 more)

### Community 38 - "PostgresClassrooms"
Cohesion: 0.17
Nodes (5): ClassroomRow, classroomView(), LessonRow, lessonView(), PostgresClassrooms

### Community 39 - "workspace-store.ts"
Cohesion: 0.05
Nodes (74): App, initializeLocale(), interfaceLocale, rememberLocale(), requested, labels, ui(), Notifications (+66 more)

### Community 40 - "sources.service.ts"
Cohesion: 0.29
Nodes (7): uploadSchema, MAX_UPLOAD, noteSchema, extensions, classMaterialSchema, sourceLimit, @nestjs/platform-express

### Community 42 - "GenerationWorker"
Cohesion: 0.13
Nodes (5): GenerationWorker, BackgroundQueue, logger, retryDelays, SourceWorker

### Community 43 - "Execution sequence"
Cohesion: 0.18
Nodes (9): 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters, Backend Clean Architecture execution plan, Baseline observed during the review, Execution sequence, Target dependencies (+1 more)

### Community 44 - "SourcesService"
Cohesion: 0.11
Nodes (4): SourceCommandStorage, normalize(), splitText(), SourcesService

### Community 45 - "WorkspaceStore"
Cohesion: 0.08
Nodes (3): WorkspaceStore, isActive(), JobSummary

### Community 47 - "Classroom Studio engineering guide"
Cohesion: 0.14
Nodes (12): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+4 more)

### Community 49 - "Review findings"
Cohesion: 0.16
Nodes (3): Chunk, ClassLibraryController, Review findings

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 51 - "retrieval.ts"
Cohesion: 0.13
Nodes (20): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), SourceRequest, closeText(), cosine() (+12 more)

### Community 53 - "ref_node_path"
Cohesion: 0.20
Nodes (9): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+1 more)

### Community 55 - "documents.service.ts"
Cohesion: 0.10
Nodes (13): Responsibilities and dependencies, CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentsService, DocumentWorkspace, ClassDocumentSelection, DocumentContextInput (+5 more)

### Community 57 - "Source"
Cohesion: 0.22
Nodes (7): logger, migrationDirectory, migrationFiles(), SourceRow, SourceToCopy, 0. Establish the baseline, Source

### Community 58 - "ProviderError"
Cohesion: 0.10
Nodes (18): ProviderError, defaultSampling, ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo, OllamaClient (+10 more)

### Community 60 - "sources.service.ts"
Cohesion: 0.18
Nodes (12): extractText(), MAX_TEXT, readEntry(), readZip(), wordText(), run(), pdf-parse@2.4.5, saxes@6.0.0 (+4 more)

### Community 61 - "ClassLibraryPanel"
Cohesion: 0.18
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - "postgres-audit-records.ts"
Cohesion: 0.23
Nodes (8): AuditRecords, AuditResult, AuditRow, orderBy, PostgresAuditRecords, AuditApi, AuditPage, AuditSearch

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "ref_node_crypto"
Cohesion: 0.19
Nodes (11): client, start(), terminalJob(), apiClient(), json(), send(), pdf(), readZip() (+3 more)

### Community 70 - "ClassroomRepository"
Cohesion: 0.12
Nodes (3): ClassroomRepository, ClassroomsService, LessonInput

### Community 74 - "generation-requests.ts"
Cohesion: 0.43
Nodes (3): generationParameters(), PROMPT_VERSION, GenerationRequests

### Community 76 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 80 - "audit.module.ts"
Cohesion: 0.19
Nodes (4): AuditController, AuditModule, AuditService, auditSearchSchema

### Community 83 - "assessment-validation.ts"
Cohesion: 0.15
Nodes (28): assessmentDraftRequest(), formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount(), abiturTaskSlots() (+20 more)

### Community 86 - "audit.ts"
Cohesion: 0.40
Nodes (4): AuditReviewPass, auditSorts, AuditStage, auditStages

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 527 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **33 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `workspace-store.ts`, `.change`, `WorkspaceAutosave`, `.open`, `.canLeavePlan`, `Job`, `.publish`, `assessment-validation.ts`, `PostgresDocuments`, `documents.service.ts`, `Source`, `ollama-generator.ts`, `Revision`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05851063829787234 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `classrooms.ts`, `.enqueue`, `SourcesController`, `sources.service.ts`, `DocumentsController`, `StudioController`, `audit.module.ts`, `Review findings`, `DocumentTypesManager`, `assessment-export.ts`, `@nestjs/common`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `Documented Teacher Workflow` be split into smaller, more focused modules?**
  _Cohesion score 0.09247311827956989 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `workspace-store.ts` to `dependencies Configuration`, `hlm.ts`, `package.json`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `api/src/main.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0946969696969697 - nodes in this community are weakly interconnected._