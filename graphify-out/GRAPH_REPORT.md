# Graph Report - classroom-studio  (2026-12-30)

## Corpus Check
- 251 files · ~171,586 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2474 nodes · 6530 edges · 108 communities (69 shown, 39 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 420 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b46cb566`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Settings
- WorkspaceStore
- GradingController
- .run
- package.json
- DataTable
- Documented Teacher Workflow
- ClassroomsService
- ProviderError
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
- DocumentTypesManager
- ref_node_crypto
- postgres
- http/application-error.ts
- ClassLibraryPanel
- app.module.ts
- scripts Configuration
- 3. Implement in order
- classrooms.ts
- .transaction
- exam-grading-implementation-plan.md
- generation-provider.ts
- AssessmentEditor
- Responsibilities and dependencies
- ollama-adapters.test.mjs
- api.test.mjs
- GradingStore
- postgres-documents.ts
- .flush
- extract-text.ts
- grading.ts
- dependencies
- ClassMaterialInput
- QuestionCard
- DocumentsApi
- classrooms-page.ts
- studio-backup.mjs
- GradingPanel
- assessment-validation.ts
- export-document.ts
- CreateDocument
- source-storage.ts
- ClassroomsPage
- Revision
- .storeFile
- DocumentsPage
- GenerationTracker
- telemetry.test.mjs
- SourcesController
- SourceProcessingStorage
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
- GenerationAudit
- assessment-editor.ts
- ollama-generator.ts
- grading.service.ts
- local-source-files.ts
- Execution sequence
- assessment-source-coverage.ts
- ProviderError
- Notifications
- AuditPage
- DocumentHeader
- PostgresDocuments
- ClassroomsApi
- Submissions
- PostgresGenerationJobs
- src/index.ts
- DocumentWorkspace
- GenerationControls
- PostgresClassrooms
- @angular/core
- @typescript-eslint/parser
- warningTaskNumber
- workspace-store.ts
- grading.service.ts
- compare-versions.ts
- build.mjs
- grading-panel.ts
- App
- generation.service.ts
- Classroom Studio engineering guide
- studio-api.ts

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 137 edges
2. `@angular/core` - 55 edges
3. `check()` - 54 edges
4. `ui()` - 51 edges
5. `Job` - 46 edges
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
- `3. Separate classroom, source, and retrieval responsibilities` --references--> `BackgroundQueue`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/background-queue.ts
- `Review findings` --references--> `Chunk`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/postgres-sources.ts
- `7 · Build the teacher workflow` --references--> `WorkspaceAutosave`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/web/src/app/features/workspace/workspace-autosave.ts

## Import Cycles
- None detected.

## Communities (108 total, 39 thin omitted)

### Community 0 - "Settings"
Cohesion: 0.08
Nodes (15): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentsService, DocumentWorkspace, Copy, Brief, ClassDocumentSelection (+7 more)

### Community 4 - "package.json"
Cohesion: 0.07
Nodes (41): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+33 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "ClassroomsService"
Cohesion: 0.09
Nodes (12): ClassroomRepository, ClassroomsService, PositionedTopic, ClassroomRow, LessonRow, Classroom, ClassroomDetail, ClassroomInput (+4 more)

### Community 8 - "ProviderError"
Cohesion: 0.07
Nodes (19): ApplicationError, ProviderError, AuditController, AuditRecords, AuditService, AuditResult, AuditRow, orderBy (+11 more)

### Community 9 - "assessment-validation.ts"
Cohesion: 0.20
Nodes (17): assessmentDraftRequest(), formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount(), abiturTaskSlots() (+9 more)

### Community 10 - "StudioController"
Cohesion: 0.14
Nodes (4): geminiSetup, sampleSchema, StudioController, StudioModels

### Community 11 - "hlm.ts"
Cohesion: 0.10
Nodes (27): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+19 more)

### Community 12 - "retrieval.ts"
Cohesion: 0.10
Nodes (22): countResponse, deleteResponse, embeddingResponse, hitsResponse, QdrantIndex, closeText(), cosine(), DemoIndex (+14 more)

### Community 14 - "Job"
Cohesion: 0.12
Nodes (5): GenerationJob, GenerationJobs, briefLimits(), GenerationObserver, Job

### Community 15 - "studio-telemetry.ts"
Cohesion: 0.07
Nodes (20): AppModule, generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger, logger (+12 more)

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

### Community 22 - "ref_node_crypto"
Cohesion: 0.10
Nodes (4): @playwright/test, seedExam(), ensureDocumentTypes(), labels

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "http/application-error.ts"
Cohesion: 0.29
Nodes (3): ApplicationErrorFilter, statusByKind, @nestjs/core

### Community 26 - "app.module.ts"
Cohesion: 0.14
Nodes (17): AuditModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule, GenerationModule (+9 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "3. Implement in order"
Cohesion: 0.15
Nodes (13): 0 · Prepare the branch, 1. Start with this acceptance test, 2. Boundaries in the current code, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 4. Release checks for grading quality and privacy (+5 more)

### Community 29 - "classrooms.ts"
Cohesion: 0.15
Nodes (15): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+7 more)

### Community 31 - "exam-grading-implementation-plan.md"
Cohesion: 0.09
Nodes (19): updateSchema, DocumentTypesService, copySchema, ExportsController, formatSchema, enqueueSchema, Params, PrivateResponse (+11 more)

### Community 32 - "generation-provider.ts"
Cohesion: 0.11
Nodes (19): ModelAssessment, modelAssessmentSchema, modelQuestion, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization (+11 more)

### Community 33 - "AssessmentEditor"
Cohesion: 0.08
Nodes (3): AssessmentEditor, applyQuestionPreview(), ReadinessIssue

### Community 34 - "Responsibilities and dependencies"
Cohesion: 0.08
Nodes (8): Responsibilities and dependencies, GenerationController, GenerationRequests, GenerationService, GenerationWorker, BackgroundQueue, logger, retryDelays

### Community 37 - "api.test.mjs"
Cohesion: 0.16
Nodes (14): docx@9.15.3, docx, client, start(), terminalJob(), apiClient(), json(), send() (+6 more)

### Community 38 - "GradingStore"
Cohesion: 0.08
Nodes (3): GradingApi, GradingStore, Paper

### Community 39 - "postgres-documents.ts"
Cohesion: 0.14
Nodes (9): ContextRow, contextView(), DocumentRow, AssessmentsPage, DocumentPage, DocumentSearch, DocumentSummary, documentKind() (+1 more)

### Community 43 - "extract-text.ts"
Cohesion: 0.14
Nodes (17): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), normalize() (+9 more)

### Community 44 - "grading.ts"
Cohesion: 0.11
Nodes (21): Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 1 · Define the grading contract and deterministic rules, 5 · Add a narrow, local grading provider, answers (+13 more)

### Community 45 - "dependencies"
Cohesion: 0.06
Nodes (35): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+27 more)

### Community 49 - "classrooms-page.ts"
Cohesion: 0.15
Nodes (15): ClassDocuments, emptyClass, example, Form, RemoteTablePage, SortDirection, TableMenuAction, TableRecord (+7 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "assessment-validation.ts"
Cohesion: 0.25
Nodes (16): copiesTeacherGuidance(), draftIssue(), InvalidAssessmentError, removeCopiedInstructions(), subjectGroup(), subjectLabels, validateAssessment(), citationId() (+8 more)

### Community 53 - "export-document.ts"
Cohesion: 0.24
Nodes (4): ExportData, ExportDocument, ExportDocumentReader, StudentMaterial

### Community 55 - "source-storage.ts"
Cohesion: 0.13
Nodes (12): Chunk, SourceRow, ExtractedText, PendingSource, SourceToCopy, SourceMaterials, LibraryMaterial, ClassMaterial (+4 more)

### Community 57 - "Revision"
Cohesion: 0.20
Nodes (3): RevisionRow, VersionHistory, Revision

### Community 60 - "GenerationTracker"
Cohesion: 0.15
Nodes (3): GenerationTracker, isActive(), JobSummary

### Community 63 - "SourceProcessingStorage"
Cohesion: 0.19
Nodes (3): SourceProcessor, SourceProcessingStorage, SourceTransactions

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "check"
Cohesion: 0.07
Nodes (5): ClassroomsController, DocumentChanges, DocumentChangeStore, DocumentsController, check()

### Community 69 - "AssessmentBrief"
Cohesion: 0.12
Nodes (3): AssessmentBrief, isLegacyGradingPrompt(), defaultInclusions

### Community 70 - "postgres-grading-store.ts"
Cohesion: 0.19
Nodes (8): GradingStore, ListRecord, RecordData, NewPaper, PaperHeader, PaperIdentity, PaperReview, PaperSummary

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.15
Nodes (11): pg@^8.23.1, pg, api, directory, client, port, server, withStore() (+3 more)

### Community 74 - "assessment-export.ts"
Cohesion: 0.19
Nodes (14): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+6 more)

### Community 76 - "assessment-editor.ts"
Cohesion: 0.19
Nodes (20): labels, ui(), Section, evidenceFor(), Section, AfbLevel, operators, questionOperator() (+12 more)

### Community 77 - "ollama-generator.ts"
Cohesion: 0.20
Nodes (11): assessmentDraftInstructions, assessmentRevisionInstructions, pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), simplerWordingInstructions, simplerWordingSchema, simplifyWording() (+3 more)

### Community 78 - "grading.service.ts"
Cohesion: 0.30
Nodes (11): Change, checkMapping(), paperHeader(), aiScores(), mapAnswers(), requireValid(), rubric(), score() (+3 more)

### Community 79 - "local-source-files.ts"
Cohesion: 0.19
Nodes (4): extractFile(), LocalSourceFiles, readSubmission(), SourceFiles

### Community 80 - "Execution sequence"
Cohesion: 0.17
Nodes (12): JobRow, migrationFiles(), 0. Establish the baseline, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters, 5. Finish composition and enforce dependencies (+4 more)

### Community 81 - "assessment-source-coverage.ts"
Cohesion: 0.60
Nodes (5): addressesTopic(), genericTitleWords, sourceCoverageIssues(), titleTopics(), words()

### Community 82 - "ProviderError"
Cohesion: 0.12
Nodes (14): wordingInput(), defaultSampling, generationParameters(), PROMPT_VERSION, ChatRequest, chatResponse, installedModels, isRepetitionAbort() (+6 more)

### Community 84 - "AuditPage"
Cohesion: 0.05
Nodes (11): AuditApi, AuditDetailSheet, AuditPage, AuditPage, AuditRecord, AuditReviewPass, AuditSearch, auditSearchSchema (+3 more)

### Community 88 - "ClassroomsApi"
Cohesion: 0.11
Nodes (3): PendingFile, ClassroomsApi, ClassMaterialInput

### Community 90 - "PostgresGenerationJobs"
Cohesion: 0.15
Nodes (4): JobClaim, jobFromRow(), PostgresGenerationJobs, decode()

### Community 91 - "src/index.ts"
Cohesion: 0.06
Nodes (35): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+27 more)

### Community 94 - "PostgresClassrooms"
Cohesion: 0.11
Nodes (4): classroomView(), lessonView(), PostgresClassrooms, now()

### Community 95 - "@angular/core"
Cohesion: 0.16
Nodes (8): DocumentExport, generationAuditTitle, DocumentTabs, documentTabs, downloadJson(), HlmSheet, TeacherDialog, @angular/core

### Community 97 - "warningTaskNumber"
Cohesion: 0.25
Nodes (3): renumberTaskWarning(), singleTaskReference(), warningTaskNumber()

### Community 98 - "workspace-store.ts"
Cohesion: 0.13
Nodes (26): initializeLocale(), InterfaceLocale, interfaceLocale, rememberLocale(), requested, isAssessment(), durationFormat, numberFormat (+18 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.33
Nodes (4): conflict(), empty(), GradingService, Scope

### Community 101 - "compare-versions.ts"
Cohesion: 0.17
Nodes (9): compare(), settings(), fields, locate(), Located, orderAmongShared(), Side, VersionComparison (+1 more)

### Community 105 - "build.mjs"
Cohesion: 0.18
Nodes (10): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+2 more)

### Community 106 - "grading-panel.ts"
Cohesion: 0.09
Nodes (13): AssessmentProgress, ClassStudents, StudentRow, studentCopy, gradingCopy, PaperRow, PaperStudent, approvedVersions() (+5 more)

### Community 108 - "generation.service.ts"
Cohesion: 0.16
Nodes (18): factPassages(), isExamReference(), generationPromptVersion(), GenerationInput, GenerationContext, DraftReview, GenerationSource, GenerationSourceReader (+10 more)

### Community 109 - "Classroom Studio engineering guide"
Cohesion: 0.14
Nodes (12): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+4 more)

### Community 118 - "studio-api.ts"
Cohesion: 0.29
Nodes (3): ApiError, RequestOptions, StudioApi

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 731 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **39 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `Settings`, `Responsibilities and dependencies`, `.publish`, `.flush`, `classrooms-page.ts`, `Revision`, `GenerationTracker`, `Source`, `.change`, `assessment-editor.ts`, `@angular/core`, `workspace-store.ts`, `grading-panel.ts`, `generation.service.ts`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Settings` be split into smaller, more focused modules?**
  _Cohesion score 0.08013468013468013 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `GradingController`, `ProviderError`, `StudioController`, `.export`, `DocumentTypesManager`, `classrooms.ts`, `exam-grading-implementation-plan.md`, `Responsibilities and dependencies`, `ClassMaterialInput`, `SourcesController`, `AuditPage`, `src/index.ts`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.047474747474747475 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `@angular/core` to `Settings`, `package.json`, `hlm.ts`, `classrooms.ts`, `dependencies`, `classrooms-page.ts`, `assessment-editor.ts`, `workspace-store.ts`, `grading-panel.ts`, `studio-api.ts`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `.run` be split into smaller, more focused modules?**
  _Cohesion score 0.09411764705882353 - nodes in this community are weakly interconnected._