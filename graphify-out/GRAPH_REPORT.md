# Graph Report - classroom-studio  (2026-12-17)

## Corpus Check
- 184 files · ~98,589 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 9, (none) 6, .example 1)

## Summary
- 1766 nodes · 4511 edges · 82 communities (59 shown, 23 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 300 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5f3c6098`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StudioStore
- assessment-validation.ts
- postgres-documents.ts
- .flush
- package.json
- DataTable
- Documented Teacher Workflow
- api/src/main.ts
- assessment-editor.ts
- check
- dependencies Configuration
- hlm.ts
- ui
- retrieval.ts
- ollama-generator.ts
- compiler Options
- verify Configuration
- DocumentFiling
- web/tsconfig.json Configuration
- nx.json Configuration
- @playwright/test
- postgres-document-types.ts
- src/index.ts
- postgres
- assessment-export.ts
- app.ts
- classrooms.ts
- scripts Configuration
- compiler Options
- ollama-generator.ts
- workspace-store.ts
- classrooms.ts
- app.module.ts
- AssessmentEditor
- generation-requests.ts
- ollama-adapters.test.mjs
- ClassLibraryPanel
- Notifications
- DocumentsPage
- Job
- data-table.ts
- background-queues.test.mjs
- Settings
- exports.controller.ts
- SourcesService
- WorkspaceStore
- document-types.module.ts
- Classroom Studio engineering guide
- PostgresGenerationJobs
- Source
- studio-backup.mjs
- classrooms.ts
- .run
- ref_node_path
- CreateDocument
- ApplicationError
- ClassroomsPage
- postgres-database.ts
- QdrantIndex
- .create
- sources.service.ts
- ClassroomRepository
- engines
- postgres-documents.ts
- DocumentTypesManager
- .prettierrc.json
- studio-telemetry.ts
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- smoke-ollama.mjs
- .open
- DocumentWorkspace
- PostgresClassrooms
- classrooms-page.ts
- .publish
- AssessmentBrief
- WorkspaceAutosave
- PostgresDatabase
- assessment-validation.ts
- postgres-sources.ts
- GenerationAudit
- StudioTelemetry

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 105 edges
2. `ApplicationError` - 54 edges
3. `Job` - 37 edges
4. `@angular/core` - 36 edges
5. `check()` - 35 edges
6. `Settings` - 35 edges
7. `ui()` - 34 edges
8. `StudioStore` - 31 edges
9. `PostgresDocuments` - 28 edges
10. `PostgresSourceStorage` - 28 edges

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

## Communities (82 total, 23 thin omitted)

### Community 1 - "assessment-validation.ts"
Cohesion: 0.30
Nodes (12): assessmentDraftRequest(), formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount(), abiturTaskSlots() (+4 more)

### Community 2 - "postgres-documents.ts"
Cohesion: 0.14
Nodes (4): contextView(), PostgresDocuments, decode(), now()

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (45): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, eslint@10.14.0, nx@24.0.5 (+37 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "api/src/main.ts"
Cohesion: 0.16
Nodes (12): AppModule, localOnly(), bootstrap(), logger, logger, watchParentProcess(), express@^5.1.0, @nestjs/core@12.4.2 (+4 more)

### Community 8 - "assessment-editor.ts"
Cohesion: 0.28
Nodes (12): Section, evidenceFor(), HlmBadge, HlmCard, HlmCheckbox, HlmField, HlmInput, HlmNativeSelect (+4 more)

### Community 9 - "check"
Cohesion: 0.06
Nodes (6): ClassroomsController, DocumentTypesController, DocumentsController, check(), StudioController, 5. Finish composition and enforce dependencies

### Community 10 - "dependencies Configuration"
Cohesion: 0.07
Nodes (29): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+21 more)

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "ui"
Cohesion: 0.13
Nodes (11): App, rememberLocale(), labels, ui(), compare(), fields, locate(), Located (+3 more)

### Community 13 - "retrieval.ts"
Cohesion: 0.13
Nodes (20): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), SourceRequest, closeText(), cosine() (+12 more)

### Community 14 - "ollama-generator.ts"
Cohesion: 0.18
Nodes (9): assessmentDraftInstructions, assessmentRevisionInstructions, removeCopiedInstructions(), pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), FactPassage, OllamaClient (+1 more)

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
Nodes (5): @playwright/test, pdf(), readZip(), word(), ensureDocumentTypes()

### Community 21 - "postgres-document-types.ts"
Cohesion: 0.17
Nodes (7): DocumentTypeRepository, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view(), DocumentTypeInput

### Community 22 - "src/index.ts"
Cohesion: 0.10
Nodes (26): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, searchSchema (+18 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.12
Nodes (13): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), rule (+5 more)

### Community 25 - "app.ts"
Cohesion: 0.15
Nodes (12): GenerationControls, workspaceTabs, TableMenuAction, HlmButton, HlmSheet, Icon, IconName, icons (+4 more)

### Community 26 - "classrooms.ts"
Cohesion: 0.15
Nodes (17): enqueueSchema, editSchema, uploadSchema, MAX_UPLOAD, normalize(), splitText(), SourceWorker, noteSchema (+9 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "ollama-generator.ts"
Cohesion: 0.14
Nodes (21): ModelAssessment, modelAssessmentSchema, ModelQuestion, InvalidAssessmentError, subjectLabels, validateAssessment(), DemoGenerator, ecosystem (+13 more)

### Community 30 - "workspace-store.ts"
Cohesion: 0.13
Nodes (9): ApiError, RequestOptions, StudioApi, ClassroomsApi, Copy, ReviewMode, ClassroomSummary, Lesson (+1 more)

### Community 31 - "classrooms.ts"
Cohesion: 0.23
Nodes (9): archiveSchema, classMaterialSchema, classroomSchema, classTopicSchema, documentContextInputSchema, lessonSchema, roles, SourceRole (+1 more)

### Community 32 - "app.module.ts"
Cohesion: 0.09
Nodes (19): StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule, GenerationModule, CloudReview, ConfiguredGemini (+11 more)

### Community 33 - "AssessmentEditor"
Cohesion: 0.09
Nodes (3): AssessmentEditor, Question, ReadinessIssue

### Community 34 - "generation-requests.ts"
Cohesion: 0.10
Nodes (3): GenerationController, GenerationWorker, BackgroundQueue

### Community 39 - "Job"
Cohesion: 0.12
Nodes (4): GenerationJobs, briefLimits(), GenerationObserver, GenerationService

### Community 40 - "data-table.ts"
Cohesion: 0.15
Nodes (13): initializeLocale(), interfaceLocale, requested, RemoteTablePage, SortDirection, TablePageRequest, TableRecord, TableSort (+5 more)

### Community 42 - "Settings"
Cohesion: 0.26
Nodes (6): GenerationInput, GenerationJob, JobRow, encode(), Generation, Job

### Community 43 - "exports.controller.ts"
Cohesion: 0.31
Nodes (4): ExportDocument, copySchema, ExportsController, formatSchema

### Community 44 - "SourcesService"
Cohesion: 0.05
Nodes (7): LibraryClassrooms, SourceCommandStorage, Upload, SourcesController, SourcesService, PendingFile, ClassMaterialInput

### Community 45 - "WorkspaceStore"
Cohesion: 0.07
Nodes (3): WorkspaceStore, isActive(), JobSummary

### Community 46 - "document-types.module.ts"
Cohesion: 0.43
Nodes (3): updateSchema, DocumentTypesService, documentTypeInputSchema

### Community 47 - "Classroom Studio engineering guide"
Cohesion: 0.13
Nodes (13): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Responsibilities and dependencies, Testing and quality gates, Working in this repository, Classroom Studio design system (+5 more)

### Community 48 - "PostgresGenerationJobs"
Cohesion: 0.21
Nodes (3): JobClaim, jobFromRow(), PostgresGenerationJobs

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 51 - "classrooms.ts"
Cohesion: 0.08
Nodes (12): extractFile(), LocalSourceFiles, SourceProcessor, ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage, SourceToCopy (+4 more)

### Community 53 - "ref_node_path"
Cohesion: 0.20
Nodes (9): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+1 more)

### Community 55 - "ApplicationError"
Cohesion: 0.06
Nodes (24): ApplicationError, DocumentChanges, DocumentChangeStore, CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentsService, DocumentWorkspace (+16 more)

### Community 57 - "postgres-database.ts"
Cohesion: 0.33
Nodes (4): logger, migrationDirectory, pg@^8.23.1, pg

### Community 58 - "QdrantIndex"
Cohesion: 0.12
Nodes (16): ProviderError, defaultSampling, PROMPT_VERSION, ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo (+8 more)

### Community 60 - "sources.service.ts"
Cohesion: 0.18
Nodes (12): extractText(), MAX_TEXT, readEntry(), readZip(), wordText(), run(), pdf-parse@2.4.5, saxes@6.0.0 (+4 more)

### Community 61 - "ClassroomRepository"
Cohesion: 0.08
Nodes (11): ClassroomRepository, ClassroomsService, PositionedTopic, ClassroomRow, LessonRow, Classroom, ClassroomDetail, ClassroomInput (+3 more)

### Community 63 - "postgres-documents.ts"
Cohesion: 0.15
Nodes (10): ClassroomsModule, PersistenceModule, ContextRow, DocumentRow, Chunk, SourceRow, ClassLibrary, ClassLibraryController (+2 more)

### Community 64 - "DocumentTypesManager"
Cohesion: 0.12
Nodes (5): DocumentTypesManager, DocumentTypesStore, TableColumn, downloadJson(), DocumentType

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - "studio-telemetry.ts"
Cohesion: 0.12
Nodes (16): generationObserver, generationTracer, logger, logger, retryDelays, createLogger(), severity, requestLogger (+8 more)

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "smoke-ollama.mjs"
Cohesion: 0.13
Nodes (16): api, directory, client, port, server, client, start(), terminalJob() (+8 more)

### Community 73 - "PostgresClassrooms"
Cohesion: 0.13
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 74 - "classrooms-page.ts"
Cohesion: 0.23
Nodes (9): ClassDocuments, emptyClass, example, Form, EmptyState, PageHeader, SaveIndicator, Skeleton (+1 more)

### Community 75 - ".publish"
Cohesion: 0.17
Nodes (3): RevisionRow, VersionHistory, Revision

### Community 83 - "assessment-validation.ts"
Cohesion: 0.36
Nodes (11): copiesTeacherGuidance(), draftIssue(), subjectGroup(), comparable(), examQuestionCheck(), mapDistances(), phrases(), questionSections() (+3 more)

### Community 84 - "postgres-sources.ts"
Cohesion: 0.15
Nodes (11): migrationFiles(), 0. Establish the baseline, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters, Backend Clean Architecture execution plan, Baseline observed during the review (+3 more)

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 495 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `.flush`, `.open`, `assessment-editor.ts`, `data-table.ts`, `classrooms-page.ts`, `.publish`, `ui`, `Settings`, `Classroom Studio engineering guide`, `WorkspaceAutosave`, `Source`, `src/index.ts`, `ApplicationError`, `app.ts`, `.create`, `workspace-store.ts`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `postgres-documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14492753623188406 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `generation-requests.ts`, `exports.controller.ts`, `SourcesService`, `document-types.module.ts`, `src/index.ts`, `assessment-export.ts`, `classrooms.ts`, `classrooms.ts`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.060129509713228495 - nodes in this community are weakly interconnected._
- **Why does `ApplicationError` connect `ApplicationError` to `app.module.ts`, `postgres-documents.ts`, `check`, `Settings`, `SourcesService`, `document-types.module.ts`, `PostgresDatabase`, `postgres-document-types.ts`, `classrooms.ts`, `ClassroomRepository`, `postgres-documents.ts`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `Documented Teacher Workflow` be split into smaller, more focused modules?**
  _Cohesion score 0.09247311827956989 - nodes in this community are weakly interconnected._