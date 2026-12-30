# Graph Report - classroom-studio  (2026-12-30)

## Corpus Check
- 251 files · ~175,529 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2530 nodes · 6653 edges · 105 communities (67 shown, 38 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 424 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9a52500d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DocumentContextInput
- WorkspaceStore
- GradingController
- classrooms-page.ts
- package.json
- DataTable
- Documented Teacher Workflow
- ClassroomsService
- PostgresDatabase
- assessment-validation.ts
- StudioController
- hlm.ts
- .run
- ClassroomsApi
- GenerationJobs
- api/src/main.ts
- verify Configuration
- DocumentFiling
- compilerOptions
- nx.json Configuration
- .export
- DocumentTypesManager
- ref_node_crypto
- postgres
- check
- ClassLibraryPanel
- app.module.ts
- scripts Configuration
- 3. Implement in order
- grading.service.ts
- .transaction
- exam-grading-implementation-plan.md
- classrooms.ts
- AssessmentEditor
- brief.ts
- ollama-adapters.test.mjs
- api.test.mjs
- GradingStore
- generation.service.ts
- background-queues.test.mjs
- .flush
- src/application-error.ts
- grading.ts
- dependencies
- ClassMaterialInput
- QuestionCard
- DocumentsApi
- grading.test.mjs
- studio-backup.mjs
- GradingPanel
- DocumentTypesManager
- Generator
- CreateDocument
- SourceMaterials
- ClassroomsPage
- Brief
- .constructor
- retrieval.ts
- GenerationApi
- telemetry.test.mjs
- SourcesController
- qdrant-index.ts
- Notifications
- .prettierrc.json
- Source
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- DocumentsController
- AssessmentBrief
- Scope
- smoke-ollama.mjs
- @angular/core
- .change
- assessment-export.ts
- classrooms-page.ts
- ui
- Revision
- ClassroomInput
- GenerationAudit
- .enqueue
- exam-grading-implementation-plan.md
- ModelAssessment
- http/application-error.ts
- AuditPage
- prepareGenerationSources
- DocumentHeader
- postgres-documents.ts
- generation.controller.ts
- postgres-classrooms.ts
- Settings
- GradingApi
- assessment-validation.ts
- App
- pg
- source-storage.ts
- src/index.ts
- audit-page.ts
- engines
- grading.service.ts
- compare-versions.ts
- Classroom Studio design system
- build.mjs
- @angular/core

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 154 edges
2. `check()` - 55 edges
3. `@angular/core` - 55 edges
4. `Job` - 51 edges
5. `ui()` - 51 edges
6. `AssessmentEditor` - 41 edges
7. `GradingPanel` - 40 edges
8. `StudioStore` - 39 edges
9. `Settings` - 39 edges
10. `Revision` - 38 edges

## Surprising Connections (you probably didn't know these)
- `2 · Persist grading separately from exam editing` --references--> `StudioStore`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/persistence/studio-store.ts
- `Review findings` --references--> `Chunk`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/postgres-sources.ts
- `7 · Build the teacher workflow` --references--> `WorkspaceAutosave`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/web/src/app/features/workspace/workspace-autosave.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts
- `Responsibilities and dependencies` --references--> `WorkspaceStore`  [INFERRED]
  AGENTS.md → apps/web/src/app/features/workspace/workspace-store.ts

## Import Cycles
- None detected.

## Communities (105 total, 38 thin omitted)

### Community 0 - "DocumentContextInput"
Cohesion: 0.10
Nodes (10): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentWorkspace, ClassDocumentSelection, ClassLibrary, DocumentContextInput, documentKind() (+2 more)

### Community 3 - "classrooms-page.ts"
Cohesion: 0.13
Nodes (12): DocumentTabs, DocumentWorkspace, documentTabs, workspaceTabs, HlmButton, HlmSheet, Icon, IconName (+4 more)

### Community 4 - "package.json"
Cohesion: 0.07
Nodes (41): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+33 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "ClassroomsService"
Cohesion: 0.12
Nodes (4): ClassroomRepository, ClassroomsService, Classroom, ClassroomDetail

### Community 9 - "assessment-validation.ts"
Cohesion: 0.18
Nodes (19): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder() (+11 more)

### Community 10 - "StudioController"
Cohesion: 0.14
Nodes (3): StudioController, StudioModels, 5. Finish composition and enforce dependencies

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - ".run"
Cohesion: 0.07
Nodes (3): classroomView(), PostgresClassrooms, PostgresSourceStorage

### Community 14 - "GenerationJobs"
Cohesion: 0.12
Nodes (9): GenerationJob, GenerationJobs, briefLimits(), GenerationObserver, GenerationService, recordModelRequest(), JobRow, 4. Separate the generation workflow from its worker and adapters (+1 more)

### Community 15 - "api/src/main.ts"
Cohesion: 0.07
Nodes (23): AppModule, generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger, logger (+15 more)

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
Nodes (10): DocumentTypesController, DocumentTypesModule, DocumentTypeRepository, DocumentTypesService, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row (+2 more)

### Community 22 - "ref_node_crypto"
Cohesion: 0.13
Nodes (3): @playwright/test, seedExam(), labels

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 25 - "ClassLibraryPanel"
Cohesion: 0.16
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 26 - "app.module.ts"
Cohesion: 0.09
Nodes (21): AuditModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentsModule, ExportsModule, GenerationModule, CloudReview (+13 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "3. Implement in order"
Cohesion: 0.15
Nodes (13): 0 · Prepare the branch, 1. Start with this acceptance test, 2. Boundaries in the current code, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 4. Release checks for grading quality and privacy (+5 more)

### Community 29 - "grading.service.ts"
Cohesion: 0.30
Nodes (8): Change, paperHeader(), aiScores(), mapAnswers(), score(), validateReview(), gradeFromPoints(), readinessIssues()

### Community 31 - "exam-grading-implementation-plan.md"
Cohesion: 0.14
Nodes (18): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), MAX_UPLOAD (+10 more)

### Community 32 - "classrooms.ts"
Cohesion: 0.16
Nodes (15): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+7 more)

### Community 34 - "brief.ts"
Cohesion: 0.17
Nodes (10): abiturTaskExample, kinds, renumberTaskWarning(), singleTaskReference(), topicTextLimit, warningLengthLimit, warningTaskNumber(), documentTypeInputSchema (+2 more)

### Community 37 - "api.test.mjs"
Cohesion: 0.13
Nodes (13): docx@9.15.3, docx, client, start(), apiClient(), json(), send(), pdf() (+5 more)

### Community 39 - "generation.service.ts"
Cohesion: 0.09
Nodes (33): modelAssessmentSchema, modelQuestion, ModelQuestion, replacementQuestionSchema, ecosystem, localization, pastExamFactInstructions, pastExamFactSchema (+25 more)

### Community 43 - "src/application-error.ts"
Cohesion: 0.09
Nodes (13): ApplicationError, AuditController, AuditRecords, AuditService, AuditResult, AuditRow, orderBy, GenerationSource (+5 more)

### Community 44 - "grading.ts"
Cohesion: 0.09
Nodes (24): Params, PrivateResponse, Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 1 · Define the grading contract and deterministic rules (+16 more)

### Community 45 - "dependencies"
Cohesion: 0.05
Nodes (37): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+29 more)

### Community 46 - "ClassMaterialInput"
Cohesion: 0.12
Nodes (6): ClassLibrary, LibraryClassrooms, Upload, extensions, PendingFile, ClassMaterialInput

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "DocumentTypesManager"
Cohesion: 0.15
Nodes (3): DocumentTypesManager, DocumentTypesStore, DocumentType

### Community 53 - "Generator"
Cohesion: 0.09
Nodes (15): ExportDocument, ExportsController, DemoGenerator, Generator, migrationFiles(), ClassLibraryController, VectorIndex, 0. Establish the baseline (+7 more)

### Community 56 - "ClassroomsPage"
Cohesion: 0.05
Nodes (4): AssessmentsPage, ClassroomsPage, DocumentsPage, DocumentSummary

### Community 57 - "Brief"
Cohesion: 0.24
Nodes (7): ReviewResponse, canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, Brief

### Community 59 - "retrieval.ts"
Cohesion: 0.17
Nodes (16): closeText(), cosine(), DemoIndex, formatId(), isReferenceBoilerplate(), isTaskOnlyPassage(), keywordRank(), RetrievalSource (+8 more)

### Community 63 - "qdrant-index.ts"
Cohesion: 0.14
Nodes (15): ProviderError, defaultSampling, ChatRequest, chatResponse, installedModels, modelInfo, localRequest(), ProviderHttpError (+7 more)

### Community 64 - "Notifications"
Cohesion: 0.14
Nodes (3): Notifications, GenerationTracker, JobSummary

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - "Source"
Cohesion: 0.18
Nodes (3): roles, Source, SourceRole

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 70 - "Scope"
Cohesion: 0.12
Nodes (9): GradingStore, ListRecord, RecordData, PostgresGradingStore, NewPaper, PaperHeader, PaperIdentity, PaperReview (+1 more)

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 72 - "@angular/core"
Cohesion: 0.12
Nodes (9): ApiError, RequestOptions, StudioApi, AuditApi, DocumentExport, Copy, downloadJson(), ClassroomSummary (+1 more)

### Community 74 - "assessment-export.ts"
Cohesion: 0.17
Nodes (15): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+7 more)

### Community 75 - "classrooms-page.ts"
Cohesion: 0.10
Nodes (14): ClassDocuments, ClassStudents, StudentRow, emptyClass, example, Form, BulkDelete, RemoteTablePage (+6 more)

### Community 76 - "ui"
Cohesion: 0.16
Nodes (18): Section, evidenceFor(), Section, AfbLevel, operators, questionOperator(), GenerationControls, HlmBadge (+10 more)

### Community 77 - "Revision"
Cohesion: 0.10
Nodes (7): Responsibilities and dependencies, DocumentChanges, DocumentChangeStore, DocumentsService, RevisionRow, VersionHistory, Revision

### Community 81 - "exam-grading-implementation-plan.md"
Cohesion: 0.08
Nodes (25): updateSchema, commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema (+17 more)

### Community 82 - "ModelAssessment"
Cohesion: 0.18
Nodes (6): ModelAssessment, isRepetitionAbort(), OllamaClient, send(), OllamaGenerator, ReviewFinding

### Community 83 - "http/application-error.ts"
Cohesion: 0.29
Nodes (3): ApplicationErrorFilter, statusByKind, @nestjs/core

### Community 84 - "AuditPage"
Cohesion: 0.07
Nodes (8): AuditDetailSheet, AuditPage, AuditRecord, AuditReviewPass, auditSearchSchema, auditSorts, AuditStage, auditStages

### Community 85 - "prepareGenerationSources"
Cohesion: 0.32
Nodes (6): factPassages(), isExamReference(), GenerationSourceReader, prepareGenerationSources(), chunksForSource(), sourceText()

### Community 87 - "postgres-documents.ts"
Cohesion: 0.08
Nodes (12): ContextRow, contextView(), DocumentRow, PostgresDocuments, decode(), encode(), now(), DocumentPage (+4 more)

### Community 88 - "generation.controller.ts"
Cohesion: 0.13
Nodes (7): enqueueSchema, GenerationWorker, BackgroundQueue, logger, retryDelays, 3. Separate classroom, source, and retrieval responsibilities, generationSchema

### Community 89 - "postgres-classrooms.ts"
Cohesion: 0.18
Nodes (5): ClassroomRow, LessonRow, lessonView(), Lesson, LessonInput

### Community 90 - "Settings"
Cohesion: 0.15
Nodes (8): ExportData, GenerationInput, JobClaim, jobFromRow(), PostgresGenerationJobs, Side, Assessment, Settings

### Community 93 - "assessment-validation.ts"
Cohesion: 0.19
Nodes (20): addressesTopic(), genericTitleWords, sourceCoverageIssues(), titleTopics(), words(), copiesTeacherGuidance(), draftIssue(), InvalidAssessmentError (+12 more)

### Community 96 - "source-storage.ts"
Cohesion: 0.10
Nodes (12): Chunk, SourceRow, SourceProcessor, ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage, SourceToCopy (+4 more)

### Community 97 - "src/index.ts"
Cohesion: 0.11
Nodes (23): applyQuestionPreview(), isAssessment(), Copy, LibrarySection, ReviewMode, designCopy, briefSchema, isExamPlan() (+15 more)

### Community 98 - "audit-page.ts"
Cohesion: 0.15
Nodes (19): initializeLocale(), InterfaceLocale, interfaceLocale, requested, labels, ui(), numberFormat, durationFormat (+11 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.31
Nodes (7): checkMapping(), conflict(), empty(), GradingService, Scope, requireValid(), rubric()

### Community 101 - "compare-versions.ts"
Cohesion: 0.17
Nodes (8): compare(), settings(), fields, locate(), Located, orderAmongShared(), VersionComparison, describe()

### Community 104 - "Classroom Studio design system"
Cohesion: 0.14
Nodes (12): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+4 more)

### Community 105 - "build.mjs"
Cohesion: 0.18
Nodes (10): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+2 more)

### Community 106 - "@angular/core"
Cohesion: 0.11
Nodes (11): AssessmentProgress, studentCopy, gradingCopy, PaperRow, PaperStudent, approvedVersions(), Submissions, DocumentContext (+3 more)

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 756 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **38 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `DocumentContextInput`, `classrooms-page.ts`, `AssessmentEditor`, `.publish`, `.flush`, `Brief`, `Notifications`, `Source`, `@angular/core`, `.change`, `classrooms-page.ts`, `ui`, `Revision`, `Settings`, `.saveQuestion`, `src/index.ts`, `audit-page.ts`, `@angular/core`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DocumentContextInput` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `GradingController`, `StudioController`, `.export`, `DocumentTypesManager`, `classrooms.ts`, `src/application-error.ts`, `grading.ts`, `ClassMaterialInput`, `SourcesController`, `DocumentsController`, `.enqueue`, `exam-grading-implementation-plan.md`, `generation.controller.ts`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.04156862745098039 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `@angular/core` to `classrooms-page.ts`, `package.json`, `hlm.ts`, `dependencies`, `Scope`, `classrooms-page.ts`, `ui`, `src/index.ts`, `audit-page.ts`, `@angular/core`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `classrooms-page.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12944523470839261 - nodes in this community are weakly interconnected._