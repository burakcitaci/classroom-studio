# Graph Report - classroom-studio  (2026-12-28)

## Corpus Check
- 230 files · ~150,970 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 18 file(s) not represented in the graph (top: .css 10, (none) 6, .toml 1)

## Summary
- 2323 nodes · 6091 edges · 124 communities (72 shown, 52 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 406 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5a297e5c`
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
- ApplicationError
- source-storage.ts
- ollama-generator.ts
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
- zod
- DocumentTypesManager
- api.test.mjs
- postgres
- assessment-export.ts
- ClassLibraryPanel
- app.module.ts
- scripts Configuration
- compiler Options
- class-chat.ts
- postgres-documents.ts
- generation.service.ts
- AssessmentEditor
- GenerationWorker
- ollama-adapters.test.mjs
- .publish
- document-types-manager.ts
- GradingStore
- workspace-store.ts
- AI-assisted exam grading
- .flush
- sources.service.ts
- source-storage.ts
- dependencies
- sources.module.ts
- classrooms-page.ts
- DocumentsApi
- DocumentsPage
- studio-backup.mjs
- GradingPanel
- Source
- api/src/main.ts
- CreateDocument
- DocumentTypesManager
- ClassroomsPage
- Revision
- SourceWorker
- SimplerWording
- GenerationTracker
- postgres-audit-records.ts
- SourcesController
- generation-sources.ts
- SourceCommandStorage
- .prettierrc.json
- Source
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- audit-page.ts
- AssessmentBrief
- Scope
- smoke-ollama.mjs
- grading.service.ts
- .change
- Question
- package.json
- assessment-brief.ts
- DocumentsController
- AuditRecord
- ApplicationError
- ClassroomInput
- audit.controller.ts
- ProviderError
- ui
- AuditPage
- assessment-validation.ts
- DocumentHeader
- DocumentWorkspace
- .save
- ReadinessIssue
- src/index.ts
- grading.service.ts
- Settings
- GenerationAudit
- check
- ref_node_crypto
- documents.controller.ts
- telemetry.test.mjs
- DocumentTabs
- grading.service.ts
- documents-api.ts
- ClassMaterialInput
- LessonInput
- build.mjs
- Submissions
- App
- warningTaskNumber
- http/application-error.ts
- class-library.controller.ts
- afbTargets
- audit.ts
- @angular/localize
- fflate
- @opentelemetry/sdk-node
- saxes
- tw-animate-css@1.4.0
- @angular/build@22.2.6
- nx@24.0.5
- postcss@^8.5.0
- @types/multer@2.3.0
- typescript

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 129 edges
2. `ApplicationError` - 70 edges
3. `check()` - 50 edges
4. `@angular/core` - 50 edges
5. `AssessmentEditor` - 47 edges
6. `Job` - 47 edges
7. `ui()` - 45 edges
8. `StudioStore` - 39 edges
9. `Settings` - 39 edges
10. `Revision` - 37 edges

## Surprising Connections (you probably didn't know these)
- `2 · Persist grading separately from exam editing` --references--> `StudioStore`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/persistence/studio-store.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts
- `7 · Build the teacher workflow` --references--> `WorkspaceAutosave`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/web/src/app/features/workspace/workspace-autosave.ts
- `Review findings` --references--> `ProviderError`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/application-error.ts
- `Review findings` --references--> `ClassroomsService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/classrooms/classrooms.service.ts

## Import Cycles
- None detected.

## Communities (124 total, 52 thin omitted)

### Community 0 - "StudioDocument"
Cohesion: 0.16
Nodes (5): DocumentsService, DocumentWorkspace, DocumentContextInput, countWordingChanges(), StudioDocument

### Community 3 - ".run"
Cohesion: 0.07
Nodes (4): classroomView(), lessonView(), PostgresClassrooms, PostgresSourceStorage

### Community 4 - "package.json"
Cohesion: 0.07
Nodes (26): devDependencies, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, @nx/angular@24.0.5, @playwright/test@1.65.0, @schematics/angular@22.2.6, tailwindcss@4.3.5 (+18 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 8 - "source-storage.ts"
Cohesion: 0.10
Nodes (9): extractFile(), LocalSourceFiles, readSubmission(), SourceProcessor, ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage (+1 more)

### Community 9 - "ollama-generator.ts"
Cohesion: 0.11
Nodes (26): ModelAssessment, modelAssessmentSchema, ModelQuestion, replacementQuestionSchema, removeCopiedInstructions(), DemoGenerator, ecosystem, localization (+18 more)

### Community 10 - "StudioController"
Cohesion: 0.13
Nodes (4): StudioController, StudioGemini, StudioModels, 5. Finish composition and enforce dependencies

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "retrieval.ts"
Cohesion: 0.12
Nodes (19): countResponse, embeddingResponse, hitsResponse, QdrantIndex, closeText(), cosine(), DemoIndex, formatId() (+11 more)

### Community 13 - "Settings"
Cohesion: 0.06
Nodes (15): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Responsibilities and dependencies, Testing and quality gates, Working in this repository, PostgresDatabase (+7 more)

### Community 14 - "Job"
Cohesion: 0.08
Nodes (13): GenerationInput, GenerationJob, GenerationJobs, JobClaim, DraftReview, briefLimits(), GenerationObserver, GenerationService (+5 more)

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

### Community 20 - "zod"
Cohesion: 0.12
Nodes (14): updateSchema, assessmentDraftInstructions, enqueueSchema, Params, PrivateResponse, editSchema, documentTypeInputSchema, createPaperSchema (+6 more)

### Community 21 - "DocumentTypesManager"
Cohesion: 0.07
Nodes (11): DocumentTypesController, DocumentTypesModule, DocumentTypeRepository, DocumentTypesService, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row (+3 more)

### Community 22 - "api.test.mjs"
Cohesion: 0.16
Nodes (14): docx@9.15.3, docx, client, start(), terminalJob(), apiClient(), json(), send() (+6 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.10
Nodes (18): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+10 more)

### Community 25 - "ClassLibraryPanel"
Cohesion: 0.16
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 26 - "app.module.ts"
Cohesion: 0.12
Nodes (17): AuditModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentsModule, ExportsModule, GenerationModule, GradingModule (+9 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "class-chat.ts"
Cohesion: 0.20
Nodes (13): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+5 more)

### Community 30 - "postgres-documents.ts"
Cohesion: 0.15
Nodes (11): ClassroomRow, logger, migrationDirectory, migrationFiles(), ContextRow, DocumentRow, now(), geminiSetup (+3 more)

### Community 32 - "generation.service.ts"
Cohesion: 0.36
Nodes (7): defaultSampling, generationPromptVersion(), PROMPT_VERSION, addUsage(), reviewDraft(), reviewPass(), ReviewResponse

### Community 33 - "AssessmentEditor"
Cohesion: 0.10
Nodes (3): AssessmentEditor, applyQuestionPreview(), RubricRow

### Community 34 - "GenerationWorker"
Cohesion: 0.07
Nodes (11): GenerationController, GenerationWorker, BackgroundQueue, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters, Backend Clean Architecture execution plan (+3 more)

### Community 35 - "ollama-adapters.test.mjs"
Cohesion: 0.08
Nodes (3): text(), generator, transportOutput

### Community 37 - "document-types-manager.ts"
Cohesion: 0.26
Nodes (5): HlmButton, HlmSheet, TeacherDialog, StudioToaster, @spartan-ng/brain

### Community 38 - "GradingStore"
Cohesion: 0.09
Nodes (3): GradingApi, GradingStore, Paper

### Community 39 - "workspace-store.ts"
Cohesion: 0.14
Nodes (13): ApiError, RequestOptions, StudioApi, studentCopy, gradingCopy, PaperRow, PaperStudent, Copy (+5 more)

### Community 40 - "AI-assisted exam grading"
Cohesion: 0.10
Nodes (19): Classroom Studio design system, Foundation, Frontend checks, Page layout and tables, Shared Angular components, Status and feedback, 0 · Prepare the branch, 1. Start with this acceptance test (+11 more)

### Community 43 - "sources.service.ts"
Cohesion: 0.17
Nodes (15): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), MAX_UPLOAD (+7 more)

### Community 44 - "source-storage.ts"
Cohesion: 0.27
Nodes (5): SourceToCopy, LibraryMaterial, ClassMaterial, roles, SourceStatus

### Community 45 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/platform-browser@22.2.5, clsx@2.1.1 (+20 more)

### Community 46 - "sources.module.ts"
Cohesion: 0.12
Nodes (6): Chunk, SourceRow, ClassLibrary, ClassLibraryController, LibraryClassrooms, Review findings

### Community 47 - "classrooms-page.ts"
Cohesion: 0.09
Nodes (14): ClassDocuments, ClassStudents, StudentRow, ClassroomsApi, emptyClass, example, Form, TableColumn (+6 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 53 - "api/src/main.ts"
Cohesion: 0.09
Nodes (21): AppModule, generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger, logger (+13 more)

### Community 55 - "DocumentTypesManager"
Cohesion: 0.15
Nodes (3): DocumentTypesManager, DocumentTypesStore, DocumentType

### Community 57 - "Revision"
Cohesion: 0.20
Nodes (3): RevisionRow, VersionHistory, Revision

### Community 60 - "GenerationTracker"
Cohesion: 0.17
Nodes (4): Notifications, GenerationTracker, isActive(), JobSummary

### Community 61 - "postgres-audit-records.ts"
Cohesion: 0.26
Nodes (7): AuditRecords, AuditResult, AuditRow, orderBy, PostgresAuditRecords, AuditPage, AuditSearch

### Community 63 - "generation-sources.ts"
Cohesion: 0.16
Nodes (10): factPassages(), isExamReference(), GenerationRequests, CloudReview, GenerationSource, GenerationSourceReader, prepareGenerationSources(), SourceRequest (+2 more)

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - "Source"
Cohesion: 0.11
Nodes (3): RagMode, Source, SourceRole

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "audit-page.ts"
Cohesion: 0.12
Nodes (21): initializeLocale(), requested, generationAuditTitle, documentTabs, RemoteTablePage, SortDirection, TableMenuAction, TableRecord (+13 more)

### Community 69 - "AssessmentBrief"
Cohesion: 0.12
Nodes (3): AssessmentBrief, isLegacyGradingPrompt(), defaultInclusions

### Community 70 - "Scope"
Cohesion: 0.20
Nodes (8): ListRecord, RecordData, Scope, PostgresGradingStore, NewPaper, PaperHeader, PaperReview, PaperSummary

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 72 - "grading.service.ts"
Cohesion: 0.23
Nodes (12): Change, checkMapping(), empty(), paperHeader(), aiScores(), mapAnswers(), requireValid(), rubric() (+4 more)

### Community 75 - "package.json"
Cohesion: 0.11
Nodes (17): reflect-metadata@0.2.2, rxjs@7.8.2, tslib@2.9.1, yauzl@3.4.0, concurrently@10.0.7, engines, node, name (+9 more)

### Community 76 - "assessment-brief.ts"
Cohesion: 0.24
Nodes (12): Section, evidenceFor(), GenerationControls, HlmBadge, HlmCheckbox, HlmField, HlmInput, HlmNativeSelect (+4 more)

### Community 81 - "audit.controller.ts"
Cohesion: 0.22
Nodes (3): AuditController, AuditService, auditSearchSchema

### Community 82 - "ProviderError"
Cohesion: 0.13
Nodes (15): ProviderError, modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, ChatRequest, chatResponse, installedModels (+7 more)

### Community 83 - "ui"
Cohesion: 0.13
Nodes (17): interfaceLocale, labels, ui(), AuditApi, numberFormat, durationFormat, numberFormat, compare() (+9 more)

### Community 85 - "assessment-validation.ts"
Cohesion: 0.14
Nodes (28): assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount() (+20 more)

### Community 91 - "src/index.ts"
Cohesion: 0.11
Nodes (19): abiturTaskExample, briefSchema, kinds, topicTextLimit, warningLengthLimit, DocumentSummary, DocumentTypeSnapshot, documentTypeSnapshotSchema (+11 more)

### Community 92 - "grading.service.ts"
Cohesion: 0.13
Nodes (18): Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 1 · Define the grading contract and deterministic rules, 5 · Add a narrow, local grading provider, answers (+10 more)

### Community 93 - "Settings"
Cohesion: 0.23
Nodes (6): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, ClassDocumentSelection, ClassLibrary, initialSettings()

### Community 97 - "documents.controller.ts"
Cohesion: 0.14
Nodes (13): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+5 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.19
Nodes (4): conflict(), GradingService, GradingStore, PaperIdentity

### Community 101 - "documents-api.ts"
Cohesion: 0.20
Nodes (5): Copy, DocumentPage, DocumentSearch, DocumentActivity, Working

### Community 102 - "ClassMaterialInput"
Cohesion: 0.24
Nodes (3): Upload, PendingFile, ClassMaterialInput

### Community 105 - "build.mjs"
Cohesion: 0.18
Nodes (9): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+1 more)

### Community 108 - "warningTaskNumber"
Cohesion: 0.25
Nodes (3): renumberTaskWarning(), singleTaskReference(), warningTaskNumber()

### Community 109 - "http/application-error.ts"
Cohesion: 0.29
Nodes (3): ApplicationErrorFilter, statusByKind, @nestjs/core

### Community 110 - "class-library.controller.ts"
Cohesion: 0.33
Nodes (4): uploadSchema, classMaterialSchema, @nestjs/platform-express@12.4.2, @nestjs/platform-express

### Community 113 - "audit.ts"
Cohesion: 0.40
Nodes (4): AuditReviewPass, auditSorts, AuditStage, auditStages

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 666 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **52 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `StudioDocument`, `Source`, `audit-page.ts`, `document-types-manager.ts`, `.publish`, `workspace-store.ts`, `grading.service.ts`, `.change`, `.flush`, `assessment-brief.ts`, `Settings`, `Job`, `classrooms-page.ts`, `ProviderError`, `ui`, `Revision`, `GenerationTracker`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.05547652916073969 - nodes in this community are weakly interconnected._
- **Why does `ApplicationError` connect `ApplicationError` to `StudioDocument`, `ApplicationError`, `ollama-generator.ts`, `StudioController`, `Settings`, `Job`, `zod`, `DocumentTypesManager`, `app.module.ts`, `class-chat.ts`, `postgres-documents.ts`, `sources.service.ts`, `source-storage.ts`, `generation-sources.ts`, `SourceCommandStorage`, `Scope`, `grading.service.ts`, `.save`, `Settings`, `grading.service.ts`, `ClassMaterialInput`, `http/application-error.ts`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `.run` be split into smaller, more focused modules?**
  _Cohesion score 0.0666049953746531 - nodes in this community are weakly interconnected._
- **Why does `AssessmentEditor` connect `AssessmentEditor` to `AssessmentBrief`, `document-types-manager.ts`, `Question`, `assessment-brief.ts`, `warningTaskNumber`, `.changeTasks`, `afbTargets`, `assessment-validation.ts`, `ReadinessIssue`, `GenerationTracker`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07407407407407407 - nodes in this community are weakly interconnected._