# Graph Report - classroom-studio  (2026-12-21)

## Corpus Check
- 197 files · ~109,127 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 9, (none) 6, .example 1)

## Summary
- 1884 nodes · 4895 edges · 93 communities (62 shown, 31 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 316 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `acebe6c6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StudioStore
- classrooms.ts
- PostgresDocuments
- src/index.ts
- package.json
- DataTable
- Documented Teacher Workflow
- api/src/main.ts
- assessment-editor.ts
- StudioController
- dependencies Configuration
- hlm.ts
- ui
- Job
- compiler Options
- verify Configuration
- DocumentFiling
- web/tsconfig.json Configuration
- nx.json Configuration
- @playwright/test
- DocumentTypesManager
- postgres-documents.ts
- postgres
- assessment-export.ts
- Source
- @nestjs/common
- scripts Configuration
- compiler Options
- ollama-generator.ts
- clsx
- .open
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
- source-storage.ts
- .run
- ref_node_path
- CreateDocument
- DocumentContextInput
- ClassroomsPage
- qdrant-index.ts
- ProviderError
- SimplerWording
- sources.service.ts
- ClassLibraryPanel
- check
- documents.controller.ts
- document-types-manager.ts
- .prettierrc.json
- WorkspaceAutosave
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- ref_node_crypto
- classrooms-page.ts
- ClassroomRepository
- ui
- ProviderError
- retrieval.ts
- App
- smoke-ollama.mjs
- local-source-files.ts
- postgres-classrooms.ts
- GenerationAudit
- audit.module.ts
- PostgresDatabase
- SourceMaterials
- assessment-validation.ts
- package.json
- ClassMaterialInput
- sources.service.ts
- ClassroomInput
- VectorIndex
- postgres-sources.ts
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
9. `Assessment` - 31 edges
10. `PostgresDocuments` - 30 edges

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

## Communities (93 total, 31 thin omitted)

### Community 0 - "StudioStore"
Cohesion: 0.11
Nodes (12): JobRow, migrationFiles(), StudioStore, 0. Establish the baseline, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters (+4 more)

### Community 1 - "classrooms.ts"
Cohesion: 0.18
Nodes (11): classChanges, ClassChat, demoChanges(), missingFields(), archiveSchema, ClassChatRequest, classChatSchema, classMaterialSchema (+3 more)

### Community 2 - "PostgresDocuments"
Cohesion: 0.21
Nodes (3): contextView(), PostgresDocuments, decode()

### Community 3 - "src/index.ts"
Cohesion: 0.09
Nodes (23): AssessmentBrief, Section, evidenceFor(), Copy, ReviewMode, briefSchema, DocumentContext, evidenceSchema (+15 more)

### Community 4 - "package.json"
Cohesion: 0.07
Nodes (29): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, eslint@10.14.0, @nx/angular@24.0.5 (+21 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "api/src/main.ts"
Cohesion: 0.08
Nodes (22): AppModule, generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger, logger (+14 more)

### Community 8 - "assessment-editor.ts"
Cohesion: 0.29
Nodes (10): labels, ui(), GenerationControls, HlmCheckbox, HlmField, HlmInput, HlmNativeSelect, HlmRadio (+2 more)

### Community 9 - "StudioController"
Cohesion: 0.13
Nodes (4): StudioController, StudioGemini, StudioModels, 5. Finish composition and enforce dependencies

### Community 10 - "dependencies Configuration"
Cohesion: 0.06
Nodes (31): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+23 more)

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "ui"
Cohesion: 0.23
Nodes (6): compare(), fields, locate(), Located, orderAmongShared(), VersionComparison

### Community 14 - "Job"
Cohesion: 0.11
Nodes (14): GenerationJob, GenerationJobs, JobClaim, addUsage(), DraftReview, reviewDraft(), reviewPass(), ReviewResponse (+6 more)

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
Nodes (15): DocumentTypesController, DocumentTypeRepository, DocumentTypesService, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view() (+7 more)

### Community 22 - "postgres-documents.ts"
Cohesion: 0.15
Nodes (10): ExportData, GenerationInput, ContextRow, DocumentRow, encode(), now(), Side, Assessment (+2 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.09
Nodes (17): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), rule (+9 more)

### Community 25 - "Source"
Cohesion: 0.16
Nodes (3): Source, SourceRole, SourceStatus

### Community 26 - "@nestjs/common"
Cohesion: 0.16
Nodes (12): updateSchema, enqueueSchema, editSchema, uploadSchema, noteSchema, geminiSetup, sampleSchema, documentTypeInputSchema (+4 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "ollama-generator.ts"
Cohesion: 0.11
Nodes (24): assessmentDraftInstructions, assessmentRevisionInstructions, ModelAssessment, ModelQuestion, DemoGenerator, ecosystem, localization, pastExamFactInstructions (+16 more)

### Community 32 - "app.module.ts"
Cohesion: 0.14
Nodes (14): ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule, GenerationModule, PersistenceModule (+6 more)

### Community 37 - "AuditPage"
Cohesion: 0.06
Nodes (16): AuditRecords, AuditRow, AuditTotals, orderBy, PostgresAuditRecords, AuditApi, AuditDetailSheet, AuditPage (+8 more)

### Community 38 - "PostgresClassrooms"
Cohesion: 0.13
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 40 - "audit-page.ts"
Cohesion: 0.18
Nodes (16): initializeLocale(), interfaceLocale, requested, emptyPage, formatTimestamp(), HlmBadge, HlmCard, designCopy (+8 more)

### Community 42 - "GenerationWorker"
Cohesion: 0.17
Nodes (4): GenerationWorker, BackgroundQueue, logger, retryDelays

### Community 47 - "Classroom Studio engineering guide"
Cohesion: 0.14
Nodes (12): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+4 more)

### Community 48 - "Revision"
Cohesion: 0.20
Nodes (3): RevisionRow, VersionHistory, Revision

### Community 49 - "ClassMaterialInput"
Cohesion: 0.11
Nodes (5): ClassLibrary, ClassLibraryController, LibraryClassrooms, SourceWorker, ClassLibrary

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 51 - "source-storage.ts"
Cohesion: 0.17
Nodes (7): ExtractedText, PendingSource, SourceProcessingStorage, SourceToCopy, SourceTransactions, LibraryMaterial, ClassMaterial

### Community 53 - "ref_node_path"
Cohesion: 0.20
Nodes (9): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+1 more)

### Community 55 - "DocumentContextInput"
Cohesion: 0.05
Nodes (16): Responsibilities and dependencies, DocumentChanges, DocumentChangeStore, DocumentsController, CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentsService (+8 more)

### Community 56 - "ClassroomsPage"
Cohesion: 0.07
Nodes (3): ClassroomsPage, DocumentsPage, DocumentSummary

### Community 57 - "qdrant-index.ts"
Cohesion: 0.23
Nodes (6): countResponse, embeddingResponse, hitsResponse, QdrantIndex, Hit, Passage

### Community 58 - "ProviderError"
Cohesion: 0.16
Nodes (10): defaultSampling, generationParameters(), ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo, OllamaClient (+2 more)

### Community 60 - "sources.service.ts"
Cohesion: 0.18
Nodes (12): extractText(), MAX_TEXT, readEntry(), readZip(), wordText(), run(), pdf-parse@2.4.5, saxes@6.0.0 (+4 more)

### Community 63 - "documents.controller.ts"
Cohesion: 0.15
Nodes (12): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, searchSchema (+4 more)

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
Cohesion: 0.10
Nodes (21): ApiError, RequestOptions, StudioApi, ClassDocuments, emptyClass, example, Form, RemoteTablePage (+13 more)

### Community 70 - "ClassroomRepository"
Cohesion: 0.15
Nodes (3): ApplicationError, ClassroomRepository, ClassroomsService

### Community 71 - "ui"
Cohesion: 0.15
Nodes (9): DocumentWorkspace, workspaceTabs, HlmButton, HlmSheet, Icon, icons, TeacherDialog, StudioToaster (+1 more)

### Community 73 - "ProviderError"
Cohesion: 0.15
Nodes (12): ProviderError, PROMPT_VERSION, GenerationRequests, CloudReview, canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini() (+4 more)

### Community 74 - "retrieval.ts"
Cohesion: 0.15
Nodes (18): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), SourceRequest, closeText(), cosine() (+10 more)

### Community 76 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 77 - "local-source-files.ts"
Cohesion: 0.18
Nodes (3): extractFile(), LocalSourceFiles, SourceFiles

### Community 78 - "postgres-classrooms.ts"
Cohesion: 0.17
Nodes (7): PositionedTopic, ClassroomRow, LessonRow, Classroom, ClassTopic, LessonInput, documentKind()

### Community 80 - "audit.module.ts"
Cohesion: 0.31
Nodes (3): AuditController, AuditModule, AuditService

### Community 83 - "assessment-validation.ts"
Cohesion: 0.15
Nodes (28): assessmentDraftRequest(), formatPatterns, taskInstruction(), modelAssessmentSchema, afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount() (+20 more)

### Community 85 - "package.json"
Cohesion: 0.10
Nodes (19): @opentelemetry/api-logs@0.222.0, tw-animate-css@1.4.0, nx@24.0.5, tailwindcss@4.3.5, @tailwindcss/postcss@4.3.5, @types/pg@^8.23.1, engines, node (+11 more)

### Community 86 - "ClassMaterialInput"
Cohesion: 0.24
Nodes (3): Upload, PendingFile, ClassMaterialInput

### Community 88 - "sources.service.ts"
Cohesion: 0.52
Nodes (5): MAX_UPLOAD, normalize(), splitText(), extensions, sourceLimit

### Community 90 - "VectorIndex"
Cohesion: 0.33
Nodes (3): DemoIndex, VectorIndex, SourceProcessor

### Community 91 - "postgres-sources.ts"
Cohesion: 0.67
Nodes (3): Chunk, SourceRow, Review findings

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 523 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `WorkspaceAutosave`, `src/index.ts`, `classrooms-page.ts`, `ui`, `assessment-editor.ts`, `audit-page.ts`, `ProviderError`, `.publish`, `Job`, `Revision`, `.flush`, `DocumentContextInput`, `postgres-documents.ts`, `Source`, `.open`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `StudioStore` be split into smaller, more focused modules?**
  _Cohesion score 0.11428571428571428 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `classrooms.ts`, `.enqueue`, `SourcesController`, `AuditPage`, `StudioController`, `audit.module.ts`, `ClassMaterialInput`, `DocumentTypesManager`, `DocumentContextInput`, `assessment-export.ts`, `@nestjs/common`, `documents.controller.ts`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `src/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0873440285204991 - nodes in this community are weakly interconnected._
- **Why does `Responsibilities and dependencies` connect `DocumentContextInput` to `StudioStore`, `PostgresDocuments`, `WorkspaceAutosave`, `PostgresGenerationJobs`, `ProviderError`, `GenerationWorker`, `local-source-files.ts`, `Job`, `Classroom Studio engineering guide`, `WorkspaceStore`, `PostgresDatabase`, `ClassMaterialInput`, `VectorIndex`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._