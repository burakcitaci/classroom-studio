# Graph Report - classroom-studio  (2026-12-21)

## Corpus Check
- 196 files · ~107,894 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 9, (none) 6, .example 1)

## Summary
- 1871 nodes · 4847 edges · 86 communities (63 shown, 23 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 316 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `443e0309`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StudioStore
- assessment-validation.ts
- Settings
- documents.service.ts
- package.json
- DataTable
- Documented Teacher Workflow
- studio-telemetry.ts
- assessment-editor.ts
- StudioController
- dependencies Configuration
- hlm.ts
- ui
- retrieval.ts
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
- audit-page.ts
- zod
- scripts Configuration
- compiler Options
- ollama-generator.ts
- Notifications
- sources.module.ts
- app.module.ts
- AssessmentEditor
- .enqueue
- ollama-adapters.test.mjs
- SourcesController
- AuditPage
- PostgresClassrooms
- Settings
- AuditPage
- DocumentsPage
- http/application-error.ts
- SourcesService
- WorkspaceStore
- classrooms-page.ts
- Classroom Studio engineering guide
- qdrant-index.ts
- ClassMaterialInput
- studio-backup.mjs
- classrooms.ts
- .run
- ref_node_path
- CreateDocument
- DocumentContextInput
- ClassroomsPage
- postgres-database.ts
- ProviderError
- SimplerWording
- sources.service.ts
- ClassLibraryPanel
- check
- src/index.ts
- workspace-store.ts
- .prettierrc.json
- api/src/main.ts
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- ref_node_crypto
- document-types-manager.ts
- ClassroomRepository
- document-workspace.ts
- GenerationWorker
- generation.service.ts
- locale.ts
- smoke-ollama.mjs
- gemini-client.ts
- postgres-classrooms.ts
- GenerationAudit
- StudioTelemetry
- PostgresDatabase
- assessment-validation.ts
- ClassroomInput
- engines

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 109 edges
2. `ApplicationError` - 59 edges
3. `Job` - 43 edges
4. `check()` - 39 edges
5. `@angular/core` - 39 edges
6. `ui()` - 38 edges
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
- `Responsibilities and dependencies` --references--> `DocumentChanges`  [INFERRED]
  AGENTS.md → apps/api/src/documents/document-changes.ts

## Import Cycles
- None detected.

## Communities (86 total, 23 thin omitted)

### Community 0 - "StudioStore"
Cohesion: 0.13
Nodes (13): migrationFiles(), Chunk, StudioStore, 0. Establish the baseline, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters (+5 more)

### Community 1 - "assessment-validation.ts"
Cohesion: 0.28
Nodes (13): assessmentDraftRequest(), formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount(), abiturTaskSlots() (+5 more)

### Community 2 - "Settings"
Cohesion: 0.12
Nodes (5): PostgresDocuments, decode(), now(), VersionHistory, Revision

### Community 3 - "documents.service.ts"
Cohesion: 0.12
Nodes (15): ContextRow, contextView(), DocumentRow, RevisionRow, briefSchema, kinds, topicTextLimit, ClassroomDetail (+7 more)

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (45): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, eslint@10.14.0, nx@24.0.5 (+37 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "studio-telemetry.ts"
Cohesion: 0.13
Nodes (16): generationObserver, generationTracer, logger, createLogger(), severity, requestLogger, requestTracer, sdkLogger (+8 more)

### Community 8 - "assessment-editor.ts"
Cohesion: 0.27
Nodes (10): Section, GenerationControls, HlmCard, HlmCheckbox, HlmField, HlmInput, HlmNativeSelect, HlmRadio (+2 more)

### Community 9 - "StudioController"
Cohesion: 0.14
Nodes (3): StudioController, StudioModels, 5. Finish composition and enforce dependencies

### Community 10 - "dependencies Configuration"
Cohesion: 0.06
Nodes (34): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+26 more)

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "ui"
Cohesion: 0.16
Nodes (10): labels, ui(), ClassDocuments, compare(), fields, locate(), Located, orderAmongShared() (+2 more)

### Community 13 - "retrieval.ts"
Cohesion: 0.19
Nodes (14): closeText(), cosine(), DemoIndex, formatId(), isReferenceBoilerplate(), isTaskOnlyPassage(), keywordRank(), RetrievalSource (+6 more)

### Community 14 - "Job"
Cohesion: 0.12
Nodes (4): GenerationJobs, GenerationSourceReader, JobRow, Job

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
Nodes (10): DocumentTypeRepository, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view(), DocumentTypesManager, DocumentTypesStore (+2 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.12
Nodes (14): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), rule (+6 more)

### Community 25 - "audit-page.ts"
Cohesion: 0.22
Nodes (12): interfaceLocale, evidenceFor(), emptyPage, formatTimestamp(), HlmBadge, Icon, designCopy, EmptyState (+4 more)

### Community 26 - "zod"
Cohesion: 0.10
Nodes (14): DocumentTypesController, updateSchema, DocumentTypesService, ExportDocument, copySchema, ExportsController, formatSchema, enqueueSchema (+6 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "ollama-generator.ts"
Cohesion: 0.10
Nodes (26): assessmentDraftInstructions, assessmentRevisionInstructions, ModelAssessment, modelAssessmentSchema, ModelQuestion, DemoGenerator, ecosystem, localization (+18 more)

### Community 31 - "sources.module.ts"
Cohesion: 0.19
Nodes (9): Responsibilities and dependencies, ClassLibrary, ClassLibraryController, uploadSchema, SourceProcessor, SourceWorker, noteSchema, SourcesModule (+1 more)

### Community 32 - "app.module.ts"
Cohesion: 0.14
Nodes (14): ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule, GenerationModule, PersistenceModule (+6 more)

### Community 34 - ".enqueue"
Cohesion: 0.14
Nodes (3): GenerationController, GenerationRequests, CloudReview

### Community 37 - "AuditPage"
Cohesion: 0.11
Nodes (14): AuditController, AuditModule, AuditRecords, AuditService, AuditTotals, orderBy, PostgresAuditRecords, AuditPage (+6 more)

### Community 38 - "PostgresClassrooms"
Cohesion: 0.12
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 39 - "Settings"
Cohesion: 0.12
Nodes (11): ExportData, GenerationInput, GenerationJob, JobClaim, jobFromRow(), PostgresGenerationJobs, encode(), Side (+3 more)

### Community 40 - "AuditPage"
Cohesion: 0.15
Nodes (3): AuditRow, AuditPage, AuditRecord

### Community 43 - "http/application-error.ts"
Cohesion: 0.29
Nodes (3): ApplicationErrorFilter, statusByKind, @nestjs/core

### Community 45 - "WorkspaceStore"
Cohesion: 0.05
Nodes (10): SourceRow, WorkspaceAutosave, WorkspaceStore, Tab, ClassDocumentSelection, isActive(), JobSummary, summarizeJob() (+2 more)

### Community 46 - "classrooms-page.ts"
Cohesion: 0.16
Nodes (7): ClassroomsApi, emptyClass, example, Form, Classroom, ClassroomSummary, Lesson

### Community 47 - "Classroom Studio engineering guide"
Cohesion: 0.14
Nodes (12): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+4 more)

### Community 48 - "qdrant-index.ts"
Cohesion: 0.23
Nodes (6): countResponse, embeddingResponse, hitsResponse, QdrantIndex, Hit, Passage

### Community 49 - "ClassMaterialInput"
Cohesion: 0.12
Nodes (4): LibraryClassrooms, Upload, PendingFile, ClassMaterialInput

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 51 - "classrooms.ts"
Cohesion: 0.05
Nodes (25): classChanges, ClassChat, demoChanges(), missingFields(), archiveSchema, extractFile(), LocalSourceFiles, ExtractedText (+17 more)

### Community 53 - "ref_node_path"
Cohesion: 0.20
Nodes (9): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+1 more)

### Community 55 - "DocumentContextInput"
Cohesion: 0.11
Nodes (11): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentsService, DocumentWorkspace, ClassLibrary, DocumentContextInput, DocumentActivity (+3 more)

### Community 57 - "postgres-database.ts"
Cohesion: 0.33
Nodes (4): logger, migrationDirectory, pg@^8.23.1, pg

### Community 58 - "ProviderError"
Cohesion: 0.16
Nodes (11): ProviderError, defaultSampling, ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo, OllamaClient (+3 more)

### Community 60 - "sources.service.ts"
Cohesion: 0.26
Nodes (11): extractText(), MAX_TEXT, readEntry(), readZip(), wordText(), run(), MAX_UPLOAD, normalize() (+3 more)

### Community 61 - "ClassLibraryPanel"
Cohesion: 0.18
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 62 - "check"
Cohesion: 0.13
Nodes (3): ClassroomsController, DocumentsController, check()

### Community 63 - "src/index.ts"
Cohesion: 0.10
Nodes (24): ApplicationError, commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema (+16 more)

### Community 64 - "workspace-store.ts"
Cohesion: 0.12
Nodes (9): ApiError, RequestOptions, StudioApi, AssessmentBrief, AuditApi, Copy, ReviewMode, RagMode (+1 more)

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - "api/src/main.ts"
Cohesion: 0.19
Nodes (10): AppModule, localOnly(), bootstrap(), logger, logger, watchParentProcess(), express@^5.1.0, reflect-metadata@0.2.2 (+2 more)

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "ref_node_crypto"
Cohesion: 0.16
Nodes (12): client, start(), terminalJob(), apiClient(), json(), send(), pdf(), readZip() (+4 more)

### Community 69 - "document-types-manager.ts"
Cohesion: 0.18
Nodes (12): workspaceTabs, RemoteTablePage, SortDirection, TableColumn, TableMenuAction, TablePageRequest, TableRecord, TableSort (+4 more)

### Community 71 - "document-workspace.ts"
Cohesion: 0.18
Nodes (6): DocumentWorkspace, HlmButton, HlmSheet, TeacherDialog, StudioToaster, @spartan-ng/brain

### Community 73 - "GenerationWorker"
Cohesion: 0.16
Nodes (5): GenerationService, GenerationWorker, BackgroundQueue, logger, retryDelays

### Community 74 - "generation.service.ts"
Cohesion: 0.17
Nodes (12): factPassages(), isExamReference(), PROMPT_VERSION, addUsage(), DraftReview, reviewDraft(), reviewPass(), ReviewResponse (+4 more)

### Community 75 - "locale.ts"
Cohesion: 0.14
Nodes (6): App, initializeLocale(), rememberLocale(), requested, @angular/common, @angular/platform-browser

### Community 76 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 77 - "gemini-client.ts"
Cohesion: 0.28
Nodes (6): canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, reviewOutputSchema

### Community 78 - "postgres-classrooms.ts"
Cohesion: 0.32
Nodes (3): ClassroomRow, LessonRow, LessonInput

### Community 83 - "assessment-validation.ts"
Cohesion: 0.26
Nodes (15): copiesTeacherGuidance(), draftIssue(), InvalidAssessmentError, removeCopiedInstructions(), subjectGroup(), subjectLabels, validateAssessment(), comparable() (+7 more)

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 522 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `workspace-store.ts`, `assessment-validation.ts`, `Settings`, `document-types-manager.ts`, `document-workspace.ts`, `assessment-editor.ts`, `Settings`, `ui`, `classrooms-page.ts`, `Job`, `DocumentContextInput`, `audit-page.ts`, `sources.module.ts`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `StudioStore` be split into smaller, more focused modules?**
  _Cohesion score 0.12631578947368421 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `.enqueue`, `SourcesController`, `AuditPage`, `StudioController`, `ClassMaterialInput`, `classrooms.ts`, `DocumentTypesManager`, `assessment-export.ts`, `zod`, `sources.module.ts`, `src/index.ts`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `Settings` be split into smaller, more focused modules?**
  _Cohesion score 0.12169312169312169 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `workspace-store.ts` to `package.json`, `document-types-manager.ts`, `document-workspace.ts`, `assessment-editor.ts`, `dependencies Configuration`, `hlm.ts`, `ui`, `locale.ts`, `classrooms-page.ts`, `audit-page.ts`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `documents.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12 - nodes in this community are weakly interconnected._