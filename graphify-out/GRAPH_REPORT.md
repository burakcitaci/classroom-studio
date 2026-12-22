# Graph Report - classroom-studio  (2026-12-22)

## Corpus Check
- 201 files · ~121,155 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 9, (none) 6, .example 1)

## Summary
- 1976 nodes · 5122 edges · 107 communities (66 shown, 41 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 319 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `60c8eb8b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DocumentContextInput
- WorkspaceStore
- documents.controller.ts
- .run
- devDependencies
- DataTable
- Documented Teacher Workflow
- class-library.controller.ts
- retrieval.ts
- DocumentsController
- dependencies Configuration
- hlm.ts
- StudioController
- api/src/main.ts
- Job
- compiler Options
- verify Configuration
- DocumentFiling
- web/tsconfig.json Configuration
- nx.json Configuration
- @playwright/test
- ApplicationError
- PostgresDocuments
- postgres
- assessment-export.ts
- classrooms.ts
- app.module.ts
- scripts Configuration
- compiler Options
- Generator
- PostgresDatabase
- assessment-editor.ts
- StudioStore
- AssessmentEditor
- .enqueue
- ollama-adapters.test.mjs
- .publish
- AuditPage
- Responsibilities and dependencies
- classrooms-page.ts
- Classroom Studio engineering guide
- .flush
- generation.service.ts
- SourcesService
- src/index.ts
- documents.service.ts
- ui
- DocumentsPage
- package.json
- studio-backup.mjs
- document-workspace.ts
- qdrant-index.ts
- ref_node_path
- CreateDocument
- Settings
- ClassroomsPage
- SourceProcessingStorage
- documents.service.ts
- SimplerWording
- .export
- postgres-classrooms.ts
- PostgresClassrooms
- assessment-draft-request.ts
- Source
- .prettierrc.json
- @angular/core
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- audit-page.ts
- AssessmentBrief
- exam-reference.ts
- smoke-ollama.mjs
- .change
- postgres-database.ts
- Settings
- assessment-brief.ts
- postgres-documents.ts
- brief.ts
- GenerationAudit
- ClassroomRepository
- source-storage.ts
- postgres-audit-records.ts
- compare-versions.ts
- ClassroomInput
- ref_node_crypto
- DocumentHeader
- generation-sources.ts
- SourceMaterials
- Revision
- App
- http/application-error.ts
- Notifications
- examQualityCheck
- DocumentWorkspace
- now
- @typescript-eslint/parser
- @opentelemetry/api-logs
- reflect-metadata
- tslib@2.9.1
- @angular-devkit/schematics@22.2.6
- postcss@^8.5.0
- @tailwindcss/postcss@4.3.5
- @types/multer@2.3.0
- typescript

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 122 edges
2. `ApplicationError` - 60 edges
3. `ui()` - 43 edges
4. `Job` - 43 edges
5. `@angular/core` - 42 edges
6. `AssessmentEditor` - 40 edges
7. `check()` - 39 edges
8. `Settings` - 36 edges
9. `StudioStore` - 35 edges
10. `ClassroomsPage` - 32 edges

## Surprising Connections (you probably didn't know these)
- `3. Separate classroom, source, and retrieval responsibilities` --references--> `BackgroundQueue`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/background-queue.ts
- `Review findings` --references--> `Chunk`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/postgres-sources.ts
- `Review findings` --references--> `ProviderError`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/application-error.ts
- `Review findings` --references--> `ClassroomsService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/classrooms/classrooms.service.ts
- `Review findings` --references--> `DocumentTypesService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/document-types/document-types.service.ts

## Import Cycles
- None detected.

## Communities (107 total, 41 thin omitted)

### Community 0 - "DocumentContextInput"
Cohesion: 0.23
Nodes (4): DocumentWorkspace, DocumentContextInput, countWordingChanges(), StudioDocument

### Community 1 - "WorkspaceStore"
Cohesion: 0.06
Nodes (3): WorkspaceStore, isActive(), JobSummary

### Community 2 - "documents.controller.ts"
Cohesion: 0.08
Nodes (26): archiveSchema, updateSchema, DocumentTypesModule, DocumentTypesService, commitSchema, createSchema, duplicateSchema, fileSchema (+18 more)

### Community 4 - "devDependencies"
Cohesion: 0.08
Nodes (24): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, concurrently@10.0.7, eslint@10.14.0, nx@24.0.5, @playwright/test@1.65.0 (+16 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "class-library.controller.ts"
Cohesion: 0.10
Nodes (7): GenerationWorker, BackgroundQueue, ClassLibrary, ClassLibraryController, uploadSchema, SourceWorker, @nestjs/platform-express

### Community 8 - "retrieval.ts"
Cohesion: 0.21
Nodes (13): closeText(), cosine(), DemoIndex, formatId(), isReferenceBoilerplate(), isTaskOnlyPassage(), keywordRank(), retrieve() (+5 more)

### Community 9 - "DocumentsController"
Cohesion: 0.13
Nodes (3): ClassroomsController, DocumentsController, check()

### Community 10 - "dependencies Configuration"
Cohesion: 0.08
Nodes (26): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+18 more)

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "StudioController"
Cohesion: 0.14
Nodes (3): StudioController, StudioModels, 5. Finish composition and enforce dependencies

### Community 13 - "api/src/main.ts"
Cohesion: 0.07
Nodes (26): AppModule, generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger, logger (+18 more)

### Community 14 - "Job"
Cohesion: 0.14
Nodes (5): GenerationJobs, briefLimits(), GenerationObserver, GenerationService, Job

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

### Community 21 - "ApplicationError"
Cohesion: 0.06
Nodes (11): DocumentTypesController, DocumentTypeRepository, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view(), DocumentTypesManager (+3 more)

### Community 22 - "PostgresDocuments"
Cohesion: 0.15
Nodes (3): PostgresDocuments, decode(), DocumentActivity

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.20
Nodes (13): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+5 more)

### Community 25 - "classrooms.ts"
Cohesion: 0.05
Nodes (21): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), PositionedTopic, LibraryClassrooms, ClassLibraryPanel (+13 more)

### Community 26 - "app.module.ts"
Cohesion: 0.14
Nodes (14): ClassroomsModule, ClassroomsService, StudioConfigModule, StudioConfig, DocumentsModule, ExportsModule, GenerationModule, PersistenceModule (+6 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "Generator"
Cohesion: 0.12
Nodes (20): ModelAssessment, ModelQuestion, DemoGenerator, ecosystem, localization, pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence() (+12 more)

### Community 31 - "assessment-editor.ts"
Cohesion: 0.22
Nodes (7): Section, evidenceFor(), numberFormat, formatTimestamp(), HlmCard, HlmSheet, @angular/cdk

### Community 32 - "StudioStore"
Cohesion: 0.10
Nodes (13): ExportDocument, ExportsController, StudioStore, 0. Establish the baseline, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters (+5 more)

### Community 33 - "AssessmentEditor"
Cohesion: 0.08
Nodes (4): AssessmentEditor, Question, ReadinessIssue, RubricRow

### Community 37 - "AuditPage"
Cohesion: 0.09
Nodes (4): AuditRow, AuditDetailSheet, AuditPage, AuditRecord

### Community 38 - "Responsibilities and dependencies"
Cohesion: 0.22
Nodes (3): Responsibilities and dependencies, DocumentChanges, DocumentsService

### Community 39 - "classrooms-page.ts"
Cohesion: 0.11
Nodes (7): ClassDocuments, ClassroomsApi, emptyClass, example, Form, ClassroomDetail, ClassroomSummary

### Community 40 - "Classroom Studio engineering guide"
Cohesion: 0.14
Nodes (12): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+4 more)

### Community 43 - "generation.service.ts"
Cohesion: 0.27
Nodes (7): generationParameters(), generationPromptVersion(), PROMPT_VERSION, GenerationRequests, ReviewResponse, CloudReview, Generation

### Community 44 - "SourcesService"
Cohesion: 0.05
Nodes (23): extractText(), MAX_TEXT, readEntry(), readZip(), wordText(), run(), SourceCommandStorage, Upload (+15 more)

### Community 45 - "src/index.ts"
Cohesion: 0.10
Nodes (22): modelAssessmentSchema, replacementQuestionSchema, addUsage(), reviewDraft(), reviewPass(), canReviewWithGemini(), modelEndpoint(), responseSchema (+14 more)

### Community 46 - "documents.service.ts"
Cohesion: 0.26
Nodes (6): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, Brief, ClassDocumentSelection, initialSettings()

### Community 47 - "ui"
Cohesion: 0.26
Nodes (9): labels, ui(), generationAuditTitle, HlmButton, designCopy, TeacherDialog, StudioToaster, Lesson (+1 more)

### Community 49 - "package.json"
Cohesion: 0.12
Nodes (15): rxjs@7.8.2, tw-animate-css@1.4.0, @nx/angular@24.0.5, @types/pg@^8.23.1, engines, node, name, packageManager (+7 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 51 - "document-workspace.ts"
Cohesion: 0.18
Nodes (9): DocumentTabs, documentTabs, IconName, icons, EmptyState, PageHeader, SaveIndicator, Skeleton (+1 more)

### Community 52 - "qdrant-index.ts"
Cohesion: 0.23
Nodes (6): countResponse, embeddingResponse, hitsResponse, QdrantIndex, Hit, Passage

### Community 53 - "ref_node_path"
Cohesion: 0.20
Nodes (9): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+1 more)

### Community 55 - "Settings"
Cohesion: 0.15
Nodes (6): ApplicationError, DocumentChangeStore, onlyOneQuestionChanged(), selectSources(), readinessIssues(), Working

### Community 57 - "SourceProcessingStorage"
Cohesion: 0.23
Nodes (3): SourceProcessor, SourceProcessingStorage, SourceTransactions

### Community 58 - "documents.service.ts"
Cohesion: 0.16
Nodes (11): ProviderError, defaultSampling, ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo, OllamaClient (+3 more)

### Community 61 - "postgres-classrooms.ts"
Cohesion: 0.21
Nodes (3): ClassroomRow, LessonRow, LessonInput

### Community 62 - "PostgresClassrooms"
Cohesion: 0.20
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 63 - "assessment-draft-request.ts"
Cohesion: 0.17
Nodes (22): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder() (+14 more)

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - "@angular/core"
Cohesion: 0.16
Nodes (8): ApiError, RequestOptions, StudioApi, AuditApi, Copy, ReviewMode, workspaceTabs, @angular/core

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "audit-page.ts"
Cohesion: 0.16
Nodes (17): initializeLocale(), interfaceLocale, requested, durationFormat, numberFormat, RemoteTablePage, SortDirection, TableColumn (+9 more)

### Community 70 - "exam-reference.ts"
Cohesion: 0.57
Nodes (7): examQuestionCheck(), mapDistances(), phrases(), questionSections(), referenceMapDistances(), segments(), terms()

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 74 - "postgres-database.ts"
Cohesion: 0.38
Nodes (3): logger, migrationDirectory, migrationFiles()

### Community 75 - "Settings"
Cohesion: 0.12
Nodes (12): ExportData, GenerationInput, GenerationJob, JobClaim, DraftReview, jobFromRow(), JobRow, PostgresGenerationJobs (+4 more)

### Community 76 - "assessment-brief.ts"
Cohesion: 0.28
Nodes (9): GenerationControls, HlmBadge, HlmCheckbox, HlmField, HlmInput, HlmNativeSelect, HlmRadio, HlmTextarea (+1 more)

### Community 77 - "postgres-documents.ts"
Cohesion: 0.14
Nodes (11): ContextRow, contextView(), DocumentRow, RevisionRow, DocumentPage, DocumentSearch, DocumentSummary, documentKind() (+3 more)

### Community 78 - "brief.ts"
Cohesion: 0.18
Nodes (7): abiturTaskExample, briefSchema, examStudentInstructions(), isExamPlan(), kinds, topicTextLimit, documentTypeSnapshotSchema

### Community 81 - "source-storage.ts"
Cohesion: 0.15
Nodes (10): Chunk, SourceRow, extractFile(), LocalSourceFiles, ExtractedText, PendingSource, SourceFiles, SourceToCopy (+2 more)

### Community 82 - "postgres-audit-records.ts"
Cohesion: 0.12
Nodes (14): AuditController, AuditModule, AuditRecords, AuditService, AuditResult, orderBy, PostgresAuditRecords, AuditPage (+6 more)

### Community 83 - "compare-versions.ts"
Cohesion: 0.23
Nodes (6): compare(), fields, locate(), Located, orderAmongShared(), VersionComparison

### Community 85 - "ref_node_crypto"
Cohesion: 0.15
Nodes (13): docx, client, start(), terminalJob(), apiClient(), json(), send(), pdf() (+5 more)

### Community 87 - "generation-sources.ts"
Cohesion: 0.25
Nodes (7): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), SourceRequest, RetrievalSource

### Community 91 - "http/application-error.ts"
Cohesion: 0.29
Nodes (3): ApplicationErrorFilter, statusByKind, @nestjs/core

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 548 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **41 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `Source`, `DocumentContextInput`, `@angular/core`, `audit-page.ts`, `.publish`, `Responsibilities and dependencies`, `classrooms-page.ts`, `.change`, `.flush`, `Settings`, `assessment-brief.ts`, `documents.service.ts`, `ui`, `Job`, `document-workspace.ts`, `Settings`, `Revision`, `assessment-editor.ts`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.058029689608636977 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `DocumentsController` to `.enqueue`, `documents.controller.ts`, `class-library.controller.ts`, `SourcesService`, `StudioController`, `postgres-audit-records.ts`, `ApplicationError`, `classrooms.ts`, `.export`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `documents.controller.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08205128205128205 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `@angular/core` to `audit-page.ts`, `classrooms-page.ts`, `dependencies Configuration`, `hlm.ts`, `assessment-brief.ts`, `ui`, `package.json`, `document-workspace.ts`, `assessment-editor.ts`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `.run` be split into smaller, more focused modules?**
  _Cohesion score 0.1383399209486166 - nodes in this community are weakly interconnected._