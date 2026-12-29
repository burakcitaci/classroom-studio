# Graph Report - classroom-studio  (2026-12-29)

## Corpus Check
- 249 files · ~170,076 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2457 nodes · 6492 edges · 115 communities (68 shown, 47 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 420 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `aba7bdbc`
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
- retrieval.ts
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
- .flush
- extract-text.ts
- grading.ts
- dependencies
- .upload
- GenerationContext
- DocumentsApi
- ui
- studio-backup.mjs
- GradingPanel
- AuditRecord
- api/src/main.ts
- CreateDocument
- TodayPage
- ClassroomsPage
- Revision
- ClassMaterialInput
- AuditController
- Notifications
- documents.controller.ts
- SourcesController
- VectorIndex
- SourcesService
- .prettierrc.json
- Source
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- check
- AssessmentBrief
- postgres-grading-store.ts
- smoke-ollama.mjs
- GenerationApi
- .change
- assessment-export.ts
- Source
- classrooms-page.ts
- DocumentsController
- Responsibilities and dependencies
- audit.module.ts
- assessment-source-coverage.ts
- ProviderError
- DocumentPage
- AuditPage
- evidenceFor
- DocumentHeader
- PostgresDocuments
- workspace-store.ts
- .save
- Settings
- src/index.ts
- grading.service.ts
- .create
- PostgresClassrooms
- ref_node_crypto
- brief.ts
- audit-page.ts
- data-table.ts
- grading.service.ts
- VersionComparison
- DocumentSummary
- telemetry.test.mjs
- ClassroomsService
- build.mjs
- grading-panel.ts
- App
- generation-sources.ts
- Classroom Studio engineering guide
- policy.ts
- DocumentWorkspace
- workspace-store.ts
- AuditApi

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 136 edges
2. `check()` - 54 edges
3. `@angular/core` - 54 edges
4. `ui()` - 50 edges
5. `Job` - 46 edges
6. `AssessmentEditor` - 45 edges
7. `StudioStore` - 39 edges
8. `Settings` - 39 edges
9. `Revision` - 38 edges
10. `ClassroomsPage` - 38 edges

## Surprising Connections (you probably didn't know these)
- `2 · Persist grading separately from exam editing` --references--> `StudioStore`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/persistence/studio-store.ts
- `7 · Build the teacher workflow` --references--> `WorkspaceAutosave`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/web/src/app/features/workspace/workspace-autosave.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts
- `Responsibilities and dependencies` --references--> `WorkspaceStore`  [INFERRED]
  AGENTS.md → apps/web/src/app/features/workspace/workspace-store.ts
- `Review findings` --references--> `DocumentsController`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/documents/documents.controller.ts

## Import Cycles
- None detected.

## Communities (115 total, 47 thin omitted)

### Community 0 - "StudioDocument"
Cohesion: 0.17
Nodes (3): DocumentWorkspace, DocumentContextInput, StudioDocument

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (43): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+35 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 8 - "postgres-audit-records.ts"
Cohesion: 0.17
Nodes (10): AuditResult, AuditRow, orderBy, AuditPage, AuditReviewPass, AuditSearch, auditSearchSchema, auditSorts (+2 more)

### Community 9 - "assessment-validation.ts"
Cohesion: 0.11
Nodes (34): assessmentDraftRequest(), formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount(), abiturTaskSlots() (+26 more)

### Community 10 - "StudioController"
Cohesion: 0.12
Nodes (6): geminiSetup, sampleSchema, StudioController, StudioGemini, StudioModels, 5. Finish composition and enforce dependencies

### Community 11 - "hlm.ts"
Cohesion: 0.10
Nodes (27): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+19 more)

### Community 12 - "retrieval.ts"
Cohesion: 0.05
Nodes (31): countResponse, deleteResponse, embeddingResponse, hitsResponse, QdrantIndex, closeText(), cosine(), DemoIndex (+23 more)

### Community 14 - "Job"
Cohesion: 0.13
Nodes (6): GenerationJobs, briefLimits(), GenerationObserver, GenerationService, applyQuestionPreview(), Job

### Community 15 - "studio-telemetry.ts"
Cohesion: 0.10
Nodes (14): generationObserver, generationTracer, logger, requestLogger, requestTracer, sdkLogger, StudioTelemetry, createTracer() (+6 more)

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
Cohesion: 0.06
Nodes (11): DocumentTypesController, DocumentTypeRepository, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view(), DocumentTypesManager (+3 more)

### Community 22 - "api.test.mjs"
Cohesion: 0.14
Nodes (14): docx@9.15.3, fflate@0.8.3, docx, fflate, client, start(), terminalJob(), apiClient() (+6 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "postgres-documents.ts"
Cohesion: 0.09
Nodes (14): ApplicationError, ExportDocument, ExportsController, ExportsModule, ApplicationErrorFilter, statusByKind, logger, migrationDirectory (+6 more)

### Community 25 - "ClassLibraryPanel"
Cohesion: 0.16
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 26 - "app.module.ts"
Cohesion: 0.13
Nodes (15): ClassroomsModule, StudioConfigModule, StudioConfig, DocumentsModule, GenerationModule, CloudReview, GradingModule, PersistenceModule (+7 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "3. Implement in order"
Cohesion: 0.15
Nodes (13): 0 · Prepare the branch, 1. Start with this acceptance test, 2. Boundaries in the current code, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 4. Release checks for grading quality and privacy (+5 more)

### Community 29 - "classrooms.ts"
Cohesion: 0.14
Nodes (16): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+8 more)

### Community 31 - "@nestjs/common"
Cohesion: 0.10
Nodes (22): updateSchema, DocumentTypesModule, DocumentTypesService, copySchema, formatSchema, enqueueSchema, Params, PrivateResponse (+14 more)

### Community 32 - "generation-provider.ts"
Cohesion: 0.09
Nodes (31): assessmentDraftInstructions, assessmentRevisionInstructions, ModelAssessment, modelAssessmentSchema, modelQuestion, ModelQuestion, replacementQuestionSchema, DemoGenerator (+23 more)

### Community 37 - "GenerationWorker"
Cohesion: 0.13
Nodes (8): GenerationWorker, BackgroundQueue, 0. Establish the baseline, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters, Execution sequence

### Community 38 - "GradingStore"
Cohesion: 0.09
Nodes (3): GradingApi, GradingStore, Paper

### Community 43 - "extract-text.ts"
Cohesion: 0.14
Nodes (17): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), normalize() (+9 more)

### Community 44 - "grading.ts"
Cohesion: 0.18
Nodes (9): answers, createPaperSchema, edit, paperHeaderSchema, paperIdentitySchema, reviewSchema, scaleSchema, studentSchema (+1 more)

### Community 45 - "dependencies"
Cohesion: 0.07
Nodes (29): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+21 more)

### Community 46 - ".upload"
Cohesion: 0.15
Nodes (4): Chunk, SourceRow, ClassLibraryController, Review findings

### Community 47 - "GenerationContext"
Cohesion: 0.21
Nodes (6): generationParameters(), GenerationContext, OllamaClient, OllamaGenerator, Evidence, Generation

### Community 49 - "ui"
Cohesion: 0.22
Nodes (12): labels, ui(), generationAuditTitle, HlmButton, HlmSheet, Icon, icons, TeacherDialog (+4 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 53 - "api/src/main.ts"
Cohesion: 0.13
Nodes (13): AppModule, localOnly(), bootstrap(), logger, logger, watchParentProcess(), logger, retryDelays (+5 more)

### Community 57 - "Revision"
Cohesion: 0.22
Nodes (3): RevisionRow, VersionHistory, Revision

### Community 58 - "ClassMaterialInput"
Cohesion: 0.22
Nodes (5): ClassLibrary, LibraryClassrooms, PendingFile, ClassLibrary, ClassMaterialInput

### Community 60 - "Notifications"
Cohesion: 0.11
Nodes (4): Notifications, GenerationAudit, GenerationTracker, JobSummary

### Community 61 - "documents.controller.ts"
Cohesion: 0.15
Nodes (12): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+4 more)

### Community 63 - "VectorIndex"
Cohesion: 0.11
Nodes (7): extractFile(), LocalSourceFiles, readSubmission(), VectorIndex, SourceProcessor, SourceFiles, SourceWorker

### Community 64 - "SourcesService"
Cohesion: 0.13
Nodes (3): SourceCommandStorage, Upload, SourcesService

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 70 - "postgres-grading-store.ts"
Cohesion: 0.18
Nodes (9): ListRecord, RecordData, Scope, PostgresGradingStore, NewPaper, PaperHeader, PaperIdentity, PaperReview (+1 more)

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 74 - "assessment-export.ts"
Cohesion: 0.21
Nodes (14): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+6 more)

### Community 76 - "classrooms-page.ts"
Cohesion: 0.31
Nodes (9): Section, GenerationControls, HlmCheckbox, HlmField, HlmInput, HlmNativeSelect, HlmRadio, HlmTextarea (+1 more)

### Community 79 - "Responsibilities and dependencies"
Cohesion: 0.18
Nodes (3): Responsibilities and dependencies, DocumentChanges, DocumentsService

### Community 81 - "assessment-source-coverage.ts"
Cohesion: 0.60
Nodes (5): addressesTopic(), genericTitleWords, sourceCoverageIssues(), titleTopics(), words()

### Community 82 - "ProviderError"
Cohesion: 0.12
Nodes (18): ProviderError, CreateDocumentInput, defaultSampling, modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, ChatRequest (+10 more)

### Community 87 - "PostgresDocuments"
Cohesion: 0.13
Nodes (4): contextView(), PostgresDocuments, decode(), now()

### Community 88 - "workspace-store.ts"
Cohesion: 0.08
Nodes (15): isAssessment(), ClassDocuments, ClassroomsApi, emptyClass, example, Form, DocumentExport, BulkDelete (+7 more)

### Community 90 - "Settings"
Cohesion: 0.09
Nodes (19): ExportData, GenerationInput, GenerationJob, JobClaim, DraftReview, jobFromRow(), JobRow, PostgresGenerationJobs (+11 more)

### Community 91 - "src/index.ts"
Cohesion: 0.10
Nodes (18): selectSources(), assessmentLimits, canRepairDraft(), defaultInclusions, DocumentActivity, evidenceSchema, GenerationReview, inclusionsSchema (+10 more)

### Community 92 - "grading.service.ts"
Cohesion: 0.17
Nodes (14): Change, Grader, paperHeader(), asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 1 · Define the grading contract and deterministic rules (+6 more)

### Community 94 - "PostgresClassrooms"
Cohesion: 0.10
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 96 - "ref_node_crypto"
Cohesion: 0.11
Nodes (5): @playwright/test, seedExam(), pdf(), ensureDocumentTypes(), labels

### Community 97 - "brief.ts"
Cohesion: 0.18
Nodes (11): abiturTaskExample, briefSchema, kinds, renumberTaskWarning(), singleTaskReference(), topicTextLimit, warningLengthLimit, warningTaskNumber() (+3 more)

### Community 98 - "audit-page.ts"
Cohesion: 0.17
Nodes (17): initializeLocale(), InterfaceLocale, interfaceLocale, requested, numberFormat, durationFormat, numberFormat, formatTimestamp() (+9 more)

### Community 99 - "data-table.ts"
Cohesion: 0.11
Nodes (12): ClassStudents, StudentRow, RemoteTablePage, SortDirection, TableColumn, TableMenuAction, TablePageRequest, TableRecord (+4 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.19
Nodes (8): checkMapping(), conflict(), empty(), GradingService, GradingStore, requireValid(), rubric(), validateReview()

### Community 103 - "telemetry.test.mjs"
Cohesion: 0.07
Nodes (3): eslint@10.14.0, eslint, pdfStream()

### Community 104 - "ClassroomsService"
Cohesion: 0.13
Nodes (6): ClassroomsService, ClassroomRow, LessonRow, Classroom, ClassroomInput, LessonInput

### Community 105 - "build.mjs"
Cohesion: 0.18
Nodes (10): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+2 more)

### Community 106 - "grading-panel.ts"
Cohesion: 0.13
Nodes (11): AssessmentProgress, studentCopy, gradingCopy, PaperRow, PaperStudent, approvedVersions(), finalizedScores(), Submissions (+3 more)

### Community 108 - "generation-sources.ts"
Cohesion: 0.27
Nodes (8): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), chunksForSource(), sourceText(), SourceRequest

### Community 109 - "Classroom Studio engineering guide"
Cohesion: 0.14
Nodes (12): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+4 more)

### Community 111 - "policy.ts"
Cohesion: 0.36
Nodes (5): aiScores(), mapAnswers(), score(), Criterion, gradeFromPoints()

### Community 118 - "workspace-store.ts"
Cohesion: 0.12
Nodes (11): ApiError, RequestOptions, StudioApi, Copy, DocumentTabs, Copy, LibrarySection, ReviewMode (+3 more)

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 716 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **47 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `StudioDocument`, `.publish`, `.flush`, `ui`, `Revision`, `Notifications`, `Source`, `.change`, `Source`, `classrooms-page.ts`, `Responsibilities and dependencies`, `ProviderError`, `workspace-store.ts`, `Settings`, `audit-page.ts`, `grading-panel.ts`, `workspace-store.ts`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.047474747474747475 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `GradingController`, `StudioController`, `.export`, `DocumentTypesManager`, `classrooms.ts`, `@nestjs/common`, `.enqueue`, `.upload`, `AuditController`, `documents.controller.ts`, `SourcesController`, `DocumentsController`, `audit.module.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `.run` be split into smaller, more focused modules?**
  _Cohesion score 0.1422924901185771 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `ui` to `package.json`, `hlm.ts`, `dependencies`, `classrooms-page.ts`, `workspace-store.ts`, `audit-page.ts`, `data-table.ts`, `grading-panel.ts`, `workspace-store.ts`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06161616161616162 - nodes in this community are weakly interconnected._