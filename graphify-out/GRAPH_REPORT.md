# Graph Report - classroom-studio  (2026-12-24)

## Corpus Check
- 201 files · ~127,040 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 9, (none) 6, .example 1)

## Summary
- 1988 nodes · 5146 edges · 103 communities (63 shown, 40 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 320 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `52d70571`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DocumentContextInput
- WorkspaceStore
- .run
- package.json
- DataTable
- Documented Teacher Workflow
- SourceWorker
- retrieval.ts
- DocumentsController
- dependencies Configuration
- hlm.ts
- StudioController
- studio-telemetry.ts
- Job
- compiler Options
- verify Configuration
- DocumentFiling
- web/tsconfig.json Configuration
- nx.json Configuration
- @playwright/test
- DocumentTypesManager
- postgres-documents.ts
- postgres
- assessment-export.ts
- ClassLibraryPanel
- app.module.ts
- scripts Configuration
- compiler Options
- classrooms.ts
- PostgresDatabase
- DocumentTypesManager
- StudioStore
- AssessmentEditor
- GenerationWorker
- ollama-adapters.test.mjs
- AuditPage
- PostgresClassrooms
- ClassroomsApi
- Classroom Studio engineering guide
- .flush
- extract-text.ts
- SourcesService
- ollama-generator.ts
- engines
- @angular/core
- DocumentsPage
- documents.controller.ts
- studio-backup.mjs
- audit-page.ts
- ProviderError
- ref_node_path
- CreateDocument
- icon.ts
- ClassroomsPage
- @nestjs/common
- postgres-database.ts
- SimplerWording
- .export
- postgres-audit-records.ts
- source-storage.ts
- src/index.ts
- Source
- .prettierrc.json
- workspace-store.ts
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- classrooms-page.ts
- AssessmentBrief
- .document
- smoke-ollama.mjs
- .change
- src/application-error.ts
- Settings
- assessment-brief.ts
- locale.ts
- documents.service.ts
- GenerationAudit
- ApplicationError
- SourceFiles
- AuditRecord
- ui
- AuditController
- ref_node_crypto
- DocumentHeader
- SourceProcessingStorage
- Revision
- audit.ts
- SourceMaterials
- StudioTelemetry
- Notifications
- DocumentWorkspace
- assessment-validation.ts
- .read
- ReadinessIssue
- documents.service.ts
- brief.ts
- AuditApi

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 127 edges
2. `ApplicationError` - 60 edges
3. `AssessmentEditor` - 45 edges
4. `ui()` - 43 edges
5. `Job` - 43 edges
6. `@angular/core` - 42 edges
7. `check()` - 39 edges
8. `Settings` - 37 edges
9. `StudioStore` - 35 edges
10. `ClassroomsPage` - 32 edges

## Surprising Connections (you probably didn't know these)
- `Review findings` --references--> `Chunk`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/postgres-sources.ts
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

## Communities (103 total, 40 thin omitted)

### Community 0 - "DocumentContextInput"
Cohesion: 0.18
Nodes (4): DocumentsService, DocumentWorkspace, DocumentContextInput, StudioDocument

### Community 1 - "WorkspaceStore"
Cohesion: 0.05
Nodes (3): WorkspaceStore, isActive(), JobSummary

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (45): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, eslint@10.14.0, nx@24.0.5 (+37 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 8 - "retrieval.ts"
Cohesion: 0.11
Nodes (21): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), SourceRequest, closeText(), cosine() (+13 more)

### Community 9 - "DocumentsController"
Cohesion: 0.08
Nodes (6): ClassroomsController, DocumentChanges, DocumentChangeStore, DocumentsController, check(), Working

### Community 10 - "dependencies Configuration"
Cohesion: 0.06
Nodes (32): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+24 more)

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "StudioController"
Cohesion: 0.14
Nodes (4): StudioController, StudioGemini, StudioModels, 5. Finish composition and enforce dependencies

### Community 13 - "studio-telemetry.ts"
Cohesion: 0.15
Nodes (13): generationObserver, generationTracer, logger, requestLogger, requestTracer, sdkLogger, createTracer(), @opentelemetry/api@1.9.0 (+5 more)

### Community 14 - "Job"
Cohesion: 0.10
Nodes (16): simplifyWording(), generationPromptVersion(), PROMPT_VERSION, GenerationJob, GenerationJobs, addUsage(), DraftReview, reviewDraft() (+8 more)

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
Cohesion: 0.10
Nodes (10): DocumentTypesController, DocumentTypesModule, DocumentTypeRepository, DocumentTypesService, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row (+2 more)

### Community 22 - "postgres-documents.ts"
Cohesion: 0.12
Nodes (8): ContextRow, DocumentRow, PostgresDocuments, RevisionRow, decode(), now(), DocumentActivity, settingsSchema

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.21
Nodes (15): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+7 more)

### Community 25 - "ClassLibraryPanel"
Cohesion: 0.15
Nodes (3): ClassLibraryPanel, PendingFile, ClassMaterialInput

### Community 26 - "app.module.ts"
Cohesion: 0.15
Nodes (13): AuditModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentsModule, ExportsModule, GenerationModule, PersistenceModule (+5 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "classrooms.ts"
Cohesion: 0.14
Nodes (16): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+8 more)

### Community 31 - "DocumentTypesManager"
Cohesion: 0.14
Nodes (3): DocumentTypesManager, DocumentTypesStore, DocumentType

### Community 32 - "StudioStore"
Cohesion: 0.15
Nodes (6): ExportDocument, ExportsController, migrationFiles(), StudioStore, 0. Establish the baseline, Review findings

### Community 33 - "AssessmentEditor"
Cohesion: 0.08
Nodes (3): AssessmentEditor, Question, RubricRow

### Community 34 - "GenerationWorker"
Cohesion: 0.06
Nodes (12): GenerationController, GenerationWorker, BackgroundQueue, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters, Backend Clean Architecture execution plan (+4 more)

### Community 38 - "PostgresClassrooms"
Cohesion: 0.13
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 40 - "Classroom Studio engineering guide"
Cohesion: 0.14
Nodes (12): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+4 more)

### Community 43 - "extract-text.ts"
Cohesion: 0.18
Nodes (12): extractText(), MAX_TEXT, readEntry(), readZip(), wordText(), run(), pdf-parse@2.4.5, saxes@6.0.0 (+4 more)

### Community 45 - "ollama-generator.ts"
Cohesion: 0.10
Nodes (29): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), ModelAssessment, ModelQuestion, markedTaskSlots() (+21 more)

### Community 47 - "@angular/core"
Cohesion: 0.24
Nodes (8): HlmButton, HlmSheet, designCopy, TeacherDialog, StudioToaster, Lesson, @angular/forms, @spartan-ng/brain

### Community 49 - "documents.controller.ts"
Cohesion: 0.15
Nodes (12): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+4 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 51 - "audit-page.ts"
Cohesion: 0.22
Nodes (13): interfaceLocale, labels, numberFormat, durationFormat, numberFormat, formatTimestamp(), HlmBadge, HlmCard (+5 more)

### Community 52 - "ProviderError"
Cohesion: 0.08
Nodes (22): ProviderError, defaultSampling, canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, ChatRequest (+14 more)

### Community 53 - "ref_node_path"
Cohesion: 0.20
Nodes (9): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+1 more)

### Community 55 - "icon.ts"
Cohesion: 0.15
Nodes (8): ClassDocuments, generationAuditTitle, DocumentTabs, documentTabs, workspaceTabs, Icon, icons, StatusBadge

### Community 57 - "@nestjs/common"
Cohesion: 0.10
Nodes (22): Responsibilities and dependencies, updateSchema, copySchema, formatSchema, enqueueSchema, GenerationRequests, editSchema, ClassLibrary (+14 more)

### Community 58 - "postgres-database.ts"
Cohesion: 0.14
Nodes (11): logger, logger, retryDelays, logger, migrationDirectory, createLogger(), severity, @opentelemetry/api-logs@0.222.0 (+3 more)

### Community 61 - "postgres-audit-records.ts"
Cohesion: 0.25
Nodes (7): AuditRecords, AuditService, AuditResult, orderBy, PostgresAuditRecords, AuditPage, AuditSearch

### Community 62 - "source-storage.ts"
Cohesion: 0.28
Nodes (7): Chunk, SourceRow, ExtractedText, PendingSource, SourceToCopy, LibraryMaterial, ClassMaterial

### Community 63 - "src/index.ts"
Cohesion: 0.11
Nodes (21): modelAssessmentSchema, replacementQuestionSchema, afbAreas, assessmentRequirements(), requestedTaskCount(), abiturTaskSlots(), assessmentMarkPlan(), task (+13 more)

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - "workspace-store.ts"
Cohesion: 0.22
Nodes (6): ApiError, RequestOptions, StudioApi, Copy, ReviewMode, @angular/core

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "classrooms-page.ts"
Cohesion: 0.17
Nodes (14): emptyClass, example, Form, RemoteTablePage, SortDirection, TableColumn, TableMenuAction, TablePageRequest (+6 more)

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 74 - "src/application-error.ts"
Cohesion: 0.12
Nodes (11): AppModule, ApplicationErrorFilter, statusByKind, localOnly(), bootstrap(), logger, watchParentProcess(), express@^5.1.0 (+3 more)

### Community 75 - "Settings"
Cohesion: 0.12
Nodes (10): ExportData, GenerationInput, JobClaim, jobFromRow(), JobRow, PostgresGenerationJobs, encode(), Side (+2 more)

### Community 76 - "assessment-brief.ts"
Cohesion: 0.26
Nodes (10): Section, evidenceFor(), GenerationControls, HlmCheckbox, HlmField, HlmInput, HlmNativeSelect, HlmRadio (+2 more)

### Community 77 - "locale.ts"
Cohesion: 0.28
Nodes (5): initializeLocale(), rememberLocale(), requested, @angular/common, @angular/platform-browser

### Community 78 - "documents.service.ts"
Cohesion: 0.18
Nodes (8): contextView(), DocumentContext, DocumentPage, DocumentSearch, DocumentSummary, documentTypeInputSchema, DocumentTypeSnapshot, documentTypeSnapshotSchema

### Community 80 - "ApplicationError"
Cohesion: 0.09
Nodes (11): ApplicationError, ClassroomRepository, ClassroomsService, PositionedTopic, ClassroomRow, LessonRow, Classroom, ClassroomInput (+3 more)

### Community 81 - "SourceFiles"
Cohesion: 0.17
Nodes (3): extractFile(), LocalSourceFiles, SourceFiles

### Community 82 - "AuditRecord"
Cohesion: 0.18
Nodes (3): AuditRow, AuditDetailSheet, AuditRecord

### Community 83 - "ui"
Cohesion: 0.14
Nodes (8): App, ui(), compare(), fields, locate(), Located, orderAmongShared(), VersionComparison

### Community 85 - "ref_node_crypto"
Cohesion: 0.15
Nodes (13): docx, client, start(), terminalJob(), apiClient(), json(), send(), pdf() (+5 more)

### Community 90 - "audit.ts"
Cohesion: 0.33
Nodes (5): AuditReviewPass, auditSearchSchema, auditSorts, AuditStage, auditStages

### Community 96 - "assessment-validation.ts"
Cohesion: 0.28
Nodes (15): atlasPlaceholder(), copiesTeacherGuidance(), draftIssue(), InvalidAssessmentError, subjectGroup(), subjectLabels, validateAssessment(), comparable() (+7 more)

### Community 100 - "documents.service.ts"
Cohesion: 0.22
Nodes (8): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, Brief, ClassDocumentSelection, ClassLibrary, countWordingChanges(), initialSettings()

### Community 101 - "brief.ts"
Cohesion: 0.18
Nodes (6): abiturTaskExample, briefSchema, isExamPlan(), isLegacyGradingPrompt(), kinds, topicTextLimit

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 553 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **40 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `Source`, `Revision`, `workspace-store.ts`, `GenerationWorker`, `classrooms-page.ts`, `.publish`, `brief.ts`, `documents.service.ts`, `DocumentContextInput`, `.change`, `.flush`, `Settings`, `assessment-brief.ts`, `Job`, `@angular/core`, `audit-page.ts`, `icon.ts`, `@nestjs/common`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.054878048780487805 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `DocumentsController` to `GenerationWorker`, `.upload`, `SourceWorker`, `StudioController`, `documents.controller.ts`, `AuditController`, `DocumentTypesManager`, `@nestjs/common`, `.export`, `classrooms.ts`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `.run` be split into smaller, more focused modules?**
  _Cohesion score 0.1471861471861472 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `workspace-store.ts` to `classrooms-page.ts`, `package.json`, `dependencies Configuration`, `hlm.ts`, `assessment-brief.ts`, `locale.ts`, `@angular/core`, `audit-page.ts`, `icon.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.060129509713228495 - nodes in this community are weakly interconnected._