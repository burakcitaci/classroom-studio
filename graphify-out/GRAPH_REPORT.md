# Graph Report - classroom-studio  (2026-12-30)

## Corpus Check
- 262 files · ~180,242 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2588 nodes · 6809 edges · 133 communities (70 shown, 63 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 435 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4367d742`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DocumentContextInput
- WorkspaceStore
- GradingController
- DocumentWorkspace
- package.json
- DataTable
- Documented Teacher Workflow
- ClassroomsService
- PostgresDatabase
- assessment-validation.ts
- StudioController
- hlm.ts
- PostgresClassrooms
- ClassroomsApi
- GenerationJobs
- api/src/main.ts
- verify Configuration
- DocumentFiling
- compilerOptions
- nx.json Configuration
- export-document.ts
- DocumentTypesManager
- ref_node_crypto
- postgres
- check
- ClassLibraryPanel
- app.module.ts
- scripts Configuration
- 3. Implement in order
- grading.service.ts
- exam-grading-implementation-plan.md
- classrooms.ts
- AssessmentEditor
- ollama-adapters.test.mjs
- api.test.mjs
- GradingStore
- generation.service.ts
- .flush
- uuid
- grading.ts
- dependencies
- ClassMaterialInput
- QuestionCard
- DocumentsApi
- studio-backup.mjs
- GradingPanel
- AuditDetailSheet
- studio-store.ts
- CreateDocument
- SourceMaterials
- ClassroomsPage
- .run
- .constructor
- retrieval.ts
- DocumentsPage
- telemetry.test.mjs
- SourcesController
- qdrant-index.ts
- GenerationTracker
- .prettierrc.json
- Source
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- DocumentsController
- AssessmentBrief
- Scope
- smoke-ollama.mjs
- audit.ts
- .change
- assessment-export.ts
- classrooms-page.ts
- ui
- Settings
- ClassroomInput
- GenerationAudit
- .enqueue
- exam-grading-implementation-plan.md
- ProviderError
- StudioStore
- AuditPage
- Responsibilities and dependencies
- DocumentHeader
- Revision
- generation.controller.ts
- postgres-classrooms.ts
- Settings
- ollama-generator.ts
- assessment-output-schema.ts
- App
- pg
- source-storage.ts
- src/index.ts
- workspace-store.ts
- package.json
- grading.service.ts
- compare-versions.ts
- postgres-audit-records.ts
- TeacherAuthController
- exam-grading-implementation-plan.md
- build.mjs
- @angular/core
- PostgresGradingStore
- ollama-grader.ts
- ClassStudents
- grading.module.ts
- PostgresTeacherAuth
- postgres-documents.ts
- postgres-teacher-auth.ts
- Notifications
- .generate
- VersionComparison
- Question
- TeacherAuthPage
- ReadinessIssue
- DocumentTabs
- GenerationControls
- submissionPdf
- examStudentInstructions
- scoringGuidance
- .replaceQuestion
- @angular/localize
- luxon@3.7.2
- @opentelemetry/api-logs
- @opentelemetry/sdk-node

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 154 edges
2. `check()` - 58 edges
3. `@angular/core` - 56 edges
4. `Job` - 51 edges
5. `ui()` - 51 edges
6. `StudioStore` - 48 edges
7. `AssessmentEditor` - 41 edges
8. `Settings` - 39 edges
9. `GradingPanel` - 39 edges
10. `Revision` - 38 edges

## Surprising Connections (you probably didn't know these)
- `2 · Persist grading separately from exam editing` --references--> `StudioStore`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/persistence/studio-store.ts
- `7 · Build the teacher workflow` --references--> `WorkspaceAutosave`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/web/src/app/features/workspace/workspace-autosave.ts
- `3. Separate classroom, source, and retrieval responsibilities` --references--> `BackgroundQueue`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/background-queue.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts
- `Responsibilities and dependencies` --references--> `PostgresDatabase`  [INFERRED]
  AGENTS.md → apps/api/src/persistence/postgres-database.ts

## Import Cycles
- None detected.

## Communities (133 total, 63 thin omitted)

### Community 0 - "DocumentContextInput"
Cohesion: 0.11
Nodes (11): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentWorkspace, Copy, ClassDocumentSelection, DocumentContextInput, countWordingChanges() (+3 more)

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (30): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+22 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "ClassroomsService"
Cohesion: 0.12
Nodes (3): ClassroomRepository, ClassroomsService, Classroom

### Community 9 - "assessment-validation.ts"
Cohesion: 0.12
Nodes (34): assessmentDraftRequest(), formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount(), abiturTaskSlots() (+26 more)

### Community 10 - "StudioController"
Cohesion: 0.13
Nodes (4): StudioController, StudioGemini, StudioModels, 5. Finish composition and enforce dependencies

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "PostgresClassrooms"
Cohesion: 0.10
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 14 - "GenerationJobs"
Cohesion: 0.13
Nodes (7): GenerationJob, GenerationJobs, GenerationObserver, GenerationService, recordModelRequest(), Job, ModelRequest

### Community 15 - "api/src/main.ts"
Cohesion: 0.08
Nodes (21): AppModule, sessionToken(), generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger (+13 more)

### Community 16 - "verify Configuration"
Cohesion: 0.09
Nodes (21): NX_DAEMON, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, jobs, verify, name, on (+13 more)

### Community 18 - "compilerOptions"
Cohesion: 0.06
Nodes (29): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, noEmitOnError, outDir, rootDir (+21 more)

### Community 19 - "nx.json Configuration"
Cohesion: 0.17
Nodes (11): analytics, cache, defaultBase, cache, neverConnectToCloud, $schema, targetDefaults, build (+3 more)

### Community 20 - "export-document.ts"
Cohesion: 0.32
Nodes (3): ExportData, ExportDocumentReader, StudentMaterial

### Community 21 - "DocumentTypesManager"
Cohesion: 0.06
Nodes (12): DocumentTypesController, DocumentTypeRepository, DocumentTypesService, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view() (+4 more)

### Community 22 - "ref_node_crypto"
Cohesion: 0.12
Nodes (3): @playwright/test, seedExam(), labels

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 26 - "app.module.ts"
Cohesion: 0.12
Nodes (14): AuditModule, TeacherAuthModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, GenerationModule (+6 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "3. Implement in order"
Cohesion: 0.15
Nodes (13): 0 · Prepare the branch, 1. Start with this acceptance test, 2. Boundaries in the current code, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 4. Release checks for grading quality and privacy (+5 more)

### Community 29 - "grading.service.ts"
Cohesion: 0.29
Nodes (6): aiScores(), mapAnswers(), score(), validateReview(), gradeFromPoints(), readinessIssues()

### Community 31 - "exam-grading-implementation-plan.md"
Cohesion: 0.24
Nodes (11): extractText(), MAX_TEXT, readEntry(), readZip(), wordText(), run(), MAX_UPLOAD, normalize() (+3 more)

### Community 32 - "classrooms.ts"
Cohesion: 0.14
Nodes (17): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+9 more)

### Community 37 - "api.test.mjs"
Cohesion: 0.13
Nodes (14): client, start(), terminalJob(), apiClient(), authenticate(), json(), send(), pdf() (+6 more)

### Community 38 - "GradingStore"
Cohesion: 0.08
Nodes (3): GradingApi, GradingStore, Paper

### Community 39 - "generation.service.ts"
Cohesion: 0.14
Nodes (21): ApplicationError, generationParameters(), generationPromptVersion(), PROMPT_VERSION, GenerationInput, GenerationContext, Generator, GenerationRequests (+13 more)

### Community 43 - "uuid"
Cohesion: 0.13
Nodes (4): AuditController, AuditService, auditSearchSchema, uuid

### Community 44 - "grading.ts"
Cohesion: 0.12
Nodes (16): Params, PrivateResponse, 1 · Define the grading contract and deterministic rules, answers, createPaperSchema, Criterion, Decision, edit (+8 more)

### Community 45 - "dependencies"
Cohesion: 0.06
Nodes (31): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/platform-browser@22.2.5, docx@9.15.3 (+23 more)

### Community 46 - "ClassMaterialInput"
Cohesion: 0.13
Nodes (5): ClassLibrary, LibraryClassrooms, PendingFile, ClassLibrary, ClassMaterialInput

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 53 - "studio-store.ts"
Cohesion: 0.09
Nodes (18): ExportDocument, ExportsController, ExportsModule, logger, migrationDirectory, migrationFiles(), Chunk, SourceRow (+10 more)

### Community 58 - ".constructor"
Cohesion: 0.13
Nodes (3): SourceCommandStorage, Upload, SourcesService

### Community 59 - "retrieval.ts"
Cohesion: 0.10
Nodes (25): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), chunksForSource(), sourceText(), SourceRequest (+17 more)

### Community 63 - "qdrant-index.ts"
Cohesion: 0.21
Nodes (7): countResponse, deleteResponse, embeddingResponse, hitsResponse, QdrantIndex, Hit, Passage

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 70 - "Scope"
Cohesion: 0.16
Nodes (10): Change, GradingStore, ListRecord, RecordData, paperHeader(), NewPaper, PaperHeader, PaperIdentity (+2 more)

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 72 - "audit.ts"
Cohesion: 0.19
Nodes (5): AuditApi, AuditReviewPass, auditSorts, AuditStage, auditStages

### Community 74 - "assessment-export.ts"
Cohesion: 0.33
Nodes (11): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+3 more)

### Community 75 - "classrooms-page.ts"
Cohesion: 0.08
Nodes (18): AssessmentsPage, isAssessment(), ClassDocuments, StudentRow, emptyClass, example, Form, DocumentExport (+10 more)

### Community 76 - "ui"
Cohesion: 0.21
Nodes (22): labels, ui(), Section, evidenceFor(), Section, stateNames, generationAuditTitle, HlmBadge (+14 more)

### Community 77 - "Settings"
Cohesion: 0.11
Nodes (3): DocumentChangeStore, VersionHistory, Revision

### Community 81 - "exam-grading-implementation-plan.md"
Cohesion: 0.10
Nodes (22): updateSchema, commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema (+14 more)

### Community 82 - "ProviderError"
Cohesion: 0.10
Nodes (21): ProviderError, ModelAssessment, defaultSampling, CloudReview, canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini() (+13 more)

### Community 83 - "StudioStore"
Cohesion: 0.21
Nodes (5): StudioStore, ClassLibraryController, uploadSchema, SourceProcessor, SourceWorker

### Community 85 - "Responsibilities and dependencies"
Cohesion: 0.15
Nodes (9): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Responsibilities and dependencies, Testing and quality gates, Working in this repository, DocumentChanges (+1 more)

### Community 87 - "Revision"
Cohesion: 0.14
Nodes (4): contextView(), PostgresDocuments, decode(), now()

### Community 88 - "generation.controller.ts"
Cohesion: 0.14
Nodes (6): enqueueSchema, GenerationWorker, BackgroundQueue, logger, retryDelays, generationSchema

### Community 89 - "postgres-classrooms.ts"
Cohesion: 0.20
Nodes (7): PositionedTopic, ClassroomRow, LessonRow, ClassTopic, Lesson, LessonInput, documentKind()

### Community 90 - "Settings"
Cohesion: 0.13
Nodes (4): JobClaim, jobFromRow(), PostgresGenerationJobs, encode()

### Community 92 - "ollama-generator.ts"
Cohesion: 0.21
Nodes (11): assessmentDraftInstructions, assessmentRevisionInstructions, pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), simplerWordingInstructions, simplerWordingSchema, simplifyWording() (+3 more)

### Community 93 - "assessment-output-schema.ts"
Cohesion: 0.15
Nodes (13): modelAssessmentSchema, modelQuestion, ModelQuestion, replacementQuestionSchema, addressesTopic(), genericTitleWords, sourceCoverageIssues(), titleTopics() (+5 more)

### Community 96 - "source-storage.ts"
Cohesion: 0.12
Nodes (8): ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage, SourceToCopy, SourceTransactions, LibraryMaterial, ClassMaterial

### Community 97 - "src/index.ts"
Cohesion: 0.05
Nodes (31): ApiError, RequestOptions, StudioApi, GenerationApi, Copy, LibrarySection, ReviewMode, abiturTaskExample (+23 more)

### Community 98 - "workspace-store.ts"
Cohesion: 0.09
Nodes (32): TeacherProfile, initializeLocale(), InterfaceLocale, interfaceLocale, rememberLocale(), requested, numberFormat, durationFormat (+24 more)

### Community 99 - "package.json"
Cohesion: 0.09
Nodes (21): clsx@2.1.1, reflect-metadata@0.2.2, tailwind-merge@3.7.0, tw-animate-css@1.4.0, postcss@^8.5.0, @tailwindcss/postcss@4.3.5, @types/multer@2.3.0, engines (+13 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.31
Nodes (7): checkMapping(), conflict(), empty(), GradingService, Scope, requireValid(), rubric()

### Community 101 - "compare-versions.ts"
Cohesion: 0.28
Nodes (7): compare(), settings(), fields, locate(), Located, orderAmongShared(), Side

### Community 102 - "postgres-audit-records.ts"
Cohesion: 0.24
Nodes (7): AuditRecords, AuditResult, AuditRow, orderBy, PostgresAuditRecords, AuditPage, AuditSearch

### Community 104 - "exam-grading-implementation-plan.md"
Cohesion: 0.12
Nodes (9): ApplicationErrorFilter, statusByKind, Classroom Studio design system, Foundation, Frontend checks, Page layout and tables, Shared Angular components, Status and feedback (+1 more)

### Community 105 - "build.mjs"
Cohesion: 0.18
Nodes (10): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+2 more)

### Community 106 - "@angular/core"
Cohesion: 0.11
Nodes (13): AfbLevel, operators, questionOperator(), AssessmentProgress, studentCopy, gradingCopy, PaperRow, approvedVersions() (+5 more)

### Community 108 - "ollama-grader.ts"
Cohesion: 0.25
Nodes (8): Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 5 · Add a narrow, local grading provider, GradingQuestion, Suggestion

### Community 109 - "ClassStudents"
Cohesion: 0.14
Nodes (3): ClassStudents, PaperStudent, Student

### Community 110 - "grading.module.ts"
Cohesion: 0.21
Nodes (5): GradingModule, GRADING_PROVIDER, extractFile(), LocalSourceFiles, readSubmission()

### Community 112 - "postgres-documents.ts"
Cohesion: 0.27
Nodes (6): ContextRow, DocumentRow, RevisionRow, DocumentPage, DocumentSearch, settingsSchema

### Community 113 - "postgres-teacher-auth.ts"
Cohesion: 0.31
Nodes (6): loginSchema, registerSchema, Teacher, berlinSchools, countries, federalStates

### Community 125 - "submissionPdf"
Cohesion: 0.67
Nodes (3): submissionPdf(), pdfjs-dist@5.4.296, pdfjs-dist

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 771 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **63 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `DocumentContextInput`, `grading.service.ts`, `.fail`, `generation.service.ts`, `.flush`, `GenerationTracker`, `Source`, `.change`, `classrooms-page.ts`, `ui`, `Settings`, `ProviderError`, `Responsibilities and dependencies`, `.saveQuestion`, `src/index.ts`, `workspace-store.ts`, `@angular/core`, `.generate`, `Question`?**
  _High betweenness centrality (0.093) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DocumentContextInput` be split into smaller, more focused modules?**
  _Cohesion score 0.10975609756097561 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `GradingController`, `StudioController`, `DocumentTypesManager`, `classrooms.ts`, `uuid`, `grading.ts`, `ClassMaterialInput`, `SourcesController`, `DocumentsController`, `.enqueue`, `exam-grading-implementation-plan.md`, `StudioStore`, `generation.controller.ts`, `PostgresTeacherAuth`, `postgres-teacher-auth.ts`, `.export`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.048625792811839326 - nodes in this community are weakly interconnected._
- **Why does `StudioStore` connect `StudioStore` to `PostgresDatabase`, `PostgresClassrooms`, `api/src/main.ts`, `DocumentTypesManager`, `app.module.ts`, `3. Implement in order`, `postgres-documents.ts`, `generation.service.ts`, `studio-store.ts`, `.run`, `Scope`, `Responsibilities and dependencies`, `Revision`, `generation.controller.ts`, `postgres-classrooms.ts`, `Settings`, `source-storage.ts`, `postgres-audit-records.ts`, `PostgresGradingStore`, `grading.module.ts`, `PostgresTeacherAuth`, `postgres-teacher-auth.ts`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06451612903225806 - nodes in this community are weakly interconnected._