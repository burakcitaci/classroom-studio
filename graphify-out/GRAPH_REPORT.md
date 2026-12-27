# Graph Report - classroom-studio  (2026-12-27)

## Corpus Check
- 206 files · ~128,296 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 9, (none) 6, .example 1)

## Summary
- 2046 nodes · 5272 edges · 95 communities (61 shown, 34 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 336 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `108f864e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DocumentContextInput
- WorkspaceStore
- .upload
- .run
- package.json
- DataTable
- Documented Teacher Workflow
- SourceWorker
- retrieval.ts
- DocumentsController
- dependencies Configuration
- hlm.ts
- generation.service.ts
- studio-telemetry.ts
- Job
- compiler Options
- verify Configuration
- DocumentFiling
- web/tsconfig.json Configuration
- nx.json Configuration
- @playwright/test
- DocumentTypesManager
- PostgresDocuments
- postgres
- assessment-export.ts
- ClassLibraryPanel
- app.module.ts
- scripts Configuration
- compiler Options
- classrooms.ts
- Responsibilities and dependencies
- StudioStore
- AssessmentEditor
- .enqueue
- ollama-adapters.test.mjs
- AuditPage
- PostgresClassrooms
- ClassroomsApi
- Classroom Studio engineering guide
- background-queues.test.mjs
- .flush
- extract-text.ts
- SourcesService
- ApplicationError
- engines
- @angular/core
- DocumentsApi
- src/index.ts
- studio-backup.mjs
- audit-page.ts
- ollama-generator.ts
- nodeImports
- CreateDocument
- qdrant-index.ts
- ClassroomsPage
- zod
- postgres-database.ts
- SimplerWording
- GenerationTracker
- postgres-audit-records.ts
- assessment-output-schema.ts
- assessment-draft-request.ts
- .prettierrc.json
- workspace-store.ts
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- classrooms-page.ts
- AssessmentBrief
- ClassroomInput
- smoke-ollama.mjs
- telemetry.test.mjs
- .change
- api/src/main.ts
- Settings
- assessment-brief.ts
- http/application-error.ts
- GenerationAudit
- ClassroomsService
- source-storage.ts
- ClassMaterialInput
- ui
- ref_node_crypto
- DocumentHeader
- GenerationControls
- Revision
- isLegacyGradingPrompt
- DocumentWorkspace
- assessment-validation.ts
- ReadinessIssue
- brief.ts

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 124 edges
2. `ApplicationError` - 60 edges
3. `Job` - 47 edges
4. `ui()` - 45 edges
5. `AssessmentEditor` - 45 edges
6. `@angular/core` - 44 edges
7. `check()` - 39 edges
8. `Settings` - 39 edges
9. `StudioStore` - 35 edges
10. `Assessment` - 33 edges

## Surprising Connections (you probably didn't know these)
- `3. Separate classroom, source, and retrieval responsibilities` --references--> `BackgroundQueue`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/background-queue.ts
- `Review findings` --references--> `ProviderError`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/application-error.ts
- `Review findings` --references--> `ClassroomsService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/classrooms/classrooms.service.ts
- `Review findings` --references--> `DocumentTypesService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/document-types/document-types.service.ts
- `Responsibilities and dependencies` --references--> `DocumentChanges`  [INFERRED]
  AGENTS.md → apps/api/src/documents/document-changes.ts

## Import Cycles
- None detected.

## Communities (95 total, 34 thin omitted)

### Community 0 - "DocumentContextInput"
Cohesion: 0.09
Nodes (14): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentsService, DocumentWorkspace, Copy, ClassDocumentSelection, ClassLibrary (+6 more)

### Community 2 - ".upload"
Cohesion: 0.14
Nodes (3): ClassLibrary, ClassLibraryController, LibraryClassrooms

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (43): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+35 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 8 - "retrieval.ts"
Cohesion: 0.13
Nodes (20): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), SourceRequest, closeText(), cosine() (+12 more)

### Community 9 - "DocumentsController"
Cohesion: 0.07
Nodes (6): ClassroomsController, DocumentsController, check(), StudioController, StudioModels, 5. Finish composition and enforce dependencies

### Community 10 - "dependencies Configuration"
Cohesion: 0.06
Nodes (31): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+23 more)

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "generation.service.ts"
Cohesion: 0.14
Nodes (14): ModelAssessment, PROMPT_VERSION, Generator, ReviewDependencies, ReviewResponse, CloudReview, ConfiguredGemini, canReviewWithGemini() (+6 more)

### Community 13 - "studio-telemetry.ts"
Cohesion: 0.13
Nodes (16): generationObserver, generationTracer, logger, createLogger(), severity, requestLogger, requestTracer, sdkLogger (+8 more)

### Community 14 - "Job"
Cohesion: 0.11
Nodes (12): GenerationJob, GenerationJobs, addUsage(), DraftReview, reviewDraft(), reviewPass(), briefLimits(), GenerationObserver (+4 more)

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

### Community 21 - "DocumentTypesManager"
Cohesion: 0.07
Nodes (9): DocumentTypeRepository, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view(), DocumentTypesManager, DocumentType (+1 more)

### Community 22 - "PostgresDocuments"
Cohesion: 0.10
Nodes (6): PostgresDatabase, PostgresDocuments, PostgresSources, decode(), encode(), now()

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.10
Nodes (17): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+9 more)

### Community 25 - "ClassLibraryPanel"
Cohesion: 0.16
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 26 - "app.module.ts"
Cohesion: 0.17
Nodes (13): ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule, GenerationModule, PersistenceModule (+5 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "classrooms.ts"
Cohesion: 0.09
Nodes (20): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, SourceMaterials, ClassChatReply (+12 more)

### Community 30 - "Responsibilities and dependencies"
Cohesion: 0.13
Nodes (8): Responsibilities and dependencies, GenerationService, GenerationWorker, BackgroundQueue, logger, retryDelays, SourceProcessor, SourceWorker

### Community 32 - "StudioStore"
Cohesion: 0.11
Nodes (14): ExportsController, migrationFiles(), Chunk, StudioStore, 0. Establish the baseline, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities (+6 more)

### Community 37 - "AuditPage"
Cohesion: 0.06
Nodes (6): AuditRow, AuditDetailSheet, AuditPage, DocumentsPage, TablePageRequest, AuditRecord

### Community 38 - "PostgresClassrooms"
Cohesion: 0.13
Nodes (5): ClassroomRow, classroomView(), LessonRow, lessonView(), PostgresClassrooms

### Community 40 - "Classroom Studio engineering guide"
Cohesion: 0.14
Nodes (12): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+4 more)

### Community 41 - "background-queues.test.mjs"
Cohesion: 0.07
Nodes (4): withStore(), teardown(), dropTestSchema(), postgresFixture()

### Community 43 - "extract-text.ts"
Cohesion: 0.14
Nodes (17): extractText(), MAX_TEXT, readEntry(), readZip(), wordText(), run(), MAX_UPLOAD, normalize() (+9 more)

### Community 45 - "ApplicationError"
Cohesion: 0.22
Nodes (8): ApplicationError, generationParameters(), generationPromptVersion(), GenerationContext, selectSources(), Evidence, Generation, ReviewFinding

### Community 47 - "@angular/core"
Cohesion: 0.16
Nodes (12): generationAuditTitle, DocumentTabs, documentTabs, workspaceTabs, HlmButton, HlmSheet, Icon, icons (+4 more)

### Community 49 - "src/index.ts"
Cohesion: 0.06
Nodes (36): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+28 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.19
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 51 - "audit-page.ts"
Cohesion: 0.14
Nodes (17): initializeLocale(), interfaceLocale, requested, numberFormat, durationFormat, numberFormat, RemoteTablePage, SortDirection (+9 more)

### Community 52 - "ollama-generator.ts"
Cohesion: 0.12
Nodes (19): ProviderError, pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), simplerWordingInstructions, simplerWordingSchema, simplifyWording(), wordingInput() (+11 more)

### Community 53 - "nodeImports"
Cohesion: 0.67
Nodes (4): nodeImports(), runtimePath(), visit(), context()

### Community 55 - "qdrant-index.ts"
Cohesion: 0.23
Nodes (6): countResponse, embeddingResponse, hitsResponse, QdrantIndex, Hit, Passage

### Community 57 - "zod"
Cohesion: 0.13
Nodes (13): DocumentTypesController, updateSchema, DocumentTypesService, enqueueSchema, editSchema, uploadSchema, noteSchema, geminiSetup (+5 more)

### Community 58 - "postgres-database.ts"
Cohesion: 0.33
Nodes (4): logger, migrationDirectory, pg@^8.23.1, pg

### Community 60 - "GenerationTracker"
Cohesion: 0.19
Nodes (4): GenerationTracker, isActive(), JobSummary, summarizeJob()

### Community 61 - "postgres-audit-records.ts"
Cohesion: 0.11
Nodes (14): AuditController, AuditModule, AuditRecords, AuditService, AuditResult, orderBy, PostgresAuditRecords, AuditPage (+6 more)

### Community 62 - "assessment-output-schema.ts"
Cohesion: 0.20
Nodes (9): modelAssessmentSchema, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization, demoWording(), questionBodySchema (+1 more)

### Community 63 - "assessment-draft-request.ts"
Cohesion: 0.28
Nodes (13): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), assessmentRequirements(), atlasPlaceholder(), requestedTaskCount() (+5 more)

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - "workspace-store.ts"
Cohesion: 0.08
Nodes (10): Notifications, ApiError, RequestOptions, StudioApi, AuditApi, DocumentTypesStore, GenerationApi, Copy (+2 more)

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "classrooms-page.ts"
Cohesion: 0.18
Nodes (13): ClassDocuments, emptyClass, example, Form, downloadJson(), designCopy, EmptyState, PageHeader (+5 more)

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.12
Nodes (10): config, configPath, diagnostics, parsed, program, api, directory, client (+2 more)

### Community 74 - "api/src/main.ts"
Cohesion: 0.13
Nodes (11): AppModule, localOnly(), bootstrap(), logger, logger, watchParentProcess(), StudioTelemetry, express@^5.1.0 (+3 more)

### Community 75 - "Settings"
Cohesion: 0.13
Nodes (9): ExportData, GenerationInput, JobClaim, jobFromRow(), PostgresGenerationJobs, Side, Assessment, Question (+1 more)

### Community 76 - "assessment-brief.ts"
Cohesion: 0.29
Nodes (13): labels, Section, evidenceFor(), HlmBadge, HlmCard, HlmCheckbox, HlmField, HlmInput (+5 more)

### Community 77 - "http/application-error.ts"
Cohesion: 0.29
Nodes (3): ApplicationErrorFilter, statusByKind, @nestjs/core

### Community 81 - "source-storage.ts"
Cohesion: 0.11
Nodes (8): extractFile(), LocalSourceFiles, ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage, SourceToCopy, SourceTransactions

### Community 82 - "ClassMaterialInput"
Cohesion: 0.33
Nodes (3): Upload, PendingFile, ClassMaterialInput

### Community 83 - "ui"
Cohesion: 0.13
Nodes (9): App, rememberLocale(), ui(), compare(), fields, locate(), Located, orderAmongShared() (+1 more)

### Community 85 - "ref_node_crypto"
Cohesion: 0.18
Nodes (12): docx, client, start(), terminalJob(), apiClient(), json(), send(), pdf() (+4 more)

### Community 89 - "Revision"
Cohesion: 0.11
Nodes (5): DocumentChanges, DocumentChangeStore, RevisionRow, VersionHistory, Revision

### Community 96 - "assessment-validation.ts"
Cohesion: 0.20
Nodes (19): afbAreas, copiesTeacherGuidance(), draftIssue(), InvalidAssessmentError, removeCopiedInstructions(), subjectGroup(), subjectLabels, validateAssessment() (+11 more)

### Community 101 - "brief.ts"
Cohesion: 0.18
Nodes (10): abiturTaskExample, briefSchema, isExamPlan(), kinds, renumberTaskWarning(), singleTaskReference(), topicTextLimit, warningLengthLimit (+2 more)

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 586 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **34 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `.change`, `DocumentContextInput`, `workspace-store.ts`, `classrooms-page.ts`, `.publish`, `brief.ts`, `.change`, `.flush`, `Settings`, `assessment-brief.ts`, `generation.service.ts`, `@angular/core`, `audit-page.ts`, `Revision`, `GenerationTracker`, `Responsibilities and dependencies`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DocumentContextInput` be split into smaller, more focused modules?**
  _Cohesion score 0.08758503401360544 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `DocumentsController` to `.enqueue`, `.upload`, `SourceWorker`, `src/index.ts`, `postgres-audit-records.ts`, `DocumentTypesManager`, `assessment-export.ts`, `zod`, `classrooms.ts`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.05110336817653891 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `@angular/core` to `DocumentContextInput`, `workspace-store.ts`, `classrooms-page.ts`, `package.json`, `dependencies Configuration`, `hlm.ts`, `assessment-brief.ts`, `audit-page.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `.upload` be split into smaller, more focused modules?**
  _Cohesion score 0.14210526315789473 - nodes in this community are weakly interconnected._