# Graph Report - classroom-studio  (2026-12-22)

## Corpus Check
- 199 files · ~120,311 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 9, (none) 6, .example 1)

## Summary
- 1959 nodes · 5078 edges · 96 communities (64 shown, 32 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 319 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b083ea38`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DocumentContextInput
- WorkspaceStore
- zod
- PostgresClassrooms
- devDependencies
- DataTable
- Documented Teacher Workflow
- SourceWorker
- retrieval.ts
- DocumentsController
- dependencies Configuration
- hlm.ts
- StudioController
- api/src/main.ts
- Job
- compiler Options
- verify Configuration
- DocumentFiling
- web/tsconfig.json Configuration
- nx.json Configuration
- @playwright/test
- postgres-document-types.ts
- postgres-documents.ts
- postgres
- assessment-export.ts
- class-chat.ts
- app.module.ts
- scripts Configuration
- compiler Options
- Generator
- PostgresDatabase
- audit-page.ts
- documents.controller.ts
- AssessmentEditor
- GenerationWorker
- ollama-adapters.test.mjs
- engines
- AuditPage
- Responsibilities and dependencies
- classrooms-page.ts
- Classroom Studio engineering guide
- background-queues.test.mjs
- StudioStore
- generation.service.ts
- ApplicationError
- src/index.ts
- documents.service.ts
- check
- DocumentsPage
- ClassMaterialInput
- studio-backup.mjs
- document-workspace.ts
- .run
- ref_node_path
- CreateDocument
- Settings
- ClassroomsPage
- audit.controller.ts
- documents.service.ts
- SimplerWording
- .export
- ClassLibraryPanel
- Question
- assessment-draft-request.ts
- DocumentTypesController
- .prettierrc.json
- @angular/core
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- document-types-manager.ts
- AssessmentBrief
- assessment-validation.ts
- source-storage.ts
- DocumentWorkspace
- postgres-database.ts
- Settings
- assessment-brief.ts
- qdrant-index.ts
- extract-text.ts
- GenerationAudit
- classrooms.service.ts
- SourceProcessingStorage
- DocumentTypesManager
- compare-versions.ts
- classrooms.ts
- ref_node_crypto
- http/application-error.ts
- ClassroomsApi
- SourceMaterials
- brief.ts
- api/src/main.ts
- DocumentType
- App
- Notifications
- LocalSourceFiles

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 109 edges
2. `ApplicationError` - 60 edges
3. `AssessmentEditor` - 46 edges
4. `Job` - 43 edges
5. `ui()` - 42 edges
6. `@angular/core` - 40 edges
7. `check()` - 39 edges
8. `Settings` - 36 edges
9. `StudioStore` - 35 edges
10. `ClassroomsPage` - 32 edges

## Surprising Connections (you probably didn't know these)
- `Review findings` --references--> `Chunk`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/postgres-sources.ts
- `5. Finish composition and enforce dependencies` --references--> `StudioController`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/studio.controller.ts
- `Review findings` --references--> `ProviderError`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/application-error.ts
- `Review findings` --references--> `ClassroomsService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/classrooms/classrooms.service.ts
- `Review findings` --references--> `DocumentTypesService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/document-types/document-types.service.ts

## Import Cycles
- None detected.

## Communities (96 total, 32 thin omitted)

### Community 1 - "WorkspaceStore"
Cohesion: 0.05
Nodes (7): VersionHistory, WorkspaceAutosave, WorkspaceStore, Tab, Revision, Source, SourceRole

### Community 2 - "zod"
Cohesion: 0.14
Nodes (15): archiveSchema, updateSchema, enqueueSchema, GenerationController, editSchema, uploadSchema, MAX_UPLOAD, normalize() (+7 more)

### Community 3 - "PostgresClassrooms"
Cohesion: 0.10
Nodes (5): classroomView(), LessonRow, lessonView(), PostgresClassrooms, LessonInput

### Community 4 - "devDependencies"
Cohesion: 0.06
Nodes (45): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, eslint@10.14.0, nx@24.0.5 (+37 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "SourceWorker"
Cohesion: 0.14
Nodes (3): SourceProcessor, SourceWorker, SourcesController

### Community 8 - "retrieval.ts"
Cohesion: 0.13
Nodes (19): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), SourceRequest, closeText(), cosine() (+11 more)

### Community 10 - "dependencies Configuration"
Cohesion: 0.06
Nodes (32): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+24 more)

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "StudioController"
Cohesion: 0.13
Nodes (5): geminiSetup, sampleSchema, StudioController, StudioGemini, StudioModels

### Community 13 - "api/src/main.ts"
Cohesion: 0.10
Nodes (16): generationObserver, generationTracer, logger, requestLogger, requestTracer, sdkLogger, StudioTelemetry, createTracer() (+8 more)

### Community 14 - "Job"
Cohesion: 0.15
Nodes (5): GenerationJob, GenerationJobs, GenerationObserver, GenerationService, Job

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

### Community 21 - "postgres-document-types.ts"
Cohesion: 0.19
Nodes (7): DocumentTypeRepository, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view(), DocumentTypeInput

### Community 22 - "postgres-documents.ts"
Cohesion: 0.10
Nodes (10): ContextRow, contextView(), DocumentRow, PostgresDocuments, RevisionRow, decode(), now(), DocumentPage (+2 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.23
Nodes (14): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+6 more)

### Community 25 - "class-chat.ts"
Cohesion: 0.23
Nodes (9): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), ClassChatReply, ClassChatRequest, classroomSchema (+1 more)

### Community 26 - "app.module.ts"
Cohesion: 0.12
Nodes (18): ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule, GenerationModule, statusByKind (+10 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "Generator"
Cohesion: 0.10
Nodes (27): ModelAssessment, modelAssessmentSchema, ModelQuestion, replacementQuestionSchema, removeCopiedInstructions(), DemoGenerator, ecosystem, localization (+19 more)

### Community 31 - "audit-page.ts"
Cohesion: 0.22
Nodes (14): interfaceLocale, labels, ui(), numberFormat, durationFormat, numberFormat, formatTimestamp(), HlmBadge (+6 more)

### Community 32 - "documents.controller.ts"
Cohesion: 0.17
Nodes (11): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, searchSchema (+3 more)

### Community 34 - "GenerationWorker"
Cohesion: 0.07
Nodes (11): GenerationWorker, JobRow, BackgroundQueue, migrationFiles(), 0. Establish the baseline, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities (+3 more)

### Community 37 - "AuditPage"
Cohesion: 0.05
Nodes (16): AuditRecords, AuditResult, AuditRow, orderBy, PostgresAuditRecords, AuditApi, AuditDetailSheet, AuditPage (+8 more)

### Community 38 - "Responsibilities and dependencies"
Cohesion: 0.18
Nodes (3): Responsibilities and dependencies, DocumentChanges, DocumentsService

### Community 39 - "classrooms-page.ts"
Cohesion: 0.20
Nodes (11): ClassDocuments, emptyClass, example, Form, downloadJson(), designCopy, TeacherDialog, ClassroomDetail (+3 more)

### Community 40 - "Classroom Studio engineering guide"
Cohesion: 0.14
Nodes (12): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+4 more)

### Community 41 - "background-queues.test.mjs"
Cohesion: 0.07
Nodes (6): api, directory, withStore(), teardown(), dropTestSchema(), postgresFixture()

### Community 42 - "StudioStore"
Cohesion: 0.13
Nodes (9): ExportDocument, copySchema, ExportsController, formatSchema, StudioStore, Backend Clean Architecture execution plan, Baseline observed during the review, Review findings (+1 more)

### Community 43 - "generation.service.ts"
Cohesion: 0.18
Nodes (12): generationParameters(), generationPromptVersion(), PROMPT_VERSION, GenerationRequests, addUsage(), DraftReview, reviewDraft(), reviewPass() (+4 more)

### Community 44 - "ApplicationError"
Cohesion: 0.10
Nodes (5): ApplicationError, DocumentTypesService, SourceCommandStorage, Upload, SourcesService

### Community 45 - "src/index.ts"
Cohesion: 0.09
Nodes (27): Section, evidenceFor(), Copy, ReviewMode, HlmSheet, briefSchema, DocumentContext, countWordingChanges() (+19 more)

### Community 46 - "documents.service.ts"
Cohesion: 0.21
Nodes (6): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, Brief, ClassDocumentSelection, DocumentSearch

### Community 49 - "ClassMaterialInput"
Cohesion: 0.11
Nodes (8): PositionedTopic, ClassLibrary, ClassLibraryController, LibraryClassrooms, PendingFile, ClassLibrary, ClassMaterialInput, ClassTopic

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 51 - "document-workspace.ts"
Cohesion: 0.23
Nodes (7): workspaceTabs, HlmButton, Icon, icons, StatusBadge, StudioToaster, @spartan-ng/brain

### Community 53 - "ref_node_path"
Cohesion: 0.20
Nodes (9): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+1 more)

### Community 55 - "Settings"
Cohesion: 0.16
Nodes (4): DocumentChangeStore, onlyOneQuestionChanged(), StudioDocument, Working

### Community 57 - "audit.controller.ts"
Cohesion: 0.31
Nodes (3): AuditController, AuditModule, AuditService

### Community 58 - "documents.service.ts"
Cohesion: 0.12
Nodes (16): ProviderError, defaultSampling, canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, ChatRequest (+8 more)

### Community 63 - "assessment-draft-request.ts"
Cohesion: 0.25
Nodes (14): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder() (+6 more)

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - "@angular/core"
Cohesion: 0.24
Nodes (4): ApiError, RequestOptions, StudioApi, @angular/core

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "document-types-manager.ts"
Cohesion: 0.16
Nodes (12): initializeLocale(), requested, RemoteTablePage, SortDirection, TableColumn, TableMenuAction, TablePageRequest, TableRecord (+4 more)

### Community 69 - "AssessmentBrief"
Cohesion: 0.12
Nodes (3): AssessmentBrief, isExamPlan(), isLegacyGradingPrompt()

### Community 70 - "assessment-validation.ts"
Cohesion: 0.30
Nodes (14): copiesTeacherGuidance(), draftIssue(), InvalidAssessmentError, subjectGroup(), subjectLabels, validateAssessment(), comparable(), examQuestionCheck() (+6 more)

### Community 71 - "source-storage.ts"
Cohesion: 0.20
Nodes (6): Chunk, SourceRow, ExtractedText, PendingSource, SourceFiles, SourceToCopy

### Community 74 - "postgres-database.ts"
Cohesion: 0.14
Nodes (11): logger, logger, retryDelays, logger, migrationDirectory, createLogger(), severity, @opentelemetry/api-logs@0.222.0 (+3 more)

### Community 75 - "Settings"
Cohesion: 0.11
Nodes (8): ExportData, GenerationInput, JobClaim, jobFromRow(), PostgresGenerationJobs, encode(), Assessment, Settings

### Community 76 - "assessment-brief.ts"
Cohesion: 0.35
Nodes (7): GenerationControls, HlmCheckbox, HlmField, HlmInput, HlmNativeSelect, HlmRadio, HlmTextarea

### Community 77 - "qdrant-index.ts"
Cohesion: 0.23
Nodes (6): countResponse, embeddingResponse, hitsResponse, QdrantIndex, Hit, Passage

### Community 78 - "extract-text.ts"
Cohesion: 0.18
Nodes (12): extractText(), MAX_TEXT, readEntry(), readZip(), wordText(), run(), pdf-parse@2.4.5, saxes@6.0.0 (+4 more)

### Community 80 - "classrooms.service.ts"
Cohesion: 0.11
Nodes (6): ClassroomRepository, ClassroomsService, ClassroomRow, Classroom, ClassroomInput, documentKind()

### Community 83 - "compare-versions.ts"
Cohesion: 0.22
Nodes (7): compare(), fields, locate(), Located, orderAmongShared(), Side, VersionComparison

### Community 84 - "classrooms.ts"
Cohesion: 0.20
Nodes (7): classChatSchema, classMaterialSchema, classTopicSchema, lessonSchema, LibraryMaterial, ClassMaterial, SourceStatus

### Community 85 - "ref_node_crypto"
Cohesion: 0.16
Nodes (15): docx, client, port, server, client, start(), terminalJob(), apiClient() (+7 more)

### Community 89 - "brief.ts"
Cohesion: 0.27
Nodes (6): abiturTaskExample, kinds, topicTextLimit, documentTypeInputSchema, DocumentTypeSnapshot, documentTypeSnapshotSchema

### Community 90 - "api/src/main.ts"
Cohesion: 0.31
Nodes (5): AppModule, localOnly(), bootstrap(), logger, watchParentProcess()

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 539 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **32 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `Responsibilities and dependencies`, `classrooms-page.ts`, `Settings`, `assessment-brief.ts`, `src/index.ts`, `documents.service.ts`, `Job`, `document-workspace.ts`, `Settings`, `audit-page.ts`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.05003734129947722 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `DocumentTypesController`, `documents.controller.ts`, `zod`, `GenerationWorker`, `AuditPage`, `SourceWorker`, `DocumentsController`, `StudioStore`, `StudioController`, `ClassMaterialInput`, `audit.controller.ts`, `.export`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `zod` be split into smaller, more focused modules?**
  _Cohesion score 0.14 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `@angular/core` to `document-types-manager.ts`, `devDependencies`, `classrooms-page.ts`, `dependencies Configuration`, `hlm.ts`, `assessment-brief.ts`, `src/index.ts`, `document-workspace.ts`, `audit-page.ts`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `PostgresClassrooms` be split into smaller, more focused modules?**
  _Cohesion score 0.09666666666666666 - nodes in this community are weakly interconnected._