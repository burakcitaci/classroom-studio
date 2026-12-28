# Graph Report - classroom-studio  (2026-12-28)

## Corpus Check
- 225 files · ~146,811 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 18 file(s) not represented in the graph (top: .css 10, (none) 6, .toml 1)

## Summary
- 2277 nodes · 5916 edges · 113 communities (72 shown, 41 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 390 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `daef31ed`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StudioDocument
- WorkspaceStore
- GradingController
- .run
- package.json
- DataTable
- Documented Teacher Workflow
- ClassroomRepository
- source-storage.ts
- PostgresClassrooms
- StudioController
- hlm.ts
- retrieval.ts
- Settings
- Job
- compiler Options
- verify Configuration
- DocumentFiling
- web/tsconfig.json Configuration
- nx.json Configuration
- api.test.mjs
- DocumentTypesManager
- StudioStore
- postgres
- assessment-export.ts
- ClassLibraryPanel
- app.module.ts
- scripts Configuration
- compiler Options
- ApplicationError
- documents.controller.ts
- generation-quality.test.mjs
- generation.service.ts
- AssessmentEditor
- .enqueue
- ollama-adapters.test.mjs
- .publish
- assessment-editor.ts
- GradingStore
- studio-api.ts
- AI-assisted exam grading
- background-queues.test.mjs
- .flush
- sources.service.ts
- PostgresGenerationJobs
- dependencies
- sources.module.ts
- classrooms-page.ts
- DocumentsApi
- app.ts
- studio-backup.mjs
- GradingPanel
- Source
- studio-telemetry.ts
- CreateDocument
- DocumentTypesManager
- ClassroomsPage
- api/src/main.ts
- SimplerWording
- Notifications
- postgres-audit-records.ts
- SourcesController
- src/index.ts
- SourcesService
- .prettierrc.json
- Source
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- audit-page.ts
- AssessmentBrief
- postgres-grading-store.ts
- smoke-ollama.mjs
- .change
- workspace-store.ts
- PostgresDatabase
- assessment-brief.ts
- DocumentsController
- VectorIndex
- src/application-error.ts
- ClassroomsService
- grading.module.ts
- ProviderError
- ui
- AuditPage
- assessment-validation.ts
- DocumentHeader
- 3. Implement in order
- GradingApi
- .save
- AuditRecord
- brief.ts
- grading.service.ts
- Settings
- GenerationAudit
- check
- ref_node_crypto
- zod
- telemetry.test.mjs
- qdrant-index.ts
- grading.service.ts
- .export
- PostgresGradingStore
- DocumentsService
- ClassMaterialInput
- build.mjs
- Submissions
- AuditController
- audit.ts
- .create
- SourceFiles
- AuditApi

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 129 edges
2. `ApplicationError` - 68 edges
3. `@angular/core` - 48 edges
4. `check()` - 47 edges
5. `AssessmentEditor` - 47 edges
6. `Job` - 47 edges
7. `ui()` - 45 edges
8. `StudioStore` - 39 edges
9. `Settings` - 39 edges
10. `Revision` - 37 edges

## Surprising Connections (you probably didn't know these)
- `3. Separate classroom, source, and retrieval responsibilities` --references--> `BackgroundQueue`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/background-queue.ts
- `2 · Persist grading separately from exam editing` --references--> `StudioStore`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/persistence/studio-store.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts
- `Review findings` --references--> `ProviderError`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/application-error.ts
- `Review findings` --references--> `ClassroomsService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/classrooms/classrooms.service.ts

## Import Cycles
- None detected.

## Communities (113 total, 41 thin omitted)

### Community 0 - "StudioDocument"
Cohesion: 0.25
Nodes (3): DocumentWorkspace, countWordingChanges(), StudioDocument

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (42): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+34 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 8 - "source-storage.ts"
Cohesion: 0.14
Nodes (9): ExtractedText, PendingSource, SourceProcessingStorage, SourceToCopy, SourceTransactions, LibraryMaterial, ClassMaterial, roles (+1 more)

### Community 9 - "PostgresClassrooms"
Cohesion: 0.12
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 10 - "StudioController"
Cohesion: 0.15
Nodes (3): StudioController, StudioModels, 5. Finish composition and enforce dependencies

### Community 11 - "hlm.ts"
Cohesion: 0.10
Nodes (27): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+19 more)

### Community 12 - "retrieval.ts"
Cohesion: 0.15
Nodes (19): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), SourceRequest, closeText(), cosine() (+11 more)

### Community 13 - "Settings"
Cohesion: 0.17
Nodes (3): contextView(), PostgresDocuments, now()

### Community 14 - "Job"
Cohesion: 0.12
Nodes (9): simplifyWording(), GenerationJob, GenerationJobs, briefLimits(), GenerationObserver, GenerationService, applyQuestionPreview(), Job (+1 more)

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

### Community 20 - "api.test.mjs"
Cohesion: 0.18
Nodes (13): docx@9.15.3, docx, client, start(), apiClient(), json(), send(), pdf() (+5 more)

### Community 21 - "DocumentTypesManager"
Cohesion: 0.09
Nodes (11): ApplicationError, DocumentTypesController, updateSchema, DocumentTypeRepository, DocumentTypesService, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes (+3 more)

### Community 22 - "StudioStore"
Cohesion: 0.08
Nodes (21): Responsibilities and dependencies, JobRow, logger, migrationDirectory, migrationFiles(), ContextRow, DocumentRow, Chunk (+13 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.17
Nodes (15): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+7 more)

### Community 25 - "ClassLibraryPanel"
Cohesion: 0.15
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 26 - "app.module.ts"
Cohesion: 0.12
Nodes (17): AuditModule, ClassroomsModule, ClassroomRow, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule (+9 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "ApplicationError"
Cohesion: 0.18
Nodes (14): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+6 more)

### Community 30 - "documents.controller.ts"
Cohesion: 0.13
Nodes (14): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+6 more)

### Community 31 - "generation-quality.test.mjs"
Cohesion: 0.07
Nodes (4): nodeImports(), runtimePath(), visit(), context()

### Community 32 - "generation.service.ts"
Cohesion: 0.09
Nodes (30): ModelAssessment, modelAssessmentSchema, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization, pastExamFactInstructions (+22 more)

### Community 33 - "AssessmentEditor"
Cohesion: 0.07
Nodes (4): AssessmentEditor, Question, ReadinessIssue, RubricRow

### Community 36 - ".publish"
Cohesion: 0.11
Nodes (3): RevisionRow, VersionHistory, Revision

### Community 37 - "assessment-editor.ts"
Cohesion: 0.17
Nodes (13): Section, evidenceFor(), numberFormat, gradingCopy, PaperRow, formatTimestamp(), HlmButton, HlmCard (+5 more)

### Community 39 - "studio-api.ts"
Cohesion: 0.14
Nodes (5): ApiError, RequestOptions, StudioApi, GenerationApi, @angular/core

### Community 40 - "AI-assisted exam grading"
Cohesion: 0.10
Nodes (18): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+10 more)

### Community 43 - "sources.service.ts"
Cohesion: 0.22
Nodes (12): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), MAX_UPLOAD (+4 more)

### Community 44 - "PostgresGenerationJobs"
Cohesion: 0.12
Nodes (4): jobFromRow(), PostgresGenerationJobs, decode(), encode()

### Community 45 - "dependencies"
Cohesion: 0.06
Nodes (35): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+27 more)

### Community 46 - "sources.module.ts"
Cohesion: 0.13
Nodes (5): ClassLibrary, ClassLibraryController, LibraryClassrooms, Upload, ClassLibrary

### Community 47 - "classrooms-page.ts"
Cohesion: 0.12
Nodes (9): ClassDocuments, ClassroomsApi, emptyClass, example, Form, TeacherDialog, ClassroomDetail, ClassroomSummary (+1 more)

### Community 49 - "app.ts"
Cohesion: 0.15
Nodes (13): initializeLocale(), interfaceLocale, rememberLocale(), requested, generationAuditTitle, EmptyState, PageHeader, SaveIndicator (+5 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 53 - "studio-telemetry.ts"
Cohesion: 0.10
Nodes (16): generationObserver, generationTracer, logger, requestLogger, requestTracer, sdkLogger, StudioTelemetry, createTracer() (+8 more)

### Community 55 - "DocumentTypesManager"
Cohesion: 0.15
Nodes (3): DocumentTypesManager, DocumentTypesStore, DocumentType

### Community 56 - "ClassroomsPage"
Cohesion: 0.07
Nodes (3): ClassroomsPage, DocumentsPage, DocumentSummary

### Community 58 - "api/src/main.ts"
Cohesion: 0.13
Nodes (15): AppModule, localOnly(), bootstrap(), logger, logger, watchParentProcess(), logger, retryDelays (+7 more)

### Community 60 - "Notifications"
Cohesion: 0.18
Nodes (4): Notifications, GenerationTracker, isActive(), JobSummary

### Community 61 - "postgres-audit-records.ts"
Cohesion: 0.25
Nodes (7): AuditRecords, AuditService, AuditResult, orderBy, PostgresAuditRecords, AuditPage, AuditSearch

### Community 63 - "src/index.ts"
Cohesion: 0.13
Nodes (18): generationParameters(), generationPromptVersion(), PROMPT_VERSION, GenerationInput, JobClaim, selectSources(), assessmentLimits, defaultInclusions (+10 more)

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "audit-page.ts"
Cohesion: 0.24
Nodes (12): durationFormat, numberFormat, RemoteTablePage, SortDirection, TableColumn, TableMenuAction, TablePageRequest, TableRecord (+4 more)

### Community 69 - "AssessmentBrief"
Cohesion: 0.11
Nodes (3): AssessmentBrief, afbTargets(), isLegacyGradingPrompt()

### Community 70 - "postgres-grading-store.ts"
Cohesion: 0.30
Nodes (5): ListRecord, RecordData, NewPaper, PaperReview, PaperSummary

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 74 - "workspace-store.ts"
Cohesion: 0.15
Nodes (8): DocumentTabs, DocumentWorkspace, Copy, ReviewMode, documentTabs, workspaceTabs, designCopy, RagMode

### Community 76 - "assessment-brief.ts"
Cohesion: 0.26
Nodes (10): labels, GenerationControls, HlmBadge, HlmCheckbox, HlmField, HlmInput, HlmNativeSelect, HlmRadio (+2 more)

### Community 78 - "VectorIndex"
Cohesion: 0.10
Nodes (7): GenerationWorker, BackgroundQueue, DemoIndex, VectorIndex, SourceProcessor, SourceWorker, Target dependencies

### Community 79 - "src/application-error.ts"
Cohesion: 0.15
Nodes (6): CloudReview, ApplicationErrorFilter, statusByKind, ConfiguredGemini, StudioGemini, @nestjs/core

### Community 80 - "ClassroomsService"
Cohesion: 0.14
Nodes (5): ClassroomsService, LessonRow, Classroom, ClassroomInput, LessonInput

### Community 81 - "grading.module.ts"
Cohesion: 0.28
Nodes (3): extractFile(), LocalSourceFiles, readSubmission()

### Community 82 - "ProviderError"
Cohesion: 0.11
Nodes (17): ProviderError, defaultSampling, canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, ChatRequest (+9 more)

### Community 83 - "ui"
Cohesion: 0.13
Nodes (9): App, ui(), compare(), fields, locate(), Located, orderAmongShared(), Side (+1 more)

### Community 85 - "assessment-validation.ts"
Cohesion: 0.14
Nodes (28): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder() (+20 more)

### Community 87 - "3. Implement in order"
Cohesion: 0.33
Nodes (6): 0 · Prepare the branch, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 6 · Queue AI requests and recover safely

### Community 90 - "AuditRecord"
Cohesion: 0.18
Nodes (3): AuditRow, AuditDetailSheet, AuditRecord

### Community 91 - "brief.ts"
Cohesion: 0.15
Nodes (13): abiturTaskExample, briefSchema, examQualityCheck(), isExamPlan(), renumberTaskWarning(), singleTaskReference(), topicTextLimit, warningLengthLimit (+5 more)

### Community 92 - "grading.service.ts"
Cohesion: 0.11
Nodes (27): Change, conflict(), Grader, mapAnswers(), rubric(), asksToChangeGrading(), DemoGrader, OllamaGrader (+19 more)

### Community 93 - "Settings"
Cohesion: 0.18
Nodes (9): CreateDocumentInput, DocumentClassrooms, Copy, ClassDocumentSelection, DocumentContextInput, DocumentPage, DocumentSearch, DocumentActivity (+1 more)

### Community 96 - "ref_node_crypto"
Cohesion: 0.11
Nodes (3): @playwright/test@1.65.0, @playwright/test, ensureDocumentTypes()

### Community 97 - "zod"
Cohesion: 0.11
Nodes (15): ExportDocument, copySchema, ExportsController, formatSchema, enqueueSchema, Params, PrivateResponse, editSchema (+7 more)

### Community 99 - "qdrant-index.ts"
Cohesion: 0.23
Nodes (6): countResponse, embeddingResponse, hitsResponse, QdrantIndex, Hit, Passage

### Community 100 - "grading.service.ts"
Cohesion: 0.21
Nodes (8): checkMapping(), empty(), GradingService, GradingStore, Scope, requireValid(), score(), validateReview()

### Community 105 - "build.mjs"
Cohesion: 0.22
Nodes (7): config, configPath, diagnostics, parsed, program, typescript@6.0.3, typescript

### Community 108 - "audit.ts"
Cohesion: 0.33
Nodes (5): AuditReviewPass, auditSearchSchema, auditSorts, AuditStage, auditStages

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 656 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **41 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `generation.service.ts`, `StudioDocument`, `Source`, `audit-page.ts`, `assessment-editor.ts`, `.publish`, `.change`, `workspace-store.ts`, `.flush`, `assessment-brief.ts`, `Notifications`, `classrooms-page.ts`, `app.ts`, `assessment-validation.ts`, `StudioStore`, `brief.ts`, `grading.service.ts`, `Settings`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.05512820512820513 - nodes in this community are weakly interconnected._
- **Why does `ApplicationError` connect `DocumentTypesManager` to `StudioDocument`, `ClassroomRepository`, `StudioController`, `Settings`, `StudioStore`, `app.module.ts`, `ApplicationError`, `sources.service.ts`, `PostgresGenerationJobs`, `src/index.ts`, `SourcesService`, `postgres-grading-store.ts`, `PostgresDatabase`, `src/application-error.ts`, `ClassroomsService`, `.save`, `grading.service.ts`, `Settings`, `grading.service.ts`, `PostgresGradingStore`, `ClassMaterialInput`, `.create`, `.copySource`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `.run` be split into smaller, more focused modules?**
  _Cohesion score 0.1383399209486166 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `zod`, `.enqueue`, `GradingController`, `.export`, `StudioController`, `AuditController`, `DocumentsController`, `sources.module.ts`, `DocumentTypesManager`, `SourcesController`, `app.module.ts`, `ApplicationError`, `documents.controller.ts`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06342494714587738 - nodes in this community are weakly interconnected._