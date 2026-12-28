# Graph Report - classroom-studio  (2026-12-28)

## Corpus Check
- 249 files · ~168,353 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2453 nodes · 6480 edges · 121 communities (71 shown, 50 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 418 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cfbe5966`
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
- ClassroomsService
- postgres-audit-records.ts
- assessment-validation.ts
- StudioController
- hlm.ts
- source-storage.ts
- PostgresDatabase
- Job
- studio-telemetry.ts
- verify Configuration
- DocumentFiling
- compilerOptions
- nx.json Configuration
- .export
- DocumentTypesManager
- api.test.mjs
- postgres
- Settings
- ClassLibraryPanel
- app.module.ts
- scripts Configuration
- 3. Implement in order
- classrooms.ts
- StudioStore
- @nestjs/common
- generation-provider.ts
- AssessmentEditor
- .enqueue
- ollama-adapters.test.mjs
- GenerationWorker
- GradingStore
- DocumentsPage
- hlm.ts
- .flush
- extract-text.ts
- grading.ts
- dependencies
- .upload
- ClassroomsApi
- DocumentsApi
- ui
- studio-backup.mjs
- GradingPanel
- Review findings
- api/src/main.ts
- CreateDocument
- studio-ui.ts
- ClassroomsPage
- Revision
- SimplerWording
- Notifications
- SourcesController
- VectorIndex
- SourcesService
- .prettierrc.json
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- check
- AssessmentBrief
- postgres-grading-store.ts
- smoke-ollama.mjs
- GenerationApi
- .change
- assessment-export.ts
- GradingApi
- classrooms-page.ts
- DocumentsController
- Responsibilities and dependencies
- GenerationAudit
- sources.service.ts
- ProviderError
- compare-versions.ts
- AuditPage
- backend-clean-architecture-plan.md
- DocumentHeader
- PostgresDocuments
- workspace-store.ts
- .save
- PostgresGenerationJobs
- .generate
- grading.service.ts
- .create
- PostgresClassrooms
- ref_node_crypto
- src/index.ts
- audit-page.ts
- ClassStudents
- grading.service.ts
- VersionComparison
- DocumentSummary
- telemetry.test.mjs
- classrooms.service.ts
- build.mjs
- grading-panel.ts
- App
- retrieval.ts
- Classroom Studio engineering guide
- SourceMaterials
- policy.ts
- Classroom Studio design system
- ClassroomInput
- local-source-files.ts
- DocumentWorkspace
- .replaceQuestion
- ReadinessIssue
- DocumentTabs
- AuditApi

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 137 edges
2. `@angular/core` - 55 edges
3. `check()` - 54 edges
4. `ui()` - 50 edges
5. `Job` - 47 edges
6. `AssessmentEditor` - 47 edges
7. `Settings` - 39 edges
8. `StudioStore` - 39 edges
9. `Revision` - 38 edges
10. `ClassroomsPage` - 38 edges

## Surprising Connections (you probably didn't know these)
- `5. Finish composition and enforce dependencies` --references--> `StudioController`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/studio.controller.ts
- `Review findings` --references--> `Chunk`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/postgres-sources.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts
- `2 · Persist grading separately from exam editing` --references--> `StudioStore`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/persistence/studio-store.ts
- `3. Separate classroom, source, and retrieval responsibilities` --references--> `BackgroundQueue`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/background-queue.ts

## Import Cycles
- None detected.

## Communities (121 total, 50 thin omitted)

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (45): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+37 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "ClassroomsService"
Cohesion: 0.13
Nodes (3): ClassroomRepository, ClassroomsService, Classroom

### Community 8 - "postgres-audit-records.ts"
Cohesion: 0.09
Nodes (14): AuditController, AuditModule, AuditRecords, AuditService, AuditResult, orderBy, PostgresAuditRecords, AuditPage (+6 more)

### Community 9 - "assessment-validation.ts"
Cohesion: 0.11
Nodes (34): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), modelAssessmentSchema, afbAreas, assessmentRequirements() (+26 more)

### Community 11 - "hlm.ts"
Cohesion: 0.19
Nodes (11): classes(), HlmCaption, HlmTable, HlmTableContainer, HlmTBody, HlmTd, HlmTFoot, HlmTh (+3 more)

### Community 12 - "source-storage.ts"
Cohesion: 0.18
Nodes (7): ExtractedText, PendingSource, SourceProcessingStorage, SourceToCopy, SourceTransactions, LibraryMaterial, ClassMaterial

### Community 14 - "Job"
Cohesion: 0.11
Nodes (14): simplifyWording(), defaultSampling, generationPromptVersion(), PROMPT_VERSION, GenerationJob, GenerationJobs, addUsage(), reviewDraft() (+6 more)

### Community 15 - "studio-telemetry.ts"
Cohesion: 0.09
Nodes (16): generationObserver, generationTracer, logger, requestLogger, requestTracer, sdkLogger, StudioTelemetry, createTracer() (+8 more)

### Community 16 - "verify Configuration"
Cohesion: 0.09
Nodes (21): NX_DAEMON, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, jobs, verify, name, on (+13 more)

### Community 18 - "compilerOptions"
Cohesion: 0.06
Nodes (29): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, noEmitOnError, outDir, rootDir (+21 more)

### Community 19 - "nx.json Configuration"
Cohesion: 0.17
Nodes (11): analytics, cache, defaultBase, cache, neverConnectToCloud, $schema, targetDefaults, build (+3 more)

### Community 21 - "DocumentTypesManager"
Cohesion: 0.07
Nodes (9): DocumentTypeRepository, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view(), DocumentTypesManager, DocumentType (+1 more)

### Community 22 - "api.test.mjs"
Cohesion: 0.12
Nodes (15): docx@9.15.3, docx, client, start(), terminalJob(), apiClient(), json(), send() (+7 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "Settings"
Cohesion: 0.12
Nodes (14): ApplicationError, CreateDocumentInput, ExportData, GenerationInput, DraftReview, JobRow, ApplicationErrorFilter, statusByKind (+6 more)

### Community 25 - "ClassLibraryPanel"
Cohesion: 0.14
Nodes (3): ClassLibraryPanel, PendingFile, ClassMaterialInput

### Community 26 - "app.module.ts"
Cohesion: 0.17
Nodes (11): StudioConfigModule, StudioConfig, DocumentTypesModule, ExportsModule, GenerationModule, CloudReview, ConfiguredGemini, GENERATOR (+3 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "3. Implement in order"
Cohesion: 0.17
Nodes (12): 0 · Prepare the branch, 1. Start with this acceptance test, 2. Boundaries in the current code, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 4. Release checks for grading quality and privacy (+4 more)

### Community 29 - "classrooms.ts"
Cohesion: 0.14
Nodes (17): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+9 more)

### Community 30 - "StudioStore"
Cohesion: 0.16
Nodes (7): ClassroomsModule, DocumentsModule, PersistenceModule, migrationFiles(), StudioStore, SourcesModule, 0. Establish the baseline

### Community 31 - "@nestjs/common"
Cohesion: 0.14
Nodes (15): updateSchema, copySchema, formatSchema, enqueueSchema, editSchema, logger, retryDelays, ClassLibrary (+7 more)

### Community 32 - "generation-provider.ts"
Cohesion: 0.09
Nodes (28): ModelAssessment, modelQuestion, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization, pastExamFactInstructions (+20 more)

### Community 33 - "AssessmentEditor"
Cohesion: 0.08
Nodes (3): AssessmentEditor, Question, RubricRow

### Community 37 - "GenerationWorker"
Cohesion: 0.17
Nodes (5): Responsibilities and dependencies, GenerationWorker, BackgroundQueue, SourceProcessor, SourceWorker

### Community 40 - "hlm.ts"
Cohesion: 0.16
Nodes (16): updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm(), observedElements (+8 more)

### Community 43 - "extract-text.ts"
Cohesion: 0.14
Nodes (15): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), pdf-parse@2.4.5 (+7 more)

### Community 44 - "grading.ts"
Cohesion: 0.12
Nodes (16): Params, PrivateResponse, 1 · Define the grading contract and deterministic rules, answers, createPaperSchema, Criterion, Decision, edit (+8 more)

### Community 45 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+20 more)

### Community 49 - "ui"
Cohesion: 0.20
Nodes (9): labels, ui(), generationAuditTitle, HlmButton, HlmSheet, TeacherDialog, StudioToaster, totalPoints() (+1 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "Review findings"
Cohesion: 0.14
Nodes (6): DocumentTypesController, DocumentTypesService, ExportDocument, ExportsController, ClassLibraryController, Review findings

### Community 53 - "api/src/main.ts"
Cohesion: 0.11
Nodes (15): AppModule, localOnly(), bootstrap(), logger, logger, watchParentProcess(), logger, migrationDirectory (+7 more)

### Community 55 - "studio-ui.ts"
Cohesion: 0.26
Nodes (7): TodayPage, HlmCard, EmptyState, PageHeader, SaveIndicator, Skeleton, StatusBadge

### Community 57 - "Revision"
Cohesion: 0.19
Nodes (3): RevisionRow, VersionHistory, Revision

### Community 60 - "Notifications"
Cohesion: 0.16
Nodes (4): Notifications, GenerationTracker, isActive(), JobSummary

### Community 63 - "VectorIndex"
Cohesion: 0.20
Nodes (3): VectorIndex, SourceFiles, Target dependencies

### Community 64 - "SourcesService"
Cohesion: 0.11
Nodes (3): SourceCommandStorage, Upload, SourcesService

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 69 - "AssessmentBrief"
Cohesion: 0.12
Nodes (3): AssessmentBrief, isLegacyGradingPrompt(), defaultInclusions

### Community 70 - "postgres-grading-store.ts"
Cohesion: 0.18
Nodes (8): GradingStore, ListRecord, RecordData, NewPaper, PaperHeader, PaperIdentity, PaperReview, PaperSummary

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 74 - "assessment-export.ts"
Cohesion: 0.18
Nodes (14): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+6 more)

### Community 76 - "classrooms-page.ts"
Cohesion: 0.24
Nodes (12): Section, evidenceFor(), GenerationControls, HlmBadge, HlmCheckbox, HlmField, HlmInput, HlmNativeSelect (+4 more)

### Community 81 - "sources.service.ts"
Cohesion: 0.39
Nodes (5): MAX_UPLOAD, normalize(), splitText(), extensions, sourceLimit

### Community 82 - "ProviderError"
Cohesion: 0.09
Nodes (22): ProviderError, canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, ChatRequest, chatResponse (+14 more)

### Community 83 - "compare-versions.ts"
Cohesion: 0.32
Nodes (6): compare(), settings(), fields, locate(), Located, orderAmongShared()

### Community 84 - "AuditPage"
Cohesion: 0.08
Nodes (4): AuditRow, AuditDetailSheet, AuditPage, AuditRecord

### Community 85 - "backend-clean-architecture-plan.md"
Cohesion: 0.25
Nodes (7): 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 5. Finish composition and enforce dependencies, Backend Clean Architecture execution plan, Baseline observed during the review, Execution sequence

### Community 87 - "PostgresDocuments"
Cohesion: 0.13
Nodes (5): contextView(), PostgresDocuments, decode(), now(), documentKind()

### Community 88 - "workspace-store.ts"
Cohesion: 0.09
Nodes (22): ApiError, RequestOptions, StudioApi, isAssessment(), ClassDocuments, emptyClass, example, Form (+14 more)

### Community 89 - ".save"
Cohesion: 0.20
Nodes (3): DocumentChanges, DocumentChangeStore, readinessIssues()

### Community 90 - "PostgresGenerationJobs"
Cohesion: 0.16
Nodes (4): JobClaim, jobFromRow(), PostgresGenerationJobs, encode()

### Community 92 - "grading.service.ts"
Cohesion: 0.25
Nodes (8): Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 5 · Add a narrow, local grading provider, GradingQuestion, Suggestion

### Community 93 - ".create"
Cohesion: 0.24
Nodes (3): DocumentClassrooms, DocumentMaterials, ClassLibrary

### Community 94 - "PostgresClassrooms"
Cohesion: 0.10
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 96 - "ref_node_crypto"
Cohesion: 0.13
Nodes (3): @playwright/test, seedExam(), labels

### Community 97 - "src/index.ts"
Cohesion: 0.05
Nodes (48): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+40 more)

### Community 98 - "audit-page.ts"
Cohesion: 0.13
Nodes (25): initializeLocale(), InterfaceLocale, interfaceLocale, rememberLocale(), requested, numberFormat, durationFormat, numberFormat (+17 more)

### Community 99 - "ClassStudents"
Cohesion: 0.14
Nodes (3): ClassStudents, PaperStudent, Student

### Community 100 - "grading.service.ts"
Cohesion: 0.31
Nodes (7): checkMapping(), conflict(), empty(), GradingService, Scope, requireValid(), rubric()

### Community 104 - "classrooms.service.ts"
Cohesion: 0.18
Nodes (6): PositionedTopic, ClassroomRow, LessonRow, ClassroomSummary, ClassTopic, LessonInput

### Community 105 - "build.mjs"
Cohesion: 0.20
Nodes (8): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program

### Community 106 - "grading-panel.ts"
Cohesion: 0.16
Nodes (8): AssessmentProgress, studentCopy, gradingCopy, PaperRow, approvedVersions(), finalizedScores(), Submissions, SubmissionRow

### Community 108 - "retrieval.ts"
Cohesion: 0.12
Nodes (22): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), chunksForSource(), sourceText(), SourceRequest (+14 more)

### Community 109 - "Classroom Studio engineering guide"
Cohesion: 0.33
Nodes (6): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository

### Community 111 - "policy.ts"
Cohesion: 0.30
Nodes (7): Change, paperHeader(), aiScores(), mapAnswers(), score(), validateReview(), gradeFromPoints()

### Community 112 - "Classroom Studio design system"
Cohesion: 0.33
Nodes (6): Classroom Studio design system, Foundation, Frontend checks, Page layout and tables, Shared Angular components, Status and feedback

### Community 114 - "local-source-files.ts"
Cohesion: 0.21
Nodes (5): GradingModule, GRADING_PROVIDER, extractFile(), LocalSourceFiles, readSubmission()

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 715 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **50 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `Settings`, `.publish`, `GenerationWorker`, `.flush`, `ui`, `studio-ui.ts`, `Revision`, `Notifications`, `Source`, `classrooms-page.ts`, `workspace-store.ts`, `.generate`, `src/index.ts`, `audit-page.ts`, `grading-panel.ts`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.0463768115942029 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `GradingController`, `postgres-audit-records.ts`, `StudioController`, `.export`, `DocumentTypesManager`, `classrooms.ts`, `@nestjs/common`, `.enqueue`, `grading.ts`, `.upload`, `SourcesController`, `DocumentsController`, `src/index.ts`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Should `.run` be split into smaller, more focused modules?**
  _Cohesion score 0.10080645161290322 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `workspace-store.ts` to `package.json`, `hlm.ts`, `hlm.ts`, `dependencies`, `ui`, `studio-ui.ts`, `postgres-grading-store.ts`, `classrooms-page.ts`, `src/index.ts`, `audit-page.ts`, `grading-panel.ts`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05920444033302498 - nodes in this community are weakly interconnected._