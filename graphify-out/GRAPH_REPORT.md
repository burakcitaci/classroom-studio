# Graph Report - classroom-studio  (2026-12-28)

## Corpus Check
- 249 files · ~167,745 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2448 nodes · 6473 edges · 118 communities (70 shown, 48 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 418 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0b02ec4f`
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
- audit.controller.ts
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
- api.test.mjs
- postgres
- Settings
- ClassLibraryPanel
- app.module.ts
- scripts Configuration
- exam-grading-implementation-plan.md
- classrooms.ts
- ref_node_fs
- generation-provider.ts
- AssessmentEditor
- .enqueue
- ollama-adapters.test.mjs
- GenerationWorker
- GradingStore
- assessment-draft-request.ts
- AuditRecord
- .flush
- extract-text.ts
- grading.ts
- dependencies
- .upload
- ui
- DocumentsApi
- app.ts
- studio-backup.mjs
- GradingPanel
- exports.controller.ts
- api/src/main.ts
- CreateDocument
- DocumentTypesManager
- ClassroomsPage
- Revision
- brief.ts
- SimplerWording
- Notifications
- postgres-audit-records.ts
- SourcesController
- generation.service.ts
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
- Responsibilities and dependencies
- GenerationAudit
- StudioTelemetry
- ProviderError
- compare-versions.ts
- AuditPage
- Brief
- DocumentHeader
- now
- workspace-store.ts
- .save
- PostgresGenerationJobs
- src/index.ts
- grading.service.ts
- .create
- PostgresClassrooms
- ollama-generator.ts
- ref_node_crypto
- documents.controller.ts
- audit-page.ts
- ClassStudents
- grading.service.ts
- Submissions
- DocumentSummary
- telemetry.test.mjs
- classrooms.service.ts
- build.mjs
- grading-panel.ts
- App
- generation-sources.ts
- Classroom Studio engineering guide
- SourceMaterials
- policy.ts
- createLogger
- ClassroomInput
- local-source-files.ts
- DocumentTypesStore
- assessment-edits.ts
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
9. `ClassroomsPage` - 38 edges
10. `Revision` - 38 edges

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

## Communities (118 total, 48 thin omitted)

### Community 0 - "StudioDocument"
Cohesion: 0.19
Nodes (3): DocumentWorkspace, DocumentContextInput, StudioDocument

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (43): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+35 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "ClassroomsService"
Cohesion: 0.14
Nodes (3): ClassroomRepository, ClassroomsService, Classroom

### Community 8 - "audit.controller.ts"
Cohesion: 0.15
Nodes (3): AuditController, AuditRecords, AuditService

### Community 9 - "assessment-validation.ts"
Cohesion: 0.24
Nodes (17): afbAreas, copiesTeacherGuidance(), draftIssue(), InvalidAssessmentError, removeCopiedInstructions(), subjectGroup(), subjectLabels, validateAssessment() (+9 more)

### Community 10 - "StudioController"
Cohesion: 0.14
Nodes (4): StudioController, StudioGemini, StudioModels, 5. Finish composition and enforce dependencies

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "retrieval.ts"
Cohesion: 0.06
Nodes (28): countResponse, deleteResponse, embeddingResponse, hitsResponse, QdrantIndex, closeText(), cosine(), DemoIndex (+20 more)

### Community 13 - "PostgresDatabase"
Cohesion: 0.12
Nodes (3): PostgresDatabase, PostgresDocuments, PostgresSources

### Community 14 - "Job"
Cohesion: 0.13
Nodes (6): GenerationJob, GenerationJobs, GenerationObserver, GenerationService, JobRow, Job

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
Cohesion: 0.11
Nodes (5): DocumentTypesController, updateSchema, DocumentTypesService, DocumentTypeInput, documentTypeInputSchema

### Community 22 - "api.test.mjs"
Cohesion: 0.16
Nodes (14): docx@9.15.3, docx, client, start(), terminalJob(), apiClient(), json(), send() (+6 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "Settings"
Cohesion: 0.18
Nodes (11): ApplicationError, CreateDocumentInput, ExportData, GenerationInput, DraftReview, ApplicationErrorFilter, statusByKind, selectSources() (+3 more)

### Community 26 - "app.module.ts"
Cohesion: 0.13
Nodes (16): AuditModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule, GenerationModule (+8 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "exam-grading-implementation-plan.md"
Cohesion: 0.14
Nodes (12): Classroom Studio design system, Foundation, Frontend checks, Page layout and tables, Shared Angular components, Status and feedback, 1. Start with this acceptance test, 2. Boundaries in the current code (+4 more)

### Community 29 - "classrooms.ts"
Cohesion: 0.12
Nodes (19): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+11 more)

### Community 30 - "ref_node_fs"
Cohesion: 0.10
Nodes (13): logger, migrationDirectory, migrationFiles(), StudioStore, 0. Establish the baseline, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities (+5 more)

### Community 32 - "generation-provider.ts"
Cohesion: 0.12
Nodes (16): ModelAssessment, modelQuestion, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization, demoWording() (+8 more)

### Community 37 - "GenerationWorker"
Cohesion: 0.16
Nodes (4): GenerationWorker, BackgroundQueue, logger, retryDelays

### Community 38 - "GradingStore"
Cohesion: 0.09
Nodes (3): GradingApi, GradingStore, Paper

### Community 39 - "assessment-draft-request.ts"
Cohesion: 0.26
Nodes (12): assessmentDraftRequest(), formatPatterns, taskInstruction(), assessmentRequirements(), atlasPlaceholder(), requestedTaskCount(), abiturTaskSlots(), keys() (+4 more)

### Community 43 - "extract-text.ts"
Cohesion: 0.20
Nodes (13): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), MAX_UPLOAD (+5 more)

### Community 44 - "grading.ts"
Cohesion: 0.12
Nodes (17): Params, PrivateResponse, ListRecord, RecordData, answers, createPaperSchema, edit, NewPaper (+9 more)

### Community 45 - "dependencies"
Cohesion: 0.05
Nodes (37): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+29 more)

### Community 47 - "ui"
Cohesion: 0.14
Nodes (13): labels, ui(), isAssessment(), ClassroomsApi, designCopy, EmptyState, PageHeader, SaveIndicator (+5 more)

### Community 49 - "app.ts"
Cohesion: 0.12
Nodes (11): TodayPage, generationAuditTitle, DocumentTabs, DocumentWorkspace, documentTabs, HlmButton, Icon, IconName (+3 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "exports.controller.ts"
Cohesion: 0.18
Nodes (6): ExportDocument, ExportDocumentReader, StudentMaterial, copySchema, ExportsController, formatSchema

### Community 53 - "api/src/main.ts"
Cohesion: 0.12
Nodes (15): AppModule, localOnly(), bootstrap(), logger, logger, watchParentProcess(), severity, @nestjs/core@12.4.2 (+7 more)

### Community 58 - "brief.ts"
Cohesion: 0.13
Nodes (8): abiturTaskExample, isLegacyGradingPrompt(), kinds, renumberTaskWarning(), singleTaskReference(), topicTextLimit, warningLengthLimit, warningTaskNumber()

### Community 60 - "Notifications"
Cohesion: 0.16
Nodes (3): Notifications, GenerationTracker, JobSummary

### Community 61 - "postgres-audit-records.ts"
Cohesion: 0.14
Nodes (11): AuditResult, AuditRow, orderBy, PostgresAuditRecords, AuditPage, AuditReviewPass, AuditSearch, auditSearchSchema (+3 more)

### Community 63 - "generation.service.ts"
Cohesion: 0.24
Nodes (9): modelAssessmentSchema, generationPromptVersion(), PROMPT_VERSION, addUsage(), reviewDraft(), reviewPass(), ReviewResponse, briefLimits() (+1 more)

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 74 - "assessment-export.ts"
Cohesion: 0.20
Nodes (13): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+5 more)

### Community 75 - "ClassMaterialInput"
Cohesion: 0.21
Nodes (6): Chunk, SourceRow, Upload, PendingFile, Review findings, ClassMaterialInput

### Community 76 - "classrooms-page.ts"
Cohesion: 0.22
Nodes (14): Section, evidenceFor(), GenerationControls, HlmBadge, HlmCard, HlmCheckbox, HlmField, HlmInput (+6 more)

### Community 79 - "Responsibilities and dependencies"
Cohesion: 0.16
Nodes (4): Responsibilities and dependencies, DocumentChanges, DocumentsService, DocumentActivity

### Community 82 - "ProviderError"
Cohesion: 0.16
Nodes (12): ProviderError, defaultSampling, ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo, OllamaClient (+4 more)

### Community 83 - "compare-versions.ts"
Cohesion: 0.17
Nodes (9): compare(), settings(), fields, locate(), Located, orderAmongShared(), Side, VersionComparison (+1 more)

### Community 85 - "Brief"
Cohesion: 0.27
Nodes (7): canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, Brief, reviewOutputSchema

### Community 87 - "now"
Cohesion: 0.16
Nodes (7): DocumentTypeRepository, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view(), now()

### Community 88 - "workspace-store.ts"
Cohesion: 0.13
Nodes (9): ApiError, RequestOptions, StudioApi, DocumentExport, Copy, downloadJson(), HlmSheet, TeacherDialog (+1 more)

### Community 90 - "PostgresGenerationJobs"
Cohesion: 0.10
Nodes (10): JobClaim, jobFromRow(), PostgresGenerationJobs, ContextRow, contextView(), DocumentRow, RevisionRow, decode() (+2 more)

### Community 91 - "src/index.ts"
Cohesion: 0.10
Nodes (21): Copy, LibrarySection, ReviewMode, workspaceTabs, briefSchema, assessmentLimits, countWordingChanges(), defaultInclusions (+13 more)

### Community 92 - "grading.service.ts"
Cohesion: 0.12
Nodes (19): Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 0 · Prepare the branch, 1 · Define the grading contract and deterministic rules, 2 · Persist grading separately from exam editing (+11 more)

### Community 93 - ".create"
Cohesion: 0.24
Nodes (3): DocumentClassrooms, DocumentMaterials, ClassLibrary

### Community 94 - "PostgresClassrooms"
Cohesion: 0.09
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 95 - "ollama-generator.ts"
Cohesion: 0.19
Nodes (12): assessmentRevisionInstructions, pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), simplerWordingInstructions, simplerWordingSchema, simplifyWording(), wordingInput() (+4 more)

### Community 96 - "ref_node_crypto"
Cohesion: 0.10
Nodes (4): @playwright/test, seedExam(), ensureDocumentTypes(), labels

### Community 97 - "documents.controller.ts"
Cohesion: 0.09
Nodes (22): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+14 more)

### Community 98 - "audit-page.ts"
Cohesion: 0.16
Nodes (16): initializeLocale(), InterfaceLocale, interfaceLocale, requested, numberFormat, durationFormat, numberFormat, RemoteTablePage (+8 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.19
Nodes (7): checkMapping(), conflict(), empty(), GradingService, GradingStore, requireValid(), rubric()

### Community 102 - "DocumentSummary"
Cohesion: 0.12
Nodes (8): AssessmentsPage, ClassroomDetail, DocumentPage, DocumentSearch, DocumentSummary, documentKind(), DocumentTypeSnapshot, documentTypeSnapshotSchema

### Community 104 - "classrooms.service.ts"
Cohesion: 0.13
Nodes (8): PositionedTopic, ClassroomRow, LessonRow, PaperStudent, ClassTopic, Lesson, LessonInput, Student

### Community 105 - "build.mjs"
Cohesion: 0.18
Nodes (10): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+2 more)

### Community 106 - "grading-panel.ts"
Cohesion: 0.13
Nodes (16): AssessmentProgress, ClassDocuments, StudentRow, emptyClass, example, Form, studentCopy, gradingCopy (+8 more)

### Community 108 - "generation-sources.ts"
Cohesion: 0.24
Nodes (9): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), chunksForSource(), sourceText(), SourceRequest (+1 more)

### Community 109 - "Classroom Studio engineering guide"
Cohesion: 0.33
Nodes (6): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository

### Community 111 - "policy.ts"
Cohesion: 0.30
Nodes (8): Change, paperHeader(), aiScores(), mapAnswers(), score(), validateReview(), Criterion, gradeFromPoints()

### Community 114 - "local-source-files.ts"
Cohesion: 0.19
Nodes (5): GradingModule, GRADING_PROVIDER, extractFile(), LocalSourceFiles, readSubmission()

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 711 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `StudioDocument`, `Settings`, `.publish`, `.flush`, `ui`, `app.ts`, `Revision`, `Notifications`, `Source`, `classrooms-page.ts`, `Responsibilities and dependencies`, `Brief`, `workspace-store.ts`, `src/index.ts`, `audit-page.ts`, `grading-panel.ts`, `SourceMaterials`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.048726467331118496 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `GradingController`, `audit.controller.ts`, `StudioController`, `.export`, `DocumentTypesManager`, `classrooms.ts`, `.enqueue`, `extract-text.ts`, `grading.ts`, `.upload`, `exports.controller.ts`, `SourcesController`, `DocumentsController`, `documents.controller.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `.run` be split into smaller, more focused modules?**
  _Cohesion score 0.12666666666666668 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `workspace-store.ts` to `package.json`, `hlm.ts`, `dependencies`, `ui`, `app.ts`, `classrooms-page.ts`, `src/index.ts`, `audit-page.ts`, `grading-panel.ts`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06161616161616162 - nodes in this community are weakly interconnected._