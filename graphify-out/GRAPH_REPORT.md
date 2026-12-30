# Graph Report - classroom-studio  (2026-12-30)

## Corpus Check
- 251 files · ~172,962 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2492 nodes · 6576 edges · 115 communities (73 shown, 42 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 424 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2434e9a6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DocumentContextInput
- WorkspaceStore
- GradingController
- .run
- package.json
- DataTable
- Documented Teacher Workflow
- ClassroomsService
- documents.controller.ts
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
- ref_node_crypto
- postgres
- .create
- ClassLibraryPanel
- app.module.ts
- scripts Configuration
- 3. Implement in order
- grading.ts
- exam-grading-implementation-plan.md
- check
- AssessmentEditor
- Classroom Studio engineering guide
- ollama-adapters.test.mjs
- .publish
- ref_node_crypto
- GradingStore
- classrooms.ts
- .flush
- postgres-audit-records.ts
- grading.ts
- dependencies
- ClassMaterialInput
- QuestionCard
- DocumentsApi
- ClassroomInput
- studio-backup.mjs
- GradingPanel
- assessment-validation.ts
- api/src/main.ts
- CreateDocument
- SourceMaterials
- ClassroomsPage
- Revision
- .constructor
- App
- Notifications
- telemetry.test.mjs
- SourcesController
- source-storage.ts
- qdrant-index.ts
- .prettierrc.json
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- DocumentsController
- AssessmentBrief
- Scope
- smoke-ollama.mjs
- DocumentsPage
- .change
- assessment-export.ts
- classrooms-page.ts
- assessment-editor.ts
- .save
- zod
- DocumentsService
- .enqueue
- createLogger
- ollama-client.ts
- DocumentTypesManager
- AuditPage
- generation.service.ts
- DocumentHeader
- postgres-documents.ts
- class-students.ts
- ollama-generator.ts
- Settings
- SourceCommandStorage
- generation-sources.ts
- GenerationWorker
- Submissions
- GenerationApi
- assessment-source-coverage.ts
- src/index.ts
- workspace-store.ts
- examQualityCheck
- grading.service.ts
- compare-versions.ts
- question-operator.ts
- DocumentWorkspace
- Classroom Studio design system
- build.mjs
- grading-panel.ts
- local-source-files.ts
- generation-review.ts
- PaperIdentity
- .generate
- GenerationControls
- SourceFiles
- StudioTelemetry
- @angular/core

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 138 edges
2. `check()` - 55 edges
3. `@angular/core` - 55 edges
4. `Job` - 51 edges
5. `ui()` - 51 edges
6. `StudioStore` - 39 edges
7. `Settings` - 39 edges
8. `Revision` - 38 edges
9. `ClassroomsPage` - 38 edges
10. `AssessmentEditor` - 37 edges

## Surprising Connections (you probably didn't know these)
- `2 · Persist grading separately from exam editing` --references--> `StudioStore`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/persistence/studio-store.ts
- `5. Finish composition and enforce dependencies` --references--> `StudioController`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/studio.controller.ts
- `7 · Build the teacher workflow` --references--> `WorkspaceAutosave`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/web/src/app/features/workspace/workspace-autosave.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts
- `Responsibilities and dependencies` --references--> `WorkspaceStore`  [INFERRED]
  AGENTS.md → apps/web/src/app/features/workspace/workspace-store.ts

## Import Cycles
- None detected.

## Communities (115 total, 42 thin omitted)

### Community 3 - ".run"
Cohesion: 0.06
Nodes (7): ClassroomRow, classroomView(), LessonRow, lessonView(), PostgresClassrooms, PostgresSourceStorage, LessonInput

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (43): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+35 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "ClassroomsService"
Cohesion: 0.10
Nodes (4): ClassroomRepository, ClassroomsService, Classroom, Lesson

### Community 8 - "documents.controller.ts"
Cohesion: 0.14
Nodes (13): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+5 more)

### Community 9 - "assessment-validation.ts"
Cohesion: 0.20
Nodes (17): assessmentDraftRequest(), formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount(), abiturTaskSlots() (+9 more)

### Community 10 - "StudioController"
Cohesion: 0.13
Nodes (4): geminiSetup, sampleSchema, StudioController, StudioModels

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "retrieval.ts"
Cohesion: 0.20
Nodes (15): closeText(), cosine(), DemoIndex, formatId(), isReferenceBoilerplate(), isTaskOnlyPassage(), keywordRank(), retrieve() (+7 more)

### Community 14 - "Job"
Cohesion: 0.09
Nodes (8): GenerationJobs, briefLimits(), GenerationObserver, GenerationService, recordModelRequest(), JobRow, GenerationAudit, Job

### Community 15 - "studio-telemetry.ts"
Cohesion: 0.13
Nodes (13): generationObserver, generationTracer, logger, requestLogger, requestTracer, sdkLogger, createTracer(), @opentelemetry/api@1.9.0 (+5 more)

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
Cohesion: 0.09
Nodes (9): DocumentTypesController, DocumentTypeRepository, DocumentTypesService, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view() (+1 more)

### Community 22 - "ref_node_crypto"
Cohesion: 0.13
Nodes (3): @playwright/test, seedExam(), labels

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - ".create"
Cohesion: 0.24
Nodes (3): DocumentClassrooms, DocumentMaterials, ClassLibrary

### Community 25 - "ClassLibraryPanel"
Cohesion: 0.18
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 26 - "app.module.ts"
Cohesion: 0.14
Nodes (17): AuditModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule, GenerationModule (+9 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "3. Implement in order"
Cohesion: 0.29
Nodes (7): 0 · Prepare the branch, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 6 · Queue AI requests and recover safely, 7 · Build the teacher workflow

### Community 29 - "grading.ts"
Cohesion: 0.17
Nodes (10): answers, createPaperSchema, Criterion, edit, paperHeaderSchema, paperIdentitySchema, reviewSchema, scaleSchema (+2 more)

### Community 31 - "exam-grading-implementation-plan.md"
Cohesion: 0.14
Nodes (15): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), pdf-parse@2.4.5 (+7 more)

### Community 33 - "AssessmentEditor"
Cohesion: 0.08
Nodes (4): AssessmentEditor, applyQuestionPreview(), Question, ReadinessIssue

### Community 34 - "Classroom Studio engineering guide"
Cohesion: 0.33
Nodes (6): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository

### Community 37 - "ref_node_crypto"
Cohesion: 0.13
Nodes (14): docx, client, start(), terminalJob(), apiClient(), json(), send(), pdf() (+6 more)

### Community 38 - "GradingStore"
Cohesion: 0.09
Nodes (3): GradingApi, GradingStore, Paper

### Community 39 - "classrooms.ts"
Cohesion: 0.15
Nodes (14): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+6 more)

### Community 43 - "postgres-audit-records.ts"
Cohesion: 0.09
Nodes (13): AuditController, AuditRecords, AuditService, AuditResult, orderBy, PostgresAuditRecords, AuditPage, AuditReviewPass (+5 more)

### Community 44 - "grading.ts"
Cohesion: 0.17
Nodes (14): Change, Grader, paperHeader(), asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 1 · Define the grading contract and deterministic rules (+6 more)

### Community 45 - "dependencies"
Cohesion: 0.06
Nodes (32): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+24 more)

### Community 46 - "ClassMaterialInput"
Cohesion: 0.11
Nodes (4): LibraryClassrooms, Upload, PendingFile, ClassMaterialInput

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "assessment-validation.ts"
Cohesion: 0.26
Nodes (15): copiesTeacherGuidance(), draftIssue(), InvalidAssessmentError, subjectGroup(), subjectLabels, validateAssessment(), citationId(), comparable() (+7 more)

### Community 53 - "api/src/main.ts"
Cohesion: 0.13
Nodes (11): AppModule, ExportDocument, copySchema, ExportsController, formatSchema, localOnly(), bootstrap(), logger (+3 more)

### Community 57 - "Revision"
Cohesion: 0.22
Nodes (3): RevisionRow, VersionHistory, Revision

### Community 60 - "Notifications"
Cohesion: 0.13
Nodes (5): Notifications, GenerationTracker, isActive(), JobSummary, summarizeJob()

### Community 63 - "source-storage.ts"
Cohesion: 0.13
Nodes (9): SourceProcessor, ExtractedText, PendingSource, SourceProcessingStorage, SourceToCopy, SourceTransactions, LibraryMaterial, ClassMaterial (+1 more)

### Community 64 - "qdrant-index.ts"
Cohesion: 0.21
Nodes (7): countResponse, deleteResponse, embeddingResponse, hitsResponse, QdrantIndex, Hit, Passage

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 69 - "AssessmentBrief"
Cohesion: 0.12
Nodes (3): AssessmentBrief, isLegacyGradingPrompt(), defaultInclusions

### Community 70 - "Scope"
Cohesion: 0.19
Nodes (8): ListRecord, RecordData, Scope, PostgresGradingStore, NewPaper, PaperHeader, PaperReview, PaperSummary

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.12
Nodes (13): logger, migrationDirectory, pg@^8.23.1, pg, api, directory, client, port (+5 more)

### Community 74 - "assessment-export.ts"
Cohesion: 0.18
Nodes (14): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+6 more)

### Community 75 - "classrooms-page.ts"
Cohesion: 0.10
Nodes (10): AssessmentsPage, ClassDocuments, emptyClass, example, Form, DocumentExport, downloadJson(), ClassroomDetail (+2 more)

### Community 76 - "assessment-editor.ts"
Cohesion: 0.21
Nodes (20): labels, ui(), Section, evidenceFor(), Section, numberFormat, generationAuditTitle, HlmBadge (+12 more)

### Community 78 - "zod"
Cohesion: 0.12
Nodes (17): updateSchema, enqueueSchema, Params, PrivateResponse, editSchema, ClassLibrary, ClassLibraryController, uploadSchema (+9 more)

### Community 79 - "DocumentsService"
Cohesion: 0.18
Nodes (3): Responsibilities and dependencies, DocumentChanges, DocumentsService

### Community 81 - "createLogger"
Cohesion: 0.19
Nodes (8): logger, logger, retryDelays, createLogger(), write(), severity, @opentelemetry/api-logs@0.222.0, @opentelemetry/api-logs

### Community 82 - "ollama-client.ts"
Cohesion: 0.12
Nodes (15): removeCopiedInstructions(), wordingInput(), defaultSampling, ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo (+7 more)

### Community 83 - "DocumentTypesManager"
Cohesion: 0.15
Nodes (3): DocumentTypesManager, DocumentTypesStore, DocumentType

### Community 84 - "AuditPage"
Cohesion: 0.08
Nodes (4): AuditRow, AuditDetailSheet, AuditPage, AuditRecord

### Community 85 - "generation.service.ts"
Cohesion: 0.08
Nodes (27): ApplicationError, ProviderError, DemoGenerator, simplifyWording(), generationParameters(), generationPromptVersion(), PROMPT_VERSION, Generator (+19 more)

### Community 87 - "postgres-documents.ts"
Cohesion: 0.11
Nodes (9): ContextRow, contextView(), DocumentRow, PostgresDocuments, decode(), now(), DocumentSearch, documentKind() (+1 more)

### Community 88 - "class-students.ts"
Cohesion: 0.09
Nodes (5): ClassStudents, StudentRow, ClassroomsApi, TableColumn, Student

### Community 89 - "ollama-generator.ts"
Cohesion: 0.21
Nodes (12): assessmentDraftInstructions, assessmentRevisionInstructions, pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), simplerWordingInstructions, simplerWordingSchema, FactPassage (+4 more)

### Community 90 - "Settings"
Cohesion: 0.13
Nodes (10): ExportData, GenerationInput, GenerationJob, JobClaim, jobFromRow(), PostgresGenerationJobs, encode(), Side (+2 more)

### Community 92 - "generation-sources.ts"
Cohesion: 0.24
Nodes (9): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), chunksForSource(), sourceText(), SourceRequest (+1 more)

### Community 93 - "GenerationWorker"
Cohesion: 0.11
Nodes (10): GenerationWorker, BackgroundQueue, migrationFiles(), 0. Establish the baseline, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters (+2 more)

### Community 96 - "assessment-source-coverage.ts"
Cohesion: 0.60
Nodes (5): addressesTopic(), genericTitleWords, sourceCoverageIssues(), titleTopics(), words()

### Community 97 - "src/index.ts"
Cohesion: 0.07
Nodes (43): CreateDocumentInput, isAssessment(), Copy, Copy, LibrarySection, ReviewMode, workspaceTabs, abiturTaskExample (+35 more)

### Community 98 - "workspace-store.ts"
Cohesion: 0.08
Nodes (31): initializeLocale(), InterfaceLocale, interfaceLocale, rememberLocale(), requested, durationFormat, numberFormat, TodayPage (+23 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.17
Nodes (11): checkMapping(), empty(), GradingService, GradingStore, aiScores(), mapAnswers(), requireValid(), rubric() (+3 more)

### Community 101 - "compare-versions.ts"
Cohesion: 0.17
Nodes (8): compare(), settings(), fields, locate(), Located, orderAmongShared(), VersionComparison, describe()

### Community 102 - "question-operator.ts"
Cohesion: 0.40
Nodes (3): AfbLevel, operators, questionOperator()

### Community 104 - "Classroom Studio design system"
Cohesion: 0.14
Nodes (12): Classroom Studio design system, Foundation, Frontend checks, Page layout and tables, Shared Angular components, Status and feedback, 1. Start with this acceptance test, 2. Boundaries in the current code (+4 more)

### Community 105 - "build.mjs"
Cohesion: 0.18
Nodes (10): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+2 more)

### Community 106 - "grading-panel.ts"
Cohesion: 0.19
Nodes (10): AssessmentProgress, studentCopy, gradingCopy, PaperRow, PaperStudent, approvedVersions(), finalizedScores(), DocumentContext (+2 more)

### Community 107 - "local-source-files.ts"
Cohesion: 0.28
Nodes (3): extractFile(), LocalSourceFiles, readSubmission()

### Community 108 - "generation-review.ts"
Cohesion: 0.14
Nodes (16): ModelAssessment, modelAssessmentSchema, modelQuestion, ModelQuestion, replacementQuestionSchema, ecosystem, localization, addUsage() (+8 more)

### Community 118 - "@angular/core"
Cohesion: 0.19
Nodes (5): ApiError, RequestOptions, StudioApi, AuditApi, @angular/core

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 737 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **42 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `.publish`, `.flush`, `Revision`, `Notifications`, `.change`, `.change`, `classrooms-page.ts`, `assessment-editor.ts`, `DocumentsService`, `Settings`, `src/index.ts`, `workspace-store.ts`, `grading-panel.ts`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.0507399577167019 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `GradingController`, `documents.controller.ts`, `StudioController`, `.export`, `DocumentTypesManager`, `classrooms.ts`, `postgres-audit-records.ts`, `ClassMaterialInput`, `api/src/main.ts`, `SourcesController`, `DocumentsController`, `zod`, `.enqueue`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `.run` be split into smaller, more focused modules?**
  _Cohesion score 0.06313497822931785 - nodes in this community are weakly interconnected._
- **Why does `Responsibilities and dependencies` connect `DocumentsService` to `WorkspaceStore`, `PostgresDatabase`, `Job`, `app.module.ts`, `Classroom Studio engineering guide`, `Notifications`, `source-storage.ts`, `.change`, `zod`, `.enqueue`, `postgres-documents.ts`, `Settings`, `GenerationWorker`, `GenerationApi`, `local-source-files.ts`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06161616161616162 - nodes in this community are weakly interconnected._