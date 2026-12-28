# Graph Report - classroom-studio  (2026-12-28)

## Corpus Check
- 225 files · ~146,625 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 18 file(s) not represented in the graph (top: .css 10, (none) 6, .toml 1)

## Summary
- 2273 nodes · 5910 edges · 108 communities (69 shown, 39 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 390 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d58e76f4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DocumentContextInput
- WorkspaceStore
- check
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
- classrooms.ts
- generation.service.ts
- AssessmentEditor
- .enqueue
- ollama-adapters.test.mjs
- DocumentsPage
- GradingStore
- studio-api.ts
- AI-assisted exam grading
- background-queues.test.mjs
- .flush
- sources.service.ts
- GenerationApi
- dependencies
- sources.module.ts
- classrooms-page.ts
- DocumentsApi
- App
- studio-backup.mjs
- GradingPanel
- Source
- studio-telemetry.ts
- CreateDocument
- ClassroomsPage
- api/src/main.ts
- SimplerWording
- Notifications
- postgres-audit-records.ts
- SourcesController
- documents.controller.ts
- SourcesService
- .prettierrc.json
- Source
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- audit-page.ts
- AssessmentBrief
- grading.service.ts
- smoke-ollama.mjs
- .change
- workspace-store.ts
- PostgresDatabase
- assessment-editor.ts
- http/application-error.ts
- GenerationWorker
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
- .export
- brief.ts
- grading.ts
- documents-api.ts
- GenerationAudit
- postgres-database.ts
- ref_node_crypto
- zod
- StudioTelemetry
- grading.service.ts
- nodeImports
- ollama-grader.ts
- ClassroomInput
- ReadinessIssue
- GenerationControls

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
- `7 · Build the teacher workflow` --references--> `WorkspaceAutosave`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/web/src/app/features/workspace/workspace-autosave.ts
- `Review findings` --references--> `ProviderError`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/application-error.ts

## Import Cycles
- None detected.

## Communities (108 total, 39 thin omitted)

### Community 0 - "DocumentContextInput"
Cohesion: 0.10
Nodes (12): Responsibilities and dependencies, CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentsService, DocumentWorkspace, ClassDocumentSelection, ClassLibrary (+4 more)

### Community 2 - "check"
Cohesion: 0.08
Nodes (5): ClassroomsController, DocumentsController, GradingController, scope(), check()

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (47): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, eslint@10.14.0, nx@24.0.5 (+39 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 8 - "source-storage.ts"
Cohesion: 0.13
Nodes (7): SourceProcessor, ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage, SourceToCopy, SourceTransactions

### Community 9 - "PostgresClassrooms"
Cohesion: 0.18
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 10 - "StudioController"
Cohesion: 0.14
Nodes (3): StudioController, StudioModels, 5. Finish composition and enforce dependencies

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "retrieval.ts"
Cohesion: 0.14
Nodes (19): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), SourceRequest, closeText(), cosine() (+11 more)

### Community 13 - "Settings"
Cohesion: 0.15
Nodes (9): ContextRow, contextView(), DocumentRow, PostgresDocuments, decode(), encode(), now(), Assessment (+1 more)

### Community 14 - "Job"
Cohesion: 0.08
Nodes (13): generationParameters(), generationPromptVersion(), PROMPT_VERSION, GenerationInput, GenerationJob, GenerationJobs, JobClaim, briefLimits() (+5 more)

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
Cohesion: 0.17
Nodes (14): docx@9.15.3, docx, client, start(), terminalJob(), apiClient(), json(), send() (+6 more)

### Community 21 - "DocumentTypesManager"
Cohesion: 0.06
Nodes (12): DocumentTypesController, DocumentTypeRepository, DocumentTypesService, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view() (+4 more)

### Community 22 - "StudioStore"
Cohesion: 0.13
Nodes (13): JobRow, migrationFiles(), DemoIndex, VectorIndex, 0. Establish the baseline, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities (+5 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.17
Nodes (15): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+7 more)

### Community 25 - "ClassLibraryPanel"
Cohesion: 0.14
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 26 - "app.module.ts"
Cohesion: 0.14
Nodes (16): ClassroomsModule, ClassroomRow, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule, GenerationModule (+8 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "ApplicationError"
Cohesion: 0.23
Nodes (10): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+2 more)

### Community 30 - "classrooms.ts"
Cohesion: 0.23
Nodes (10): classChatSchema, classMaterialSchema, classTopicSchema, documentContextInputSchema, lessonSchema, LibraryMaterial, DocumentContext, ClassMaterial (+2 more)

### Community 32 - "generation.service.ts"
Cohesion: 0.10
Nodes (30): ModelAssessment, modelAssessmentSchema, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization, pastExamFactInstructions (+22 more)

### Community 33 - "AssessmentEditor"
Cohesion: 0.07
Nodes (4): AssessmentEditor, applyQuestionPreview(), Question, RubricRow

### Community 39 - "studio-api.ts"
Cohesion: 0.20
Nodes (4): ApiError, RequestOptions, StudioApi, AuditApi

### Community 40 - "AI-assisted exam grading"
Cohesion: 0.10
Nodes (18): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+10 more)

### Community 41 - "background-queues.test.mjs"
Cohesion: 0.07
Nodes (4): withStore(), teardown(), dropTestSchema(), postgresFixture()

### Community 43 - "sources.service.ts"
Cohesion: 0.22
Nodes (12): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), MAX_UPLOAD (+4 more)

### Community 45 - "dependencies"
Cohesion: 0.05
Nodes (37): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+29 more)

### Community 46 - "sources.module.ts"
Cohesion: 0.11
Nodes (5): ClassLibrary, ClassLibraryController, LibraryClassrooms, PendingFile, ClassMaterialInput

### Community 47 - "classrooms-page.ts"
Cohesion: 0.11
Nodes (11): ClassDocuments, ClassroomsApi, emptyClass, example, Form, HlmSheet, TeacherDialog, Classroom (+3 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.19
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 53 - "studio-telemetry.ts"
Cohesion: 0.13
Nodes (15): generationObserver, generationTracer, logger, requestLogger, requestTracer, sdkLogger, createTracer(), express@^5.1.0 (+7 more)

### Community 58 - "api/src/main.ts"
Cohesion: 0.13
Nodes (15): AppModule, localOnly(), bootstrap(), logger, logger, watchParentProcess(), logger, retryDelays (+7 more)

### Community 60 - "Notifications"
Cohesion: 0.16
Nodes (5): Notifications, GenerationTracker, isActive(), JobSummary, summarizeJob()

### Community 61 - "postgres-audit-records.ts"
Cohesion: 0.09
Nodes (15): AuditController, AuditModule, AuditRecords, AuditService, AuditResult, orderBy, PostgresAuditRecords, StudioStore (+7 more)

### Community 63 - "documents.controller.ts"
Cohesion: 0.09
Nodes (23): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+15 more)

### Community 64 - "SourcesService"
Cohesion: 0.12
Nodes (3): SourceCommandStorage, Upload, SourcesService

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "audit-page.ts"
Cohesion: 0.12
Nodes (25): initializeLocale(), interfaceLocale, requested, numberFormat, durationFormat, numberFormat, RemoteTablePage, SortDirection (+17 more)

### Community 69 - "AssessmentBrief"
Cohesion: 0.12
Nodes (3): AssessmentBrief, isLegacyGradingPrompt(), defaultInclusions

### Community 70 - "grading.service.ts"
Cohesion: 0.14
Nodes (9): Change, conflict(), GradingStore, ListRecord, RecordData, PostgresGradingStore, NewPaper, PaperReview (+1 more)

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.12
Nodes (10): config, configPath, diagnostics, parsed, program, api, directory, client (+2 more)

### Community 74 - "workspace-store.ts"
Cohesion: 0.11
Nodes (10): Submissions, generationAuditTitle, DocumentTabs, DocumentWorkspace, Copy, ReviewMode, documentTabs, workspaceTabs (+2 more)

### Community 75 - "PostgresDatabase"
Cohesion: 0.15
Nodes (5): PostgresDatabase, Chunk, PostgresSources, SourceRow, Review findings

### Community 76 - "assessment-editor.ts"
Cohesion: 0.26
Nodes (14): Section, evidenceFor(), gradingCopy, PaperRow, HlmBadge, HlmCard, HlmCheckbox, HlmField (+6 more)

### Community 77 - "http/application-error.ts"
Cohesion: 0.29
Nodes (3): ApplicationErrorFilter, statusByKind, @nestjs/core

### Community 79 - "src/application-error.ts"
Cohesion: 0.14
Nodes (10): ReviewResponse, CloudReview, ConfiguredGemini, canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema } (+2 more)

### Community 80 - "ClassroomsService"
Cohesion: 0.17
Nodes (4): ApplicationError, ClassroomsService, LessonRow, LessonInput

### Community 81 - "grading.module.ts"
Cohesion: 0.20
Nodes (5): extractFile(), LocalSourceFiles, readSubmission(), geminiSetup, sampleSchema

### Community 82 - "ProviderError"
Cohesion: 0.10
Nodes (17): ProviderError, defaultSampling, ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo, OllamaClient (+9 more)

### Community 83 - "ui"
Cohesion: 0.15
Nodes (14): labels, ui(), compare(), fields, locate(), Located, orderAmongShared(), Side (+6 more)

### Community 84 - "AuditPage"
Cohesion: 0.09
Nodes (4): AuditRow, AuditDetailSheet, AuditPage, AuditRecord

### Community 85 - "assessment-validation.ts"
Cohesion: 0.14
Nodes (29): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder() (+21 more)

### Community 87 - "3. Implement in order"
Cohesion: 0.29
Nodes (7): 0 · Prepare the branch, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 6 · Queue AI requests and recover safely, 7 · Build the teacher workflow

### Community 89 - ".save"
Cohesion: 0.11
Nodes (5): DocumentChanges, DocumentChangeStore, RevisionRow, VersionHistory, Revision

### Community 90 - ".export"
Cohesion: 0.17
Nodes (7): ExportData, ExportDocument, ExportDocumentReader, StudentMaterial, copySchema, ExportsController, formatSchema

### Community 91 - "brief.ts"
Cohesion: 0.12
Nodes (14): abiturTaskExample, briefSchema, kinds, renumberTaskWarning(), singleTaskReference(), topicTextLimit, warningLengthLimit, warningTaskNumber() (+6 more)

### Community 92 - "grading.ts"
Cohesion: 0.18
Nodes (14): mapAnswers(), rubric(), 1 · Define the grading contract and deterministic rules, answers, Criterion, Decision, edit, gradeFromPoints() (+6 more)

### Community 95 - "postgres-database.ts"
Cohesion: 0.33
Nodes (4): logger, migrationDirectory, pg@^8.23.1, pg

### Community 97 - "zod"
Cohesion: 0.13
Nodes (13): updateSchema, enqueueSchema, Params, PrivateResponse, editSchema, uploadSchema, noteSchema, documentTypeInputSchema (+5 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.29
Nodes (7): checkMapping(), empty(), GradingService, Scope, requireValid(), score(), validateReview()

### Community 103 - "nodeImports"
Cohesion: 0.67
Nodes (4): nodeImports(), runtimePath(), visit(), context()

### Community 104 - "ollama-grader.ts"
Cohesion: 0.27
Nodes (8): Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 5 · Add a narrow, local grading provider, GradingQuestion, Suggestion

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 652 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **39 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `DocumentContextInput`, `Source`, `audit-page.ts`, `.publish`, `.change`, `workspace-store.ts`, `.flush`, `assessment-editor.ts`, `Settings`, `Notifications`, `classrooms-page.ts`, `ui`, `Source`, `assessment-validation.ts`, `assessment-export.ts`, `.save`, `grading.ts`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DocumentContextInput` be split into smaller, more focused modules?**
  _Cohesion score 0.1024390243902439 - nodes in this community are weakly interconnected._
- **Why does `ApplicationError` connect `ClassroomsService` to `DocumentContextInput`, `ClassroomRepository`, `StudioController`, `Settings`, `Job`, `DocumentTypesManager`, `app.module.ts`, `ApplicationError`, `sources.service.ts`, `documents.controller.ts`, `SourcesService`, `grading.service.ts`, `PostgresDatabase`, `http/application-error.ts`, `src/application-error.ts`, `.save`, `grading.ts`, `documents-api.ts`, `zod`, `grading.service.ts`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.052564102564102565 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `zod`, `.enqueue`, `.export`, `StudioController`, `sources.module.ts`, `grading.module.ts`, `postgres-audit-records.ts`, `DocumentTypesManager`, `.export`, `ApplicationError`, `SourcesController`, `documents.controller.ts`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `check` be split into smaller, more focused modules?**
  _Cohesion score 0.08346134152585766 - nodes in this community are weakly interconnected._