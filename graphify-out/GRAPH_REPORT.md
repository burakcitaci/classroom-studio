# Graph Report - classroom-studio  (2026-12-27)

## Corpus Check
- 224 files · ~143,814 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: .css 9, (none) 6, .toml 1)

## Summary
- 2248 nodes · 5846 edges · 108 communities (67 shown, 41 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 396 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c931dc4b`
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
- grading.ts
- retrieval.ts
- assessment-validation.ts
- studio.controller.ts
- hlm.ts
- generation-sources.ts
- Assessment
- Job
- compiler Options
- verify Configuration
- DocumentFiling
- web/tsconfig.json Configuration
- nx.json Configuration
- ref_node_crypto
- DocumentTypesManager
- PostgresDatabase
- postgres
- assessment-export.ts
- ClassLibraryPanel
- app.module.ts
- scripts Configuration
- compiler Options
- ApplicationError
- documents.controller.ts
- generation-quality.test.mjs
- postgres-grading-store.ts
- AssessmentEditor
- .enqueue
- ollama-adapters.test.mjs
- DocumentsPage
- GradingStore
- src/index.ts
- AI-assisted exam grading
- background-queues.test.mjs
- .flush
- sources.service.ts
- SourcesController
- dependencies
- @angular/core
- classrooms-page.ts
- DocumentsApi
- Revision
- studio-backup.mjs
- GradingSheet
- generation.service.ts
- build.mjs
- CreateDocument
- ollama-generator.ts
- ClassroomsPage
- StudioStore
- studio-telemetry.ts
- SimplerWording
- Notifications
- postgres-audit-records.ts
- .run
- .upload
- ApplicationError
- .prettierrc.json
- Source
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- document-types-manager.ts
- AssessmentBrief
- ollama-grader.ts
- smoke-ollama.mjs
- .change
- api/src/main.ts
- postgres-documents.ts
- assessment-brief.ts
- http/application-error.ts
- generation-requests.ts
- GenerationApi
- ClassroomsService
- source-storage.ts
- src/application-error.ts
- compare-versions.ts
- AuditPage
- Responsibilities and dependencies
- DocumentHeader
- GradingApi
- BackgroundQueue
- Revision
- .export
- Classroom Studio design system
- GradingService
- SourceMaterials
- GenerationAudit
- icon.ts
- PostgresGradingStore
- postgres-database.ts
- source-storage.ts
- grading.service.ts
- brief.ts
- GenerationWorker
- DocumentWorkspace
- ConfiguredGemini
- ClassroomInput
- App
- classrooms.service.ts

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 125 edges
2. `ApplicationError` - 68 edges
3. `check()` - 48 edges
4. `Job` - 47 edges
5. `@angular/core` - 47 edges
6. `ui()` - 45 edges
7. `AssessmentEditor` - 45 edges
8. `StudioStore` - 39 edges
9. `Settings` - 39 edges
10. `Revision` - 36 edges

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

## Communities (108 total, 41 thin omitted)

### Community 0 - "DocumentContextInput"
Cohesion: 0.10
Nodes (11): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentsService, DocumentWorkspace, ClassDocumentSelection, ClassLibrary, DocumentContextInput (+3 more)

### Community 2 - "check"
Cohesion: 0.09
Nodes (5): ClassroomsController, DocumentsController, GradingController, scope(), check()

### Community 3 - ".run"
Cohesion: 0.13
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (45): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, eslint@10.14.0, nx@24.0.5 (+37 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "grading.ts"
Cohesion: 0.16
Nodes (10): 1 · Define the grading contract and deterministic rules, answers, createPaperSchema, Criterion, Decision, edit, GradingSetup, MappedAnswer (+2 more)

### Community 8 - "retrieval.ts"
Cohesion: 0.11
Nodes (19): countResponse, embeddingResponse, hitsResponse, QdrantIndex, closeText(), cosine(), DemoIndex, formatId() (+11 more)

### Community 9 - "assessment-validation.ts"
Cohesion: 0.15
Nodes (28): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder() (+20 more)

### Community 10 - "studio.controller.ts"
Cohesion: 0.08
Nodes (14): JobRow, geminiSetup, sampleSchema, StudioController, StudioModels, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities (+6 more)

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "generation-sources.ts"
Cohesion: 0.24
Nodes (8): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), SourceRequest, RetrievalSource, selectSources()

### Community 13 - "Assessment"
Cohesion: 0.14
Nodes (9): ExportData, GenerationInput, JobClaim, jobFromRow(), PostgresGenerationJobs, encode(), Side, Assessment (+1 more)

### Community 14 - "Job"
Cohesion: 0.13
Nodes (9): simplifyWording(), GenerationJob, GenerationJobs, addUsage(), reviewDraft(), briefLimits(), GenerationObserver, GenerationService (+1 more)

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

### Community 20 - "ref_node_crypto"
Cohesion: 0.10
Nodes (6): @playwright/test, pdf(), pdfStream(), readZip(), word(), ensureDocumentTypes()

### Community 21 - "DocumentTypesManager"
Cohesion: 0.05
Nodes (16): DocumentTypesController, updateSchema, DocumentTypeRepository, DocumentTypesService, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row (+8 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.19
Nodes (16): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+8 more)

### Community 25 - "ClassLibraryPanel"
Cohesion: 0.16
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 26 - "app.module.ts"
Cohesion: 0.22
Nodes (10): ClassroomsModule, StudioConfigModule, StudioConfig, DocumentsModule, GenerationModule, GENERATOR, ProvidersModule, VECTOR_INDEX (+2 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "ApplicationError"
Cohesion: 0.14
Nodes (19): ApplicationError, classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply (+11 more)

### Community 30 - "documents.controller.ts"
Cohesion: 0.09
Nodes (25): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+17 more)

### Community 31 - "generation-quality.test.mjs"
Cohesion: 0.07
Nodes (4): nodeImports(), runtimePath(), visit(), context()

### Community 32 - "postgres-grading-store.ts"
Cohesion: 0.32
Nodes (6): Change, RecordData, Scope, NewPaper, PaperReview, PaperSummary

### Community 39 - "src/index.ts"
Cohesion: 0.09
Nodes (26): ApiError, RequestOptions, StudioApi, applyQuestionPreview(), Copy, gradingCopy, Copy, ReviewMode (+18 more)

### Community 40 - "AI-assisted exam grading"
Cohesion: 0.25
Nodes (6): 1. Start with this acceptance test, 2. Boundaries in the current code, 4. Release checks for grading quality and privacy, 5. Verification commands and completion checklist, 6. Follow-up for handwritten exams, AI-assisted exam grading

### Community 43 - "sources.service.ts"
Cohesion: 0.24
Nodes (9): extractText(), MAX_TEXT, readEntry(), readZip(), wordText(), run(), normalize(), splitText() (+1 more)

### Community 45 - "dependencies"
Cohesion: 0.05
Nodes (40): submissionPdf(), dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5 (+32 more)

### Community 46 - "@angular/core"
Cohesion: 0.15
Nodes (15): AuditApi, numberFormat, durationFormat, numberFormat, formatTimestamp(), HlmBadge, HlmCard, HlmSheet (+7 more)

### Community 47 - "classrooms-page.ts"
Cohesion: 0.26
Nodes (9): labels, ui(), generationAuditTitle, HlmButton, TeacherDialog, StudioToaster, ClassroomSummary, @angular/forms (+1 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "generation.service.ts"
Cohesion: 0.12
Nodes (17): ModelAssessment, modelAssessmentSchema, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization, demoWording() (+9 more)

### Community 53 - "build.mjs"
Cohesion: 0.22
Nodes (7): config, configPath, diagnostics, parsed, program, typescript@6.0.3, typescript

### Community 55 - "ollama-generator.ts"
Cohesion: 0.15
Nodes (15): removeCopiedInstructions(), pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), simplerWordingInstructions, simplerWordingSchema, wordingInput(), FactPassage (+7 more)

### Community 57 - "StudioStore"
Cohesion: 0.15
Nodes (6): DocumentTypesModule, ExportsModule, PersistenceModule, migrationFiles(), StudioStore, 0. Establish the baseline

### Community 58 - "studio-telemetry.ts"
Cohesion: 0.10
Nodes (16): generationObserver, generationTracer, logger, requestLogger, requestTracer, sdkLogger, StudioTelemetry, createTracer() (+8 more)

### Community 60 - "Notifications"
Cohesion: 0.16
Nodes (5): Notifications, GenerationTracker, isActive(), JobSummary, summarizeJob()

### Community 61 - "postgres-audit-records.ts"
Cohesion: 0.12
Nodes (14): AuditController, AuditModule, AuditRecords, AuditService, AuditResult, orderBy, PostgresAuditRecords, AuditPage (+6 more)

### Community 63 - ".upload"
Cohesion: 0.07
Nodes (10): Chunk, SourceRow, ClassLibrary, ClassLibraryController, LibraryClassrooms, Upload, PendingFile, ClassroomsApi (+2 more)

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "document-types-manager.ts"
Cohesion: 0.11
Nodes (21): initializeLocale(), interfaceLocale, requested, ClassDocuments, emptyClass, example, Form, RemoteTablePage (+13 more)

### Community 70 - "ollama-grader.ts"
Cohesion: 0.15
Nodes (15): Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 0 · Prepare the branch, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation (+7 more)

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.13
Nodes (16): api, directory, client, port, server, client, start(), terminalJob() (+8 more)

### Community 74 - "api/src/main.ts"
Cohesion: 0.13
Nodes (15): AppModule, localOnly(), bootstrap(), logger, logger, watchParentProcess(), logger, retryDelays (+7 more)

### Community 75 - "postgres-documents.ts"
Cohesion: 0.11
Nodes (12): ContextRow, contextView(), DocumentRow, PostgresDocuments, RevisionRow, decode(), now(), DocumentPage (+4 more)

### Community 76 - "assessment-brief.ts"
Cohesion: 0.28
Nodes (9): Section, evidenceFor(), GenerationControls, HlmCheckbox, HlmField, HlmInput, HlmNativeSelect, HlmRadio (+1 more)

### Community 77 - "http/application-error.ts"
Cohesion: 0.29
Nodes (3): ApplicationErrorFilter, statusByKind, @nestjs/core

### Community 78 - "generation-requests.ts"
Cohesion: 0.31
Nodes (5): generationParameters(), generationPromptVersion(), PROMPT_VERSION, GenerationRequests, CloudReview

### Community 81 - "source-storage.ts"
Cohesion: 0.21
Nodes (5): GradingModule, GRADING_PROVIDER, extractFile(), LocalSourceFiles, readSubmission()

### Community 82 - "src/application-error.ts"
Cohesion: 0.16
Nodes (16): ProviderError, defaultSampling, canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, ChatRequest (+8 more)

### Community 83 - "compare-versions.ts"
Cohesion: 0.23
Nodes (6): compare(), fields, locate(), Located, orderAmongShared(), VersionComparison

### Community 84 - "AuditPage"
Cohesion: 0.09
Nodes (4): AuditRow, AuditDetailSheet, AuditPage, AuditRecord

### Community 85 - "Responsibilities and dependencies"
Cohesion: 0.29
Nodes (7): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Responsibilities and dependencies, Testing and quality gates, Working in this repository

### Community 90 - ".export"
Cohesion: 0.15
Nodes (3): ExportDocument, ExportDocumentReader, ExportsController

### Community 91 - "Classroom Studio design system"
Cohesion: 0.33
Nodes (6): Classroom Studio design system, Foundation, Frontend checks, Page layout and tables, Shared Angular components, Status and feedback

### Community 95 - "icon.ts"
Cohesion: 0.24
Nodes (5): DocumentTabs, documentTabs, workspaceTabs, IconName, icons

### Community 97 - "postgres-database.ts"
Cohesion: 0.33
Nodes (4): logger, migrationDirectory, pg@^8.23.1, pg

### Community 99 - "source-storage.ts"
Cohesion: 0.14
Nodes (7): SourceProcessor, ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage, SourceToCopy, SourceTransactions

### Community 100 - "grading.service.ts"
Cohesion: 0.21
Nodes (9): checkMapping(), conflict(), empty(), GradingStore, mapAnswers(), requireValid(), rubric(), score() (+1 more)

### Community 101 - "brief.ts"
Cohesion: 0.14
Nodes (8): abiturTaskExample, isExamPlan(), kinds, renumberTaskWarning(), singleTaskReference(), topicTextLimit, warningLengthLimit, warningTaskNumber()

### Community 109 - "classrooms.service.ts"
Cohesion: 0.39
Nodes (5): ClassroomRow, LessonRow, Classroom, Lesson, LessonInput

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 641 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **41 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `DocumentContextInput`, `Source`, `document-types-manager.ts`, `.publish`, `brief.ts`, `src/index.ts`, `.change`, `.flush`, `assessment-brief.ts`, `Assessment`, `@angular/core`, `classrooms-page.ts`, `Revision`, `src/application-error.ts`, `Responsibilities and dependencies`, `Notifications`, `SourceMaterials`, `icon.ts`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DocumentContextInput` be split into smaller, more focused modules?**
  _Cohesion score 0.10365853658536585 - nodes in this community are weakly interconnected._
- **Why does `ApplicationError` connect `ApplicationError` to `DocumentContextInput`, `studio.controller.ts`, `generation-sources.ts`, `Assessment`, `DocumentTypesManager`, `PostgresDatabase`, `app.module.ts`, `postgres-grading-store.ts`, `sources.service.ts`, `StudioStore`, `.upload`, `ApplicationError`, `postgres-documents.ts`, `http/application-error.ts`, `generation-requests.ts`, `ClassroomsService`, `src/application-error.ts`, `Revision`, `PostgresGradingStore`, `grading.service.ts`, `classrooms.service.ts`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.05398110661268556 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `@angular/core` to `document-types-manager.ts`, `package.json`, `src/index.ts`, `hlm.ts`, `assessment-brief.ts`, `dependencies`, `classrooms-page.ts`, `icon.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `check` be split into smaller, more focused modules?**
  _Cohesion score 0.0907103825136612 - nodes in this community are weakly interconnected._