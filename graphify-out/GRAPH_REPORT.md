# Graph Report - classroom-studio  (2026-12-28)

## Corpus Check
- 224 files · ~144,562 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 18 file(s) not represented in the graph (top: .css 9, (none) 6, .toml 1)

## Summary
- 2249 nodes · 5844 edges · 105 communities (69 shown, 36 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 391 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `35825e11`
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
- source-storage.ts
- assessment-validation.ts
- StudioController
- hlm.ts
- retrieval.ts
- Assessment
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
- src/index.ts
- generation-quality.test.mjs
- generation.service.ts
- AssessmentEditor
- .enqueue
- ollama-adapters.test.mjs
- DocumentsPage
- GradingStore
- workspace-store.ts
- AI-assisted exam grading
- background-queues.test.mjs
- .flush
- sources.service.ts
- DocumentTypesManager
- dependencies
- sources.module.ts
- classrooms-page.ts
- DocumentsApi
- Revision
- studio-backup.mjs
- GradingSheet
- AuditRecord
- build.mjs
- CreateDocument
- ollama-generator.ts
- ClassroomsPage
- check
- studio-telemetry.ts
- SimplerWording
- Notifications
- postgres-audit-records.ts
- hlm-table.ts
- document-workspace.ts
- SourcesService
- .prettierrc.json
- Source
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- document-types-manager.ts
- AssessmentBrief
- Scope
- smoke-ollama.mjs
- .change
- document-types-manager.ts
- Revision
- assessment-brief.ts
- http/application-error.ts
- GenerationWorker
- AuditService
- ClassroomsService
- ui
- ProviderError
- compare-versions.ts
- AuditPage
- assessment-draft-request.ts
- DocumentHeader
- 3. Implement in order
- audit.ts
- Revision
- .export
- DocumentPage
- grading.service.ts
- .generate
- GenerationAudit
- version-history.ts
- ref_node_crypto
- @nestjs/common
- telemetry.test.mjs
- grading.service.ts
- warningTaskNumber
- ollama-grader.ts
- ClassroomInput
- ReadinessIssue

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 125 edges
2. `ApplicationError` - 68 edges
3. `check()` - 47 edges
4. `AssessmentEditor` - 47 edges
5. `Job` - 47 edges
6. `@angular/core` - 47 edges
7. `ui()` - 45 edges
8. `StudioStore` - 39 edges
9. `Settings` - 39 edges
10. `Revision` - 36 edges

## Surprising Connections (you probably didn't know these)
- `3. Separate classroom, source, and retrieval responsibilities` --references--> `BackgroundQueue`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/background-queue.ts
- `2 · Persist grading separately from exam editing` --references--> `StudioStore`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/persistence/studio-store.ts
- `7 · Build the teacher workflow` --references--> `WorkspaceAutosave`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/web/src/app/features/workspace/workspace-autosave.ts
- `Review findings` --references--> `ProviderError`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/application-error.ts
- `Review findings` --references--> `ClassroomsService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/classrooms/classrooms.service.ts

## Import Cycles
- None detected.

## Communities (105 total, 36 thin omitted)

### Community 0 - "DocumentContextInput"
Cohesion: 0.11
Nodes (10): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentsService, DocumentWorkspace, topicTextLimit, ClassDocumentSelection, DocumentContextInput (+2 more)

### Community 3 - ".run"
Cohesion: 0.06
Nodes (4): classroomView(), lessonView(), PostgresClassrooms, PostgresSourceStorage

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (43): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+35 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 8 - "source-storage.ts"
Cohesion: 0.11
Nodes (8): extractFile(), LocalSourceFiles, readSubmission(), ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage, SourceTransactions

### Community 9 - "assessment-validation.ts"
Cohesion: 0.20
Nodes (18): afbAreas, copiesTeacherGuidance(), draftIssue(), InvalidAssessmentError, subjectGroup(), subjectLabels, validateAssessment(), comparable() (+10 more)

### Community 10 - "StudioController"
Cohesion: 0.09
Nodes (11): JobRow, StudioController, StudioModels, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters, 5. Finish composition and enforce dependencies (+3 more)

### Community 11 - "hlm.ts"
Cohesion: 0.13
Nodes (17): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+9 more)

### Community 12 - "retrieval.ts"
Cohesion: 0.12
Nodes (21): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), SourceRequest, closeText(), cosine() (+13 more)

### Community 13 - "Assessment"
Cohesion: 0.13
Nodes (8): ExportData, GenerationInput, jobFromRow(), PostgresGenerationJobs, encode(), Side, Assessment, Settings

### Community 14 - "Job"
Cohesion: 0.13
Nodes (6): GenerationJob, GenerationJobs, JobClaim, GenerationObserver, GenerationService, Job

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
Cohesion: 0.18
Nodes (13): docx@9.15.3, docx, client, start(), apiClient(), json(), send(), pdf() (+5 more)

### Community 21 - "DocumentTypesManager"
Cohesion: 0.09
Nodes (10): DocumentTypesController, DocumentTypesModule, DocumentTypeRepository, DocumentTypesService, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row (+2 more)

### Community 22 - "StudioStore"
Cohesion: 0.08
Nodes (17): Responsibilities and dependencies, logger, migrationDirectory, migrationFiles(), PostgresDatabase, ContextRow, DocumentRow, Chunk (+9 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.22
Nodes (13): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+5 more)

### Community 25 - "ClassLibraryPanel"
Cohesion: 0.18
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 26 - "app.module.ts"
Cohesion: 0.10
Nodes (18): ClassroomsModule, ClassroomRow, StudioConfigModule, StudioConfig, DocumentsModule, ExportsModule, GenerationModule, CloudReview (+10 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "ApplicationError"
Cohesion: 0.14
Nodes (16): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+8 more)

### Community 30 - "src/index.ts"
Cohesion: 0.09
Nodes (24): modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, applyQuestionPreview(), abiturTaskExample, Brief, briefSchema (+16 more)

### Community 31 - "generation-quality.test.mjs"
Cohesion: 0.07
Nodes (4): nodeImports(), runtimePath(), visit(), context()

### Community 32 - "generation.service.ts"
Cohesion: 0.11
Nodes (22): ModelAssessment, modelAssessmentSchema, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization, demoWording() (+14 more)

### Community 33 - "AssessmentEditor"
Cohesion: 0.08
Nodes (3): AssessmentEditor, Question, RubricRow

### Community 38 - "GradingStore"
Cohesion: 0.10
Nodes (3): GradingApi, GradingStore, Paper

### Community 39 - "workspace-store.ts"
Cohesion: 0.12
Nodes (11): ApiError, RequestOptions, StudioApi, Copy, GenerationApi, gradingCopy, Copy, ReviewMode (+3 more)

### Community 40 - "AI-assisted exam grading"
Cohesion: 0.10
Nodes (18): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+10 more)

### Community 43 - "sources.service.ts"
Cohesion: 0.13
Nodes (18): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), normalize() (+10 more)

### Community 44 - "DocumentTypesManager"
Cohesion: 0.15
Nodes (3): DocumentTypesManager, DocumentTypesStore, DocumentType

### Community 45 - "dependencies"
Cohesion: 0.06
Nodes (36): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+28 more)

### Community 46 - "sources.module.ts"
Cohesion: 0.10
Nodes (12): ClassLibrary, ClassLibraryController, uploadSchema, LibraryClassrooms, SourceProcessor, Upload, MAX_UPLOAD, SourceWorker (+4 more)

### Community 47 - "classrooms-page.ts"
Cohesion: 0.12
Nodes (11): ClassroomsApi, emptyClass, example, Form, downloadJson(), TeacherDialog, Classroom, ClassroomDetail (+3 more)

### Community 49 - "Revision"
Cohesion: 0.14
Nodes (3): RevisionRow, VersionHistory, Revision

### Community 50 - "studio-backup.mjs"
Cohesion: 0.19
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "AuditRecord"
Cohesion: 0.18
Nodes (3): AuditRow, AuditDetailSheet, AuditRecord

### Community 53 - "build.mjs"
Cohesion: 0.22
Nodes (7): config, configPath, diagnostics, parsed, program, typescript@6.0.3, typescript

### Community 55 - "ollama-generator.ts"
Cohesion: 0.17
Nodes (16): removeCopiedInstructions(), pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), wordingInput(), generationParameters(), generationPromptVersion(), PROMPT_VERSION (+8 more)

### Community 58 - "studio-telemetry.ts"
Cohesion: 0.05
Nodes (37): AppModule, commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema (+29 more)

### Community 60 - "Notifications"
Cohesion: 0.18
Nodes (4): Notifications, GenerationTracker, isActive(), JobSummary

### Community 61 - "postgres-audit-records.ts"
Cohesion: 0.22
Nodes (7): AuditRecords, AuditResult, orderBy, PostgresAuditRecords, AuditApi, AuditPage, AuditSearch

### Community 62 - "hlm-table.ts"
Cohesion: 0.27
Nodes (10): HlmCaption, HlmTable, HlmTableContainer, HlmTBody, HlmTd, HlmTFoot, HlmTh, HlmTHead (+2 more)

### Community 63 - "document-workspace.ts"
Cohesion: 0.17
Nodes (5): generationAuditTitle, DocumentTabs, DocumentWorkspace, documentTabs, workspaceTabs

### Community 64 - "SourcesService"
Cohesion: 0.05
Nodes (8): SourceCommandStorage, SourcesController, SourcesService, PendingFile, SourceMaterials, ClassMaterialInput, LibraryMaterial, ClassMaterial

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "document-types-manager.ts"
Cohesion: 0.16
Nodes (11): initializeLocale(), interfaceLocale, rememberLocale(), requested, numberFormat, durationFormat, numberFormat, formatTimestamp() (+3 more)

### Community 70 - "Scope"
Cohesion: 0.22
Nodes (6): RecordData, Scope, PostgresGradingStore, NewPaper, PaperReview, PaperSummary

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 74 - "document-types-manager.ts"
Cohesion: 0.17
Nodes (15): RemoteTablePage, SortDirection, TableColumn, TableMenuAction, TablePageRequest, TableRecord, TableSort, HlmButton (+7 more)

### Community 75 - "Revision"
Cohesion: 0.16
Nodes (4): contextView(), PostgresDocuments, decode(), now()

### Community 76 - "assessment-brief.ts"
Cohesion: 0.25
Nodes (12): labels, Section, GenerationControls, HlmBadge, HlmCheckbox, HlmField, HlmInput, HlmNativeSelect (+4 more)

### Community 80 - "ClassroomsService"
Cohesion: 0.12
Nodes (4): ClassroomRepository, ClassroomsService, LessonRow, LessonInput

### Community 82 - "ProviderError"
Cohesion: 0.12
Nodes (15): ProviderError, defaultSampling, ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo, localRequest() (+7 more)

### Community 83 - "compare-versions.ts"
Cohesion: 0.23
Nodes (6): compare(), fields, locate(), Located, orderAmongShared(), VersionComparison

### Community 85 - "assessment-draft-request.ts"
Cohesion: 0.23
Nodes (14): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), assessmentRequirements(), atlasPlaceholder(), requestedTaskCount() (+6 more)

### Community 87 - "3. Implement in order"
Cohesion: 0.33
Nodes (6): 0 · Prepare the branch, 2 · Persist grading separately from exam editing, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 6 · Queue AI requests and recover safely, 7 · Build the teacher workflow

### Community 88 - "audit.ts"
Cohesion: 0.33
Nodes (5): AuditReviewPass, auditSearchSchema, auditSorts, AuditStage, auditStages

### Community 89 - "Revision"
Cohesion: 0.14
Nodes (7): ApplicationError, DocumentChanges, DocumentChangeStore, selectSources(), readinessIssues(), StudioDocument, Working

### Community 92 - "grading.service.ts"
Cohesion: 0.35
Nodes (9): Change, checkMapping(), conflict(), mapAnswers(), requireValid(), rubric(), score(), validateReview() (+1 more)

### Community 95 - "version-history.ts"
Cohesion: 0.21
Nodes (9): evidenceFor(), ClassDocuments, designCopy, EmptyState, PageHeader, SaveIndicator, Skeleton, StatusBadge (+1 more)

### Community 97 - "@nestjs/common"
Cohesion: 0.10
Nodes (16): AuditModule, updateSchema, ExportDocument, copySchema, ExportsController, formatSchema, enqueueSchema, Params (+8 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.25
Nodes (3): empty(), GradingService, GradingStore

### Community 101 - "warningTaskNumber"
Cohesion: 0.25
Nodes (3): renumberTaskWarning(), singleTaskReference(), warningTaskNumber()

### Community 104 - "ollama-grader.ts"
Cohesion: 0.14
Nodes (16): Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 1 · Define the grading contract and deterministic rules, 5 · Add a narrow, local grading provider, answers (+8 more)

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 642 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **36 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `assessment-validation.ts`, `Assessment`, `StudioStore`, `src/index.ts`, `.publish`, `workspace-store.ts`, `.flush`, `classrooms-page.ts`, `Revision`, `Notifications`, `document-workspace.ts`, `Source`, `document-types-manager.ts`, `.change`, `document-types-manager.ts`, `assessment-brief.ts`, `Revision`, `.generate`, `version-history.ts`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DocumentContextInput` be split into smaller, more focused modules?**
  _Cohesion score 0.11411411411411411 - nodes in this community are weakly interconnected._
- **Why does `ApplicationError` connect `Revision` to `DocumentContextInput`, `SourcesService`, `Scope`, `StudioController`, `Revision`, `Assessment`, `http/application-error.ts`, `sources.module.ts`, `ClassroomsService`, `DocumentTypesManager`, `StudioStore`, `ollama-generator.ts`, `app.module.ts`, `grading.service.ts`, `ApplicationError`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.05873015873015873 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `workspace-store.ts` to `document-types-manager.ts`, `package.json`, `document-types-manager.ts`, `hlm.ts`, `assessment-brief.ts`, `dependencies`, `classrooms-page.ts`, `document-workspace.ts`, `postgres-audit-records.ts`, `hlm-table.ts`, `version-history.ts`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `.run` be split into smaller, more focused modules?**
  _Cohesion score 0.0596078431372549 - nodes in this community are weakly interconnected._