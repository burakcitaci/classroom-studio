# Graph Report - classroom-studio  (2026-12-31)

## Corpus Check
- 268 files · ~185,752 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2682 nodes · 7043 edges · 128 communities (74 shown, 54 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 456 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `14047451`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DocumentContextInput
- WorkspaceStore
- GradingController
- workspace-store.ts
- package.json
- DataTable
- Documented Teacher Workflow
- ClassroomsService
- PostgresDatabase
- assessment-validation.ts
- StudioController
- hlm.ts
- PostgresClassrooms
- classrooms-page.ts
- PostgresGenerationJobs
- api/src/main.ts
- verify Configuration
- DocumentFiling
- compilerOptions
- nx.json Configuration
- Job
- postgres-document-types.ts
- ref_node_crypto
- postgres
- check
- ClassMaterialInput
- app.module.ts
- scripts Configuration
- 3. Implement in order
- assessment-validation.ts
- assessments-page.ts
- zod
- classrooms.ts
- AssessmentEditor
- ollama-adapters.test.mjs
- api.test.mjs
- GradingStore
- Settings
- .flush
- documents.controller.ts
- ClassLibraryPanel
- dependencies
- .constructor
- QuestionCard
- DocumentsApi
- grading.test.mjs
- studio-backup.mjs
- GradingPanel
- classrooms-api.ts
- DocumentsService
- CreateDocument
- SourceMaterials
- ClassroomsPage
- .run
- SourcesService
- retrieval.ts
- Settings
- ollama-generator.ts
- SourcesController
- TeacherAuthController
- Notifications
- .prettierrc.json
- .change
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- DocumentsController
- AssessmentBrief
- Scope
- smoke-ollama.mjs
- extract-text.ts
- .change
- assessment-export.ts
- AuditController
- assessment-editor.ts
- Settings
- Classroom
- AuditDetailSheet
- .enqueue
- Revision
- ProviderError
- GenerationWorker
- AuditPage
- StudioStore
- DocumentHeader
- TeacherLibraryPage
- generation-sources.ts
- postgres-database.ts
- DocumentTypesManager
- LessonInput
- DocumentTypesController
- audit.ts
- App
- grading.module.ts
- Notifications
- app.ts
- exports.controller.ts
- grading.service.ts
- compare-versions.ts
- GenerationAudit
- exam-grading-implementation-plan.md
- build.mjs
- @angular/core
- .one
- grading.service.ts
- VersionComparison
- .read
- GenerationApi
- workspace-layout.browser.mjs
- postgres-teacher-auth.ts
- policy.ts
- Question
- Classroom Studio design system
- TeacherAuthPage
- src/index.ts
- postgres-audit-records.ts
- ReadinessIssue
- AuditApi
- StudioToaster
- examStudentInstructions
- fflate

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 154 edges
2. `check()` - 61 edges
3. `@angular/core` - 57 edges
4. `Job` - 51 edges
5. `ui()` - 51 edges
6. `StudioStore` - 50 edges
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

## Communities (128 total, 54 thin omitted)

### Community 0 - "DocumentContextInput"
Cohesion: 0.19
Nodes (3): DocumentWorkspace, DocumentContextInput, StudioDocument

### Community 3 - "workspace-store.ts"
Cohesion: 0.09
Nodes (11): Submissions, generationAuditTitle, DocumentTabs, DocumentWorkspace, Copy, LibrarySection, ReviewMode, documentTabs (+3 more)

### Community 4 - "package.json"
Cohesion: 0.07
Nodes (41): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+33 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "ClassroomsService"
Cohesion: 0.13
Nodes (3): ClassroomRepository, ClassroomsService, Classroom

### Community 9 - "assessment-validation.ts"
Cohesion: 0.18
Nodes (18): assessmentDraftRequest(), formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount(), abiturTaskSlots() (+10 more)

### Community 10 - "StudioController"
Cohesion: 0.13
Nodes (5): geminiSetup, sampleSchema, StudioController, StudioModels, 5. Finish composition and enforce dependencies

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "PostgresClassrooms"
Cohesion: 0.10
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 13 - "classrooms-page.ts"
Cohesion: 0.12
Nodes (16): ApiError, RequestOptions, StudioApi, ClassDocuments, emptyClass, example, Form, CurriculumChunk (+8 more)

### Community 14 - "PostgresGenerationJobs"
Cohesion: 0.15
Nodes (3): jobFromRow(), PostgresGenerationJobs, decode()

### Community 15 - "api/src/main.ts"
Cohesion: 0.07
Nodes (23): AppModule, sessionToken(), generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger (+15 more)

### Community 16 - "verify Configuration"
Cohesion: 0.09
Nodes (21): NX_DAEMON, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, jobs, verify, name, on (+13 more)

### Community 18 - "compilerOptions"
Cohesion: 0.06
Nodes (29): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, noEmitOnError, outDir, rootDir (+21 more)

### Community 19 - "nx.json Configuration"
Cohesion: 0.17
Nodes (11): analytics, cache, defaultBase, cache, neverConnectToCloud, $schema, targetDefaults, build (+3 more)

### Community 20 - "Job"
Cohesion: 0.10
Nodes (13): GenerationInput, GenerationJob, GenerationJobs, JobClaim, addUsage(), reviewDraft(), reviewPass(), briefLimits() (+5 more)

### Community 21 - "postgres-document-types.ts"
Cohesion: 0.13
Nodes (14): cited(), CurriculumChunk, levels, suggestCurriculum(), DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row (+6 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 25 - "ClassMaterialInput"
Cohesion: 0.14
Nodes (3): ClassLibrary, ClassLibraryController, LibraryClassrooms

### Community 26 - "app.module.ts"
Cohesion: 0.16
Nodes (11): AuditModule, StudioConfigModule, StudioConfig, DocumentsModule, ExportsModule, GenerationModule, ConfiguredGemini, GENERATOR (+3 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "3. Implement in order"
Cohesion: 0.15
Nodes (13): 0 · Prepare the branch, 1. Start with this acceptance test, 2. Boundaries in the current code, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 4. Release checks for grading quality and privacy (+5 more)

### Community 29 - "assessment-validation.ts"
Cohesion: 0.19
Nodes (20): addressesTopic(), genericTitleWords, sourceCoverageIssues(), titleTopics(), words(), copiesTeacherGuidance(), draftIssue(), InvalidAssessmentError (+12 more)

### Community 30 - "assessments-page.ts"
Cohesion: 0.15
Nodes (13): isAssessment(), DocumentExport, BulkDelete, RemoteTablePage, SortDirection, TableColumn, TableMenuAction, TablePageRequest (+5 more)

### Community 31 - "zod"
Cohesion: 0.14
Nodes (17): suggestionSchema, updateSchema, enqueueSchema, Params, PrivateResponse, editSchema, uploadSchema, MAX_UPLOAD (+9 more)

### Community 32 - "classrooms.ts"
Cohesion: 0.11
Nodes (21): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+13 more)

### Community 37 - "api.test.mjs"
Cohesion: 0.17
Nodes (14): docx, client, start(), terminalJob(), apiClient(), authenticate(), json(), send() (+6 more)

### Community 38 - "GradingStore"
Cohesion: 0.08
Nodes (3): GradingApi, GradingStore, Paper

### Community 39 - "Settings"
Cohesion: 0.14
Nodes (8): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentTypes, ClassLibrary, countWordingChanges(), readinessIssues(), Settings

### Community 43 - "documents.controller.ts"
Cohesion: 0.14
Nodes (13): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+5 more)

### Community 44 - "ClassLibraryPanel"
Cohesion: 0.13
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 45 - "dependencies"
Cohesion: 0.05
Nodes (39): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+31 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "classrooms-api.ts"
Cohesion: 0.07
Nodes (4): ClassStudents, ClassroomsApi, PaperStudent, Student

### Community 53 - "DocumentsService"
Cohesion: 0.16
Nodes (4): DocumentChanges, DocumentsService, DocumentSearch, DocumentActivity

### Community 56 - "ClassroomsPage"
Cohesion: 0.05
Nodes (4): AssessmentsPage, ClassroomsPage, DocumentsPage, DocumentSummary

### Community 58 - "SourcesService"
Cohesion: 0.09
Nodes (8): Chunk, SourceRow, SourceCommandStorage, Upload, SourcesService, PendingFile, Review findings, ClassMaterialInput

### Community 59 - "retrieval.ts"
Cohesion: 0.06
Nodes (31): countResponse, deleteResponse, embeddingResponse, hitsResponse, QdrantIndex, closeText(), cosine(), DemoIndex (+23 more)

### Community 60 - "Settings"
Cohesion: 0.13
Nodes (4): contextView(), PostgresDocuments, encode(), now()

### Community 61 - "ollama-generator.ts"
Cohesion: 0.10
Nodes (23): ModelAssessment, modelAssessmentSchema, modelQuestion, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization (+15 more)

### Community 63 - "TeacherAuthController"
Cohesion: 0.15
Nodes (3): PostgresTeacherAuth, scrypt, TeacherAuthController

### Community 64 - "Notifications"
Cohesion: 0.19
Nodes (3): GenerationTracker, isActive(), JobSummary

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 70 - "Scope"
Cohesion: 0.17
Nodes (9): ListRecord, RecordData, Scope, PostgresGradingStore, NewPaper, PaperHeader, PaperIdentity, PaperReview (+1 more)

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 72 - "extract-text.ts"
Cohesion: 0.14
Nodes (17): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), normalize() (+9 more)

### Community 74 - "assessment-export.ts"
Cohesion: 0.25
Nodes (12): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+4 more)

### Community 76 - "assessment-editor.ts"
Cohesion: 0.15
Nodes (20): Section, evidenceFor(), Section, AfbLevel, operators, questionOperator(), stateNames, GenerationControls (+12 more)

### Community 81 - "Revision"
Cohesion: 0.18
Nodes (3): RevisionRow, VersionHistory, Revision

### Community 82 - "ProviderError"
Cohesion: 0.08
Nodes (31): ProviderError, assessmentDraftInstructions, assessmentRevisionInstructions, pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), simplerWordingInstructions, simplerWordingSchema (+23 more)

### Community 83 - "GenerationWorker"
Cohesion: 0.15
Nodes (3): GenerationWorker, BackgroundQueue, SourceWorker

### Community 85 - "StudioStore"
Cohesion: 0.17
Nodes (11): ApplicationError, ClassroomsModule, ClassroomRow, DocumentTypesModule, PersistenceModule, ContextRow, DocumentRow, StudioStore (+3 more)

### Community 88 - "generation-sources.ts"
Cohesion: 0.24
Nodes (9): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), chunksForSource(), sourceText(), SourceRequest (+1 more)

### Community 89 - "postgres-database.ts"
Cohesion: 0.17
Nodes (11): JobRow, migrationFiles(), 0. Establish the baseline, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters, Backend Clean Architecture execution plan (+3 more)

### Community 90 - "DocumentTypesManager"
Cohesion: 0.11
Nodes (3): DocumentTypesManager, DocumentTypesStore, DocumentType

### Community 93 - "audit.ts"
Cohesion: 0.33
Nodes (5): AuditReviewPass, auditSearchSchema, auditSorts, AuditStage, auditStages

### Community 96 - "grading.module.ts"
Cohesion: 0.21
Nodes (5): GradingModule, GRADING_PROVIDER, extractFile(), LocalSourceFiles, readSubmission()

### Community 98 - "app.ts"
Cohesion: 0.13
Nodes (21): TeacherProfile, initializeLocale(), InterfaceLocale, interfaceLocale, rememberLocale(), requested, labels, ui() (+13 more)

### Community 99 - "exports.controller.ts"
Cohesion: 0.22
Nodes (6): ExportData, ExportDocument, StudentMaterial, copySchema, ExportsController, formatSchema

### Community 100 - "grading.service.ts"
Cohesion: 0.20
Nodes (8): checkMapping(), conflict(), empty(), GradingService, GradingStore, requireValid(), rubric(), validateReview()

### Community 101 - "compare-versions.ts"
Cohesion: 0.32
Nodes (6): compare(), settings(), fields, locate(), Located, orderAmongShared()

### Community 104 - "exam-grading-implementation-plan.md"
Cohesion: 0.15
Nodes (5): ApplicationErrorFilter, statusByKind, logger, retryDelays, @nestjs/core

### Community 105 - "build.mjs"
Cohesion: 0.18
Nodes (10): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+2 more)

### Community 106 - "@angular/core"
Cohesion: 0.17
Nodes (13): AssessmentProgress, StudentRow, studentCopy, gradingCopy, PaperRow, approvedVersions(), finalizedScores(), HlmButton (+5 more)

### Community 108 - "grading.service.ts"
Cohesion: 0.11
Nodes (20): Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 1 · Define the grading contract and deterministic rules, 5 · Add a narrow, local grading provider, answers (+12 more)

### Community 109 - "VersionComparison"
Cohesion: 0.32
Nodes (3): Side, VersionComparison, describe()

### Community 111 - "GenerationApi"
Cohesion: 0.12
Nodes (8): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Responsibilities and dependencies, Testing and quality gates, Working in this repository, GenerationApi

### Community 113 - "postgres-teacher-auth.ts"
Cohesion: 0.21
Nodes (7): loginSchema, registerSchema, Teacher, TeacherAuthModule, berlinSchools, countries, federalStates

### Community 114 - "policy.ts"
Cohesion: 0.27
Nodes (7): Change, paperHeader(), aiScores(), mapAnswers(), score(), Criterion, gradeFromPoints()

### Community 118 - "Classroom Studio design system"
Cohesion: 0.33
Nodes (6): Classroom Studio design system, Foundation, Frontend checks, Page layout and tables, Shared Angular components, Status and feedback

### Community 120 - "src/index.ts"
Cohesion: 0.08
Nodes (29): applyQuestionPreview(), Brief, briefSchema, examQualityCheck(), singleTaskReference(), topicTextLimit, warningLengthLimit, warningTaskNumber() (+21 more)

### Community 121 - "postgres-audit-records.ts"
Cohesion: 0.23
Nodes (8): AuditRecords, AuditService, AuditResult, AuditRow, orderBy, PostgresAuditRecords, AuditPage, AuditSearch

### Community 129 - "fflate"
Cohesion: 0.33
Nodes (4): fflate@0.8.3, engines, node, fflate

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 802 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **54 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `DocumentContextInput`, `workspace-store.ts`, `classrooms-page.ts`, `Job`, `assessments-page.ts`, `.saveQuestion`, `.publish`, `Settings`, `.flush`, `Notifications`, `.change`, `.change`, `assessment-editor.ts`, `Revision`, `app.ts`, `@angular/core`, `GenerationApi`, `Question`, `src/index.ts`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.04251700680272109 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `GradingController`, `StudioController`, `ClassMaterialInput`, `zod`, `classrooms.ts`, `documents.controller.ts`, `SourcesController`, `TeacherAuthController`, `DocumentsController`, `AuditController`, `.enqueue`, `DocumentTypesController`, `exports.controller.ts`, `.one`, `postgres-teacher-auth.ts`, `.export`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `workspace-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09259259259259259 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `classrooms-page.ts` to `workspace-store.ts`, `package.json`, `hlm.ts`, `assessments-page.ts`, `dependencies`, `assessment-editor.ts`, `app.ts`, `@angular/core`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06533776301218161 - nodes in this community are weakly interconnected._