# Graph Report - classroom-studio  (2026-12-30)

## Corpus Check
- 251 files · ~174,420 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2519 nodes · 6640 edges · 102 communities (61 shown, 41 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 424 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0215d23b`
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
- check
- ui
- retrieval.ts
- StudioController
- hlm.ts
- .run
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
- grading.service.ts
- exam-grading-implementation-plan.md
- AuditDetailSheet
- AssessmentEditor
- brief.ts
- ollama-adapters.test.mjs
- ref_node_crypto
- GradingStore
- now
- .flush
- audit.ts
- grading.ts
- dependencies
- ClassMaterialInput
- QuestionCard
- DocumentsApi
- studio-backup.mjs
- GradingPanel
- AuditController
- StudioStore
- CreateDocument
- SourceMaterials
- ClassroomsPage
- Revision
- .constructor
- postgres-audit-records.ts
- telemetry.test.mjs
- SourcesController
- source-storage.ts
- audit.module.ts
- .prettierrc.json
- .change
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- DocumentsController
- AssessmentBrief
- Scope
- smoke-ollama.mjs
- Question
- .change
- assessment-export.ts
- classrooms-page.ts
- assessment-editor.ts
- .save
- zod
- DocumentsService
- .enqueue
- createLogger
- ProviderError
- renumberTaskWarning
- AuditPage
- postgres-documents.ts
- DocumentHeader
- postgres-documents.ts
- class-students.ts
- DocumentTabs
- Settings
- GenerationApi
- src/index.ts
- app.ts
- grading.service.ts
- compare-versions.ts
- Classroom Studio design system
- build.mjs
- @angular/core
- VectorIndex
- generation.service.ts
- AuditApi

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 154 edges
2. `check()` - 55 edges
3. `@angular/core` - 55 edges
4. `Job` - 51 edges
5. `ui()` - 51 edges
6. `AssessmentEditor` - 41 edges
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

## Communities (102 total, 41 thin omitted)

### Community 0 - "DocumentContextInput"
Cohesion: 0.14
Nodes (4): DocumentWorkspace, DocumentContextInput, countWordingChanges(), StudioDocument

### Community 3 - ".run"
Cohesion: 0.08
Nodes (7): ClassroomRow, classroomView(), LessonRow, lessonView(), PostgresClassrooms, ClassroomInput, LessonInput

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (43): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+35 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "check"
Cohesion: 0.05
Nodes (22): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassroomsController, ClassroomRepository (+14 more)

### Community 8 - "ui"
Cohesion: 0.23
Nodes (12): labels, ui(), evidenceFor(), numberFormat, durationFormat, numberFormat, formatTimestamp(), HlmBadge (+4 more)

### Community 9 - "retrieval.ts"
Cohesion: 0.07
Nodes (56): assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount() (+48 more)

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 14 - "Job"
Cohesion: 0.06
Nodes (11): GenerationJob, GenerationJobs, briefLimits(), GenerationObserver, GenerationService, recordModelRequest(), Notifications, GenerationAudit (+3 more)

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
Nodes (7): DocumentTypesController, DocumentTypeRepository, DocumentTypesService, DocumentTypesManager, DocumentTypesStore, DocumentType, DocumentTypeInput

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
Cohesion: 0.10
Nodes (25): AppModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentsModule, GenerationModule, CloudReview, GradingModule (+17 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "3. Implement in order"
Cohesion: 0.15
Nodes (13): 0 · Prepare the branch, 1. Start with this acceptance test, 2. Boundaries in the current code, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 4. Release checks for grading quality and privacy (+5 more)

### Community 29 - "grading.service.ts"
Cohesion: 0.27
Nodes (7): Change, paperHeader(), aiScores(), mapAnswers(), score(), Criterion, gradeFromPoints()

### Community 31 - "exam-grading-implementation-plan.md"
Cohesion: 0.14
Nodes (17): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), normalize() (+9 more)

### Community 34 - "brief.ts"
Cohesion: 0.16
Nodes (11): abiturTaskExample, kinds, singleTaskReference(), topicTextLimit, warningLengthLimit, warningTaskNumber(), DocumentPage, DocumentSearch (+3 more)

### Community 37 - "ref_node_crypto"
Cohesion: 0.14
Nodes (13): docx, start(), terminalJob(), apiClient(), json(), send(), pdf(), pdfStream() (+5 more)

### Community 38 - "GradingStore"
Cohesion: 0.08
Nodes (3): GradingApi, GradingStore, Paper

### Community 39 - "now"
Cohesion: 0.21
Nodes (4): duplicateTitle(), PostgresDocumentTypes, view(), now()

### Community 43 - "audit.ts"
Cohesion: 0.24
Nodes (7): AuditPage, AuditReviewPass, AuditSearch, auditSearchSchema, auditSorts, AuditStage, auditStages

### Community 44 - "grading.ts"
Cohesion: 0.11
Nodes (21): Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 1 · Define the grading contract and deterministic rules, 5 · Add a narrow, local grading provider, answers (+13 more)

### Community 45 - "dependencies"
Cohesion: 0.06
Nodes (32): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+24 more)

### Community 46 - "ClassMaterialInput"
Cohesion: 0.11
Nodes (4): ClassLibraryController, LibraryClassrooms, PendingFile, ClassMaterialInput

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 53 - "StudioStore"
Cohesion: 0.09
Nodes (20): updateSchema, DocumentTypesModule, DocumentTypeUpdate, Row, ExportDocument, copySchema, ExportsController, formatSchema (+12 more)

### Community 56 - "ClassroomsPage"
Cohesion: 0.05
Nodes (4): AssessmentsPage, ClassroomsPage, DocumentsPage, DocumentSummary

### Community 57 - "Revision"
Cohesion: 0.18
Nodes (3): RevisionRow, VersionHistory, Revision

### Community 58 - ".constructor"
Cohesion: 0.13
Nodes (3): SourceCommandStorage, Upload, SourcesService

### Community 59 - "postgres-audit-records.ts"
Cohesion: 0.22
Nodes (5): AuditRecords, AuditResult, AuditRow, orderBy, PostgresAuditRecords

### Community 63 - "source-storage.ts"
Cohesion: 0.15
Nodes (7): ExtractedText, PendingSource, SourceProcessingStorage, SourceToCopy, SourceTransactions, LibraryMaterial, ClassMaterial

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 70 - "Scope"
Cohesion: 0.20
Nodes (8): ListRecord, RecordData, Scope, PostgresGradingStore, NewPaper, PaperHeader, PaperReview, PaperSummary

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.11
Nodes (14): logger, migrationDirectory, pg@^8.23.1, pg, api, directory, client, port (+6 more)

### Community 74 - "assessment-export.ts"
Cohesion: 0.17
Nodes (15): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+7 more)

### Community 75 - "classrooms-page.ts"
Cohesion: 0.10
Nodes (19): ClassDocuments, ClassStudents, StudentRow, emptyClass, example, Form, studentCopy, documentTabs (+11 more)

### Community 76 - "assessment-editor.ts"
Cohesion: 0.15
Nodes (19): Section, Section, AfbLevel, operators, questionOperator(), generationAuditTitle, GenerationControls, HlmButton (+11 more)

### Community 78 - "zod"
Cohesion: 0.09
Nodes (27): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+19 more)

### Community 79 - "DocumentsService"
Cohesion: 0.16
Nodes (4): Responsibilities and dependencies, DocumentChanges, DocumentsService, DocumentActivity

### Community 81 - "createLogger"
Cohesion: 0.24
Nodes (6): logger, createLogger(), write(), severity, @opentelemetry/api-logs@0.222.0, @opentelemetry/api-logs

### Community 82 - "ProviderError"
Cohesion: 0.08
Nodes (23): ProviderError, defaultSampling, canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, ChatRequest (+15 more)

### Community 85 - "postgres-documents.ts"
Cohesion: 0.09
Nodes (22): ApplicationError, CreateDocumentInput, factPassages(), isExamReference(), GenerationInput, JobClaim, GenerationSource, GenerationSourceReader (+14 more)

### Community 87 - "postgres-documents.ts"
Cohesion: 0.19
Nodes (3): contextView(), PostgresDocuments, decode()

### Community 88 - "class-students.ts"
Cohesion: 0.10
Nodes (5): ClassroomsApi, PaperStudent, ClassroomSummary, DocumentContext, Student

### Community 90 - "Settings"
Cohesion: 0.16
Nodes (3): jobFromRow(), PostgresGenerationJobs, encode()

### Community 97 - "src/index.ts"
Cohesion: 0.08
Nodes (31): applyQuestionPreview(), isAssessment(), DocumentExport, Copy, LibrarySection, ReviewMode, workspaceTabs, downloadJson() (+23 more)

### Community 98 - "app.ts"
Cohesion: 0.08
Nodes (15): App, initializeLocale(), InterfaceLocale, interfaceLocale, rememberLocale(), requested, TodayPage, DocumentWorkspace (+7 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.19
Nodes (9): checkMapping(), conflict(), empty(), GradingService, GradingStore, requireValid(), rubric(), validateReview() (+1 more)

### Community 101 - "compare-versions.ts"
Cohesion: 0.13
Nodes (12): ExportData, compare(), settings(), fields, locate(), Located, orderAmongShared(), Side (+4 more)

### Community 104 - "Classroom Studio design system"
Cohesion: 0.14
Nodes (12): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+4 more)

### Community 105 - "build.mjs"
Cohesion: 0.18
Nodes (10): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+2 more)

### Community 106 - "@angular/core"
Cohesion: 0.12
Nodes (13): ApiError, RequestOptions, StudioApi, AssessmentProgress, Copy, gradingCopy, PaperRow, approvedVersions() (+5 more)

### Community 107 - "VectorIndex"
Cohesion: 0.10
Nodes (11): BackgroundQueue, logger, retryDelays, extractFile(), LocalSourceFiles, readSubmission(), VectorIndex, SourceProcessor (+3 more)

### Community 108 - "generation.service.ts"
Cohesion: 0.08
Nodes (38): ModelAssessment, modelAssessmentSchema, modelQuestion, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization (+30 more)

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 748 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **41 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `DocumentContextInput`, `ui`, `Job`, `.publish`, `.flush`, `Revision`, `.saveQuestion`, `.change`, `Question`, `.change`, `classrooms-page.ts`, `assessment-editor.ts`, `DocumentsService`, `postgres-documents.ts`, `class-students.ts`, `src/index.ts`, `app.ts`, `compare-versions.ts`, `@angular/core`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DocumentContextInput` be split into smaller, more focused modules?**
  _Cohesion score 0.13793103448275862 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `GradingController`, `StudioController`, `.export`, `DocumentTypesManager`, `app.module.ts`, `ClassMaterialInput`, `AuditController`, `StudioStore`, `SourcesController`, `audit.module.ts`, `DocumentsController`, `zod`, `.enqueue`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.046464646464646465 - nodes in this community are weakly interconnected._
- **Why does `GradingStore` connect `GradingStore` to `grading.ts`, `assessment-editor.ts`, `@angular/core`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `.run` be split into smaller, more focused modules?**
  _Cohesion score 0.0846774193548387 - nodes in this community are weakly interconnected._