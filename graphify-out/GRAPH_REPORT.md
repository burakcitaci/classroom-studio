# Graph Report - classroom-studio  (2026-12-28)

## Corpus Check
- 225 files · ~147,369 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 18 file(s) not represented in the graph (top: .css 10, (none) 6, .toml 1)

## Summary
- 2280 nodes · 5926 edges · 105 communities (69 shown, 36 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 391 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e08e72f5`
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
- PostgresDocuments
- Job
- compiler Options
- verify Configuration
- DocumentFiling
- web/tsconfig.json Configuration
- nx.json Configuration
- PostgresGenerationJobs
- DocumentTypesManager
- StudioStore
- postgres
- assessment-export.ts
- ClassLibraryPanel
- app.module.ts
- scripts Configuration
- compiler Options
- class-chat.ts
- postgres-documents.ts
- generation-quality.test.mjs
- generation.service.ts
- AssessmentEditor
- .enqueue
- ollama-adapters.test.mjs
- document-types-manager.ts
- GradingStore
- workspace-store.ts
- AI-assisted exam grading
- .flush
- sources.service.ts
- classrooms.ts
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
- Responsibilities and dependencies
- SimplerWording
- GenerationTracker
- postgres-audit-records.ts
- SourcesController
- Settings
- SourcesService
- .prettierrc.json
- Source
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- audit-page.ts
- AssessmentBrief
- postgres-grading-store.ts
- smoke-ollama.mjs
- grading.service.ts
- .change
- Question
- Notifications
- assessment-brief.ts
- DocumentsController
- VectorIndex
- Source
- PostgresClassrooms
- grading.module.ts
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
- .export
- @opentelemetry/api-logs
- build.mjs
- Submissions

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
- `Review findings` --references--> `Chunk`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/postgres-sources.ts
- `2 · Persist grading separately from exam editing` --references--> `StudioStore`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/persistence/studio-store.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts
- `7 · Build the teacher workflow` --references--> `WorkspaceAutosave`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/web/src/app/features/workspace/workspace-autosave.ts

## Import Cycles
- None detected.

## Communities (105 total, 36 thin omitted)

### Community 0 - "StudioDocument"
Cohesion: 0.15
Nodes (4): DocumentsService, DocumentWorkspace, DocumentContextInput, StudioDocument

### Community 2 - "GradingController"
Cohesion: 0.18
Nodes (3): GradingController, scope(), write()

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (43): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+35 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "ApplicationError"
Cohesion: 0.09
Nodes (6): ApplicationError, ClassroomRepository, ClassroomsService, LessonRow, ClassroomInput, LessonInput

### Community 8 - "source-storage.ts"
Cohesion: 0.15
Nodes (5): ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage, SourceTransactions

### Community 9 - "ollama-generator.ts"
Cohesion: 0.21
Nodes (12): removeCopiedInstructions(), pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), wordingInput(), FactPassage, GenerationContext, OllamaClient (+4 more)

### Community 10 - "StudioController"
Cohesion: 0.13
Nodes (5): geminiSetup, sampleSchema, StudioController, StudioModels, 5. Finish composition and enforce dependencies

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "retrieval.ts"
Cohesion: 0.13
Nodes (19): factPassages(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), SourceRequest, closeText(), cosine(), DemoIndex (+11 more)

### Community 13 - "PostgresDocuments"
Cohesion: 0.14
Nodes (5): contextView(), PostgresDocuments, decode(), now(), DocumentActivity

### Community 14 - "Job"
Cohesion: 0.12
Nodes (8): simplerWordingInstructions, simplerWordingSchema, simplifyWording(), GenerationJob, GenerationJobs, GenerationObserver, GenerationService, Job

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

### Community 20 - "PostgresGenerationJobs"
Cohesion: 0.14
Nodes (4): JobClaim, jobFromRow(), PostgresGenerationJobs, encode()

### Community 21 - "DocumentTypesManager"
Cohesion: 0.09
Nodes (11): DocumentTypesController, updateSchema, DocumentTypesModule, DocumentTypeRepository, DocumentTypesService, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes (+3 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.21
Nodes (14): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+6 more)

### Community 25 - "ClassLibraryPanel"
Cohesion: 0.13
Nodes (5): PositionedTopic, ClassLibraryPanel, PendingFile, ClassMaterialInput, ClassTopic

### Community 26 - "app.module.ts"
Cohesion: 0.10
Nodes (20): ClassroomsModule, StudioConfigModule, StudioConfig, DocumentsModule, ExportsModule, GenerationModule, CloudReview, GradingModule (+12 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "class-chat.ts"
Cohesion: 0.21
Nodes (9): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), ClassChatReply, ClassChatRequest, classroomSchema (+1 more)

### Community 30 - "postgres-documents.ts"
Cohesion: 0.17
Nodes (8): ClassroomRow, logger, migrationDirectory, migrationFiles(), ContextRow, DocumentRow, documentKind(), settingsSchema

### Community 31 - "generation-quality.test.mjs"
Cohesion: 0.07
Nodes (4): nodeImports(), runtimePath(), visit(), context()

### Community 32 - "generation.service.ts"
Cohesion: 0.10
Nodes (23): ModelAssessment, modelAssessmentSchema, ModelQuestion, replacementQuestionSchema, InvalidAssessmentError, validateAssessment(), DemoGenerator, ecosystem (+15 more)

### Community 33 - "AssessmentEditor"
Cohesion: 0.08
Nodes (3): AssessmentEditor, applyQuestionPreview(), RubricRow

### Community 37 - "document-types-manager.ts"
Cohesion: 0.24
Nodes (6): generationAuditTitle, HlmButton, HlmSheet, TeacherDialog, StudioToaster, @spartan-ng/brain

### Community 38 - "GradingStore"
Cohesion: 0.09
Nodes (3): GradingApi, GradingStore, Paper

### Community 39 - "workspace-store.ts"
Cohesion: 0.20
Nodes (9): ApiError, RequestOptions, StudioApi, gradingCopy, PaperRow, Copy, ReviewMode, SubmissionRow (+1 more)

### Community 40 - "AI-assisted exam grading"
Cohesion: 0.10
Nodes (18): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+10 more)

### Community 43 - "sources.service.ts"
Cohesion: 0.13
Nodes (17): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), normalize() (+9 more)

### Community 44 - "classrooms.ts"
Cohesion: 0.23
Nodes (10): archiveSchema, classChatSchema, classMaterialSchema, classTopicSchema, lessonSchema, LibraryMaterial, DocumentContext, ClassMaterial (+2 more)

### Community 45 - "dependencies"
Cohesion: 0.05
Nodes (39): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+31 more)

### Community 47 - "classrooms-page.ts"
Cohesion: 0.12
Nodes (10): ClassDocuments, ClassroomsApi, emptyClass, example, Form, downloadJson(), Classroom, ClassroomDetail (+2 more)

### Community 48 - "DocumentsApi"
Cohesion: 0.08
Nodes (3): Copy, DocumentsApi, Working

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 53 - "api/src/main.ts"
Cohesion: 0.10
Nodes (18): AppModule, generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger, logger (+10 more)

### Community 55 - "DocumentTypesManager"
Cohesion: 0.15
Nodes (3): DocumentTypesManager, DocumentTypesStore, DocumentType

### Community 57 - "Revision"
Cohesion: 0.16
Nodes (3): RevisionRow, VersionHistory, Revision

### Community 58 - "Responsibilities and dependencies"
Cohesion: 0.14
Nodes (7): Responsibilities and dependencies, GenerationWorker, BackgroundQueue, logger, retryDelays, SourceProcessor, SourceWorker

### Community 60 - "GenerationTracker"
Cohesion: 0.19
Nodes (4): GenerationTracker, isActive(), JobSummary, summarizeJob()

### Community 61 - "postgres-audit-records.ts"
Cohesion: 0.09
Nodes (16): AuditController, AuditModule, AuditRecords, AuditService, AuditResult, AuditRow, orderBy, PostgresAuditRecords (+8 more)

### Community 63 - "Settings"
Cohesion: 0.26
Nodes (6): ExportData, StudentMaterial, DraftReview, selectSources(), Assessment, Settings

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "audit-page.ts"
Cohesion: 0.12
Nodes (28): initializeLocale(), interfaceLocale, requested, numberFormat, durationFormat, numberFormat, documentTabs, workspaceTabs (+20 more)

### Community 70 - "postgres-grading-store.ts"
Cohesion: 0.40
Nodes (5): ListRecord, RecordData, NewPaper, PaperReview, PaperSummary

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.12
Nodes (17): api, directory, client, port, server, client, start(), terminalJob() (+9 more)

### Community 72 - "grading.service.ts"
Cohesion: 0.23
Nodes (12): Change, checkMapping(), conflict(), aiScores(), mapAnswers(), requireValid(), score(), validateReview() (+4 more)

### Community 74 - "Question"
Cohesion: 0.18
Nodes (4): isExamReference(), GenerationInput, Question, scoringGuidance()

### Community 76 - "assessment-brief.ts"
Cohesion: 0.23
Nodes (13): Section, evidenceFor(), GenerationControls, HlmBadge, HlmCard, HlmCheckbox, HlmField, HlmInput (+5 more)

### Community 78 - "VectorIndex"
Cohesion: 0.10
Nodes (14): ExportDocument, ExportsController, JobRow, StudioStore, 0. Establish the baseline, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities (+6 more)

### Community 79 - "Source"
Cohesion: 0.47
Nodes (4): Chunk, SourceRow, SourceToCopy, Source

### Community 80 - "PostgresClassrooms"
Cohesion: 0.11
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 81 - "grading.module.ts"
Cohesion: 0.32
Nodes (3): extractFile(), LocalSourceFiles, readSubmission()

### Community 82 - "ProviderError"
Cohesion: 0.12
Nodes (15): ProviderError, defaultSampling, ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo, localRequest() (+7 more)

### Community 83 - "ui"
Cohesion: 0.11
Nodes (11): App, rememberLocale(), labels, ui(), compare(), fields, locate(), Located (+3 more)

### Community 84 - "AuditPage"
Cohesion: 0.09
Nodes (3): AuditDetailSheet, AuditPage, AuditRecord

### Community 85 - "assessment-validation.ts"
Cohesion: 0.16
Nodes (26): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder() (+18 more)

### Community 91 - "src/index.ts"
Cohesion: 0.07
Nodes (30): canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, abiturTaskExample, Brief, briefSchema (+22 more)

### Community 92 - "grading.service.ts"
Cohesion: 0.07
Nodes (27): Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, GenerationApi, 0 · Prepare the branch, 1 · Define the grading contract and deterministic rules (+19 more)

### Community 93 - "Settings"
Cohesion: 0.17
Nodes (9): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, ClassDocumentSelection, ClassLibrary, DocumentPage, DocumentSearch, countWordingChanges() (+1 more)

### Community 96 - "ref_node_crypto"
Cohesion: 0.09
Nodes (8): docx@9.15.3, docx, @playwright/test, pdf(), pdfStream(), readZip(), word(), ensureDocumentTypes()

### Community 97 - "documents.controller.ts"
Cohesion: 0.07
Nodes (29): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+21 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.22
Nodes (5): empty(), GradingService, GradingStore, Scope, rubric()

### Community 105 - "build.mjs"
Cohesion: 0.22
Nodes (7): config, configPath, diagnostics, parsed, program, typescript@6.0.3, typescript

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 656 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **36 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `StudioDocument`, `Source`, `audit-page.ts`, `document-types-manager.ts`, `.publish`, `workspace-store.ts`, `grading.service.ts`, `.change`, `.flush`, `assessment-brief.ts`, `classrooms-page.ts`, `Source`, `assessment-export.ts`, `Revision`, `Responsibilities and dependencies`, `src/index.ts`, `GenerationTracker`, `Settings`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `StudioDocument` be split into smaller, more focused modules?**
  _Cohesion score 0.14814814814814814 - nodes in this community are weakly interconnected._
- **Why does `ApplicationError` connect `ApplicationError` to `StudioDocument`, `.run`, `StudioController`, `PostgresDocuments`, `DocumentTypesManager`, `StudioStore`, `app.module.ts`, `class-chat.ts`, `postgres-documents.ts`, `generation.service.ts`, `sources.service.ts`, `SourcesController`, `Settings`, `SourcesService`, `postgres-grading-store.ts`, `grading.service.ts`, `VectorIndex`, `Source`, `.save`, `Settings`, `documents.controller.ts`, `grading.service.ts`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.05873015873015873 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `workspace-store.ts` to `audit-page.ts`, `document-types-manager.ts`, `package.json`, `hlm.ts`, `assessment-brief.ts`, `dependencies`, `classrooms-page.ts`, `DocumentsApi`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `.run` be split into smaller, more focused modules?**
  _Cohesion score 0.10344827586206896 - nodes in this community are weakly interconnected._