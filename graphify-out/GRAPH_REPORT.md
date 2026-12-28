# Graph Report - classroom-studio  (2026-12-28)

## Corpus Check
- 249 files · ~167,608 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2446 nodes · 6469 edges · 120 communities (72 shown, 48 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 418 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `59780e7a`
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
- SourceProcessingStorage
- assessment-validation.ts
- StudioController
- hlm.ts
- qdrant-index.ts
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
- postgres-documents.ts
- ClassLibraryPanel
- app.module.ts
- scripts Configuration
- Classroom Studio design system
- classrooms.ts
- ref_node_fs
- ollama-generator.ts
- AssessmentEditor
- .enqueue
- ollama-adapters.test.mjs
- GenerationWorker
- GradingStore
- DocumentTabs
- AI-assisted exam grading
- .flush
- extract-text.ts
- grading.ts
- dependencies
- classrooms-page.ts
- DocumentsApi
- app.ts
- studio-backup.mjs
- GradingPanel
- Notifications
- api/src/main.ts
- CreateDocument
- DocumentTypesManager
- ClassroomsPage
- Revision
- brief.ts
- SimplerWording
- GenerationTracker
- postgres-audit-records.ts
- SourcesController
- retrieval.ts
- SourcesService
- .prettierrc.json
- Source
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- check
- AssessmentBrief
- Scope
- smoke-ollama.mjs
- GenerationApi
- .change
- assessment-export.ts
- ClassMaterialInput
- classrooms-page.ts
- DocumentsController
- VersionComparison
- Responsibilities and dependencies
- SourceWorker
- StudioTelemetry
- ProviderError
- Settings
- AuditPage
- generation.service.ts
- DocumentHeader
- PostgresDocuments
- workspace-store.ts
- .save
- PostgresGenerationJobs
- src/index.ts
- grading.service.ts
- .create
- PostgresClassrooms
- assessment-output-schema.ts
- ref_node_crypto
- documents.controller.ts
- classrooms-page.ts
- DocumentsPage
- grading.service.ts
- documents.service.ts
- DocumentSummary
- telemetry.test.mjs
- LessonInput
- build.mjs
- grading-panel.ts
- App
- generation-sources.ts
- source-storage.ts
- SourceMaterials
- policy.ts
- VectorIndex
- ClassroomInput
- local-source-files.ts
- DocumentWorkspace
- .detail
- AuditApi

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 136 edges
2. `@angular/core` - 55 edges
3. `check()` - 54 edges
4. `ui()` - 50 edges
5. `Job` - 47 edges
6. `AssessmentEditor` - 47 edges
7. `StudioStore` - 39 edges
8. `Settings` - 39 edges
9. `Revision` - 38 edges
10. `ClassroomsPage` - 36 edges

## Surprising Connections (you probably didn't know these)
- `2 · Persist grading separately from exam editing` --references--> `StudioStore`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/persistence/studio-store.ts
- `3. Separate classroom, source, and retrieval responsibilities` --references--> `BackgroundQueue`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/background-queue.ts
- `7 · Build the teacher workflow` --references--> `WorkspaceAutosave`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/web/src/app/features/workspace/workspace-autosave.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts
- `Responsibilities and dependencies` --references--> `WorkspaceStore`  [INFERRED]
  AGENTS.md → apps/web/src/app/features/workspace/workspace-store.ts

## Import Cycles
- None detected.

## Communities (120 total, 48 thin omitted)

### Community 0 - "StudioDocument"
Cohesion: 0.20
Nodes (3): DocumentWorkspace, DocumentContextInput, StudioDocument

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (45): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+37 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "ClassroomsService"
Cohesion: 0.12
Nodes (3): ClassroomRepository, ClassroomsService, Classroom

### Community 9 - "assessment-validation.ts"
Cohesion: 0.13
Nodes (30): assessmentDraftRequest(), formatPatterns, taskInstruction(), modelAssessmentSchema, afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount() (+22 more)

### Community 10 - "StudioController"
Cohesion: 0.14
Nodes (4): StudioController, StudioGemini, StudioModels, 5. Finish composition and enforce dependencies

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "qdrant-index.ts"
Cohesion: 0.21
Nodes (7): countResponse, deleteResponse, embeddingResponse, hitsResponse, QdrantIndex, Hit, Passage

### Community 14 - "Job"
Cohesion: 0.14
Nodes (6): GenerationJob, GenerationJobs, briefLimits(), GenerationObserver, GenerationService, Job

### Community 15 - "studio-telemetry.ts"
Cohesion: 0.11
Nodes (15): generationObserver, generationTracer, logger, requestLogger, requestTracer, sdkLogger, createTracer(), express@^5.1.0 (+7 more)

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
Cohesion: 0.10
Nodes (9): DocumentTypesController, DocumentTypeRepository, DocumentTypesService, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view() (+1 more)

### Community 22 - "api.test.mjs"
Cohesion: 0.15
Nodes (14): docx@9.15.3, docx, client, start(), terminalJob(), apiClient(), json(), send() (+6 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "postgres-documents.ts"
Cohesion: 0.12
Nodes (11): ApplicationError, AuditService, ApplicationErrorFilter, statusByKind, ContextRow, DocumentRow, decode(), documentKind() (+3 more)

### Community 25 - "ClassLibraryPanel"
Cohesion: 0.16
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 26 - "app.module.ts"
Cohesion: 0.11
Nodes (18): AuditModule, ClassroomsModule, ClassroomRow, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule (+10 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "Classroom Studio design system"
Cohesion: 0.33
Nodes (6): Classroom Studio design system, Foundation, Frontend checks, Page layout and tables, Shared Angular components, Status and feedback

### Community 29 - "classrooms.ts"
Cohesion: 0.15
Nodes (16): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+8 more)

### Community 30 - "ref_node_fs"
Cohesion: 0.08
Nodes (18): ExportDocument, ExportsController, JobRow, logger, migrationDirectory, migrationFiles(), Chunk, SourceRow (+10 more)

### Community 32 - "ollama-generator.ts"
Cohesion: 0.12
Nodes (22): assessmentDraftInstructions, assessmentRevisionInstructions, ModelAssessment, removeCopiedInstructions(), pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), wordingInput() (+14 more)

### Community 37 - "GenerationWorker"
Cohesion: 0.18
Nodes (4): GenerationWorker, BackgroundQueue, logger, retryDelays

### Community 38 - "GradingStore"
Cohesion: 0.09
Nodes (3): GradingApi, GradingStore, Paper

### Community 40 - "AI-assisted exam grading"
Cohesion: 0.15
Nodes (13): 0 · Prepare the branch, 1. Start with this acceptance test, 2. Boundaries in the current code, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 4. Release checks for grading quality and privacy (+5 more)

### Community 43 - "extract-text.ts"
Cohesion: 0.23
Nodes (11): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), normalize() (+3 more)

### Community 44 - "grading.ts"
Cohesion: 0.13
Nodes (16): ListRecord, RecordData, answers, createPaperSchema, Criterion, edit, NewPaper, PaperHeader (+8 more)

### Community 45 - "dependencies"
Cohesion: 0.05
Nodes (39): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+31 more)

### Community 47 - "classrooms-page.ts"
Cohesion: 0.09
Nodes (3): ClassStudents, ClassroomsApi, Student

### Community 49 - "app.ts"
Cohesion: 0.11
Nodes (23): initializeLocale(), InterfaceLocale, interfaceLocale, requested, numberFormat, durationFormat, numberFormat, TodayPage (+15 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 53 - "api/src/main.ts"
Cohesion: 0.13
Nodes (13): AppModule, localOnly(), bootstrap(), logger, logger, watchParentProcess(), createLogger(), write() (+5 more)

### Community 55 - "DocumentTypesManager"
Cohesion: 0.15
Nodes (3): DocumentTypesManager, DocumentTypesStore, DocumentType

### Community 57 - "Revision"
Cohesion: 0.16
Nodes (3): RevisionRow, VersionHistory, Revision

### Community 58 - "brief.ts"
Cohesion: 0.20
Nodes (10): abiturTaskExample, kinds, renumberTaskWarning(), singleTaskReference(), topicTextLimit, warningLengthLimit, warningTaskNumber(), documentTypeInputSchema (+2 more)

### Community 61 - "postgres-audit-records.ts"
Cohesion: 0.09
Nodes (12): AuditController, AuditRecords, AuditResult, orderBy, PostgresAuditRecords, AuditPage, AuditReviewPass, AuditSearch (+4 more)

### Community 63 - "retrieval.ts"
Cohesion: 0.19
Nodes (14): closeText(), cosine(), DemoIndex, formatId(), isReferenceBoilerplate(), isTaskOnlyPassage(), keywordRank(), RetrievalSource (+6 more)

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 70 - "Scope"
Cohesion: 0.12
Nodes (3): GradingStore, PostgresGradingStore, PaperIdentity

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 74 - "assessment-export.ts"
Cohesion: 0.19
Nodes (13): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+5 more)

### Community 75 - "ClassMaterialInput"
Cohesion: 0.20
Nodes (5): ClassLibrary, LibraryClassrooms, Upload, PendingFile, ClassMaterialInput

### Community 76 - "classrooms-page.ts"
Cohesion: 0.23
Nodes (15): labels, ui(), Section, evidenceFor(), GenerationControls, HlmBadge, HlmCard, HlmCheckbox (+7 more)

### Community 79 - "Responsibilities and dependencies"
Cohesion: 0.20
Nodes (9): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Responsibilities and dependencies, Testing and quality gates, Working in this repository, DocumentChanges (+1 more)

### Community 82 - "ProviderError"
Cohesion: 0.21
Nodes (11): ProviderError, defaultSampling, ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo, OllamaClient (+3 more)

### Community 83 - "Settings"
Cohesion: 0.18
Nodes (11): ExportData, GenerationInput, compare(), settings(), fields, locate(), Located, orderAmongShared() (+3 more)

### Community 84 - "AuditPage"
Cohesion: 0.08
Nodes (4): AuditRow, AuditDetailSheet, AuditPage, AuditRecord

### Community 85 - "generation.service.ts"
Cohesion: 0.14
Nodes (14): generationParameters(), generationPromptVersion(), PROMPT_VERSION, GenerationRequests, ReviewResponse, CloudReview, canReviewWithGemini(), modelEndpoint() (+6 more)

### Community 87 - "PostgresDocuments"
Cohesion: 0.15
Nodes (3): contextView(), PostgresDocuments, now()

### Community 88 - "workspace-store.ts"
Cohesion: 0.15
Nodes (13): ApiError, RequestOptions, StudioApi, isAssessment(), DocumentExport, Copy, Copy, LibrarySection (+5 more)

### Community 90 - "PostgresGenerationJobs"
Cohesion: 0.14
Nodes (4): JobClaim, jobFromRow(), PostgresGenerationJobs, encode()

### Community 91 - "src/index.ts"
Cohesion: 0.10
Nodes (18): applyQuestionPreview(), briefSchema, assessmentLimits, countWordingChanges(), defaultInclusions, evidenceSchema, GenerationReview, inclusionsSchema (+10 more)

### Community 92 - "grading.service.ts"
Cohesion: 0.15
Nodes (14): Change, Grader, paperHeader(), asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 1 · Define the grading contract and deterministic rules (+6 more)

### Community 93 - ".create"
Cohesion: 0.24
Nodes (3): DocumentClassrooms, DocumentMaterials, ClassLibrary

### Community 94 - "PostgresClassrooms"
Cohesion: 0.13
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 95 - "assessment-output-schema.ts"
Cohesion: 0.13
Nodes (13): modelQuestion, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization, demoWording(), simplerWordingInstructions (+5 more)

### Community 96 - "ref_node_crypto"
Cohesion: 0.10
Nodes (4): @playwright/test, seedExam(), ensureDocumentTypes(), labels

### Community 97 - "documents.controller.ts"
Cohesion: 0.08
Nodes (28): updateSchema, commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema (+20 more)

### Community 98 - "classrooms-page.ts"
Cohesion: 0.12
Nodes (19): ClassDocuments, StudentRow, emptyClass, example, Form, BulkDelete, RemoteTablePage, SortDirection (+11 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.31
Nodes (7): checkMapping(), conflict(), empty(), GradingService, Scope, requireValid(), rubric()

### Community 101 - "documents.service.ts"
Cohesion: 0.21
Nodes (5): CreateDocumentInput, ClassDocumentSelection, DocumentPage, DocumentSearch, DocumentActivity

### Community 104 - "LessonInput"
Cohesion: 0.27
Nodes (3): LessonRow, Lesson, LessonInput

### Community 105 - "build.mjs"
Cohesion: 0.20
Nodes (8): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program

### Community 106 - "grading-panel.ts"
Cohesion: 0.13
Nodes (11): AssessmentProgress, studentCopy, gradingCopy, PaperRow, PaperStudent, approvedVersions(), finalizedScores(), Submissions (+3 more)

### Community 108 - "generation-sources.ts"
Cohesion: 0.27
Nodes (8): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), chunksForSource(), sourceText(), SourceRequest

### Community 109 - "source-storage.ts"
Cohesion: 0.33
Nodes (6): ExtractedText, PendingSource, SourceToCopy, SourceTransactions, LibraryMaterial, ClassMaterial

### Community 111 - "policy.ts"
Cohesion: 0.33
Nodes (6): aiScores(), mapAnswers(), score(), validateReview(), gradeFromPoints(), readinessIssues()

### Community 112 - "VectorIndex"
Cohesion: 0.22
Nodes (3): VectorIndex, SourceFiles, Target dependencies

### Community 114 - "local-source-files.ts"
Cohesion: 0.32
Nodes (3): extractFile(), LocalSourceFiles, readSubmission()

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 710 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `StudioDocument`, `.publish`, `.flush`, `app.ts`, `Revision`, `GenerationTracker`, `Source`, `.change`, `classrooms-page.ts`, `Responsibilities and dependencies`, `Settings`, `generation.service.ts`, `workspace-store.ts`, `classrooms-page.ts`, `grading-panel.ts`, `policy.ts`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.048625792811839326 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `workspace-store.ts` to `package.json`, `hlm.ts`, `dependencies`, `app.ts`, `classrooms-page.ts`, `classrooms-page.ts`, `grading-panel.ts`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Should `.run` be split into smaller, more focused modules?**
  _Cohesion score 0.10344827586206896 - nodes in this community are weakly interconnected._
- **Why does `GradingPanel` connect `GradingPanel` to `classrooms-page.ts`, `grading-panel.ts`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05920444033302498 - nodes in this community are weakly interconnected._