# Graph Report - classroom-studio  (2026-12-31)

## Corpus Check
- 275 files · ~191,116 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2728 nodes · 7165 edges · 124 communities (79 shown, 45 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 465 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d5a6776a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DocumentsController
- WorkspaceStore
- GradingController
- assessment-source-coverage.ts
- package.json
- DataTable
- Documented Teacher Workflow
- ClassroomsService
- DocumentContextInput
- ollama-generator.ts
- StudioController
- hlm.ts
- .constructor
- .run
- PostgresGenerationJobs
- assessments-page.ts
- verify Configuration
- DocumentFiling
- compilerOptions
- nx.json Configuration
- Job
- PostgresDocumentTypes
- ref_node_crypto
- postgres
- check
- sources.module.ts
- app.module.ts
- scripts Configuration
- exam-grading-implementation-plan.md
- retrieval.ts
- Settings
- zod
- classrooms.ts
- AssessmentEditor
- PostgresClassrooms
- ollama-adapters.test.mjs
- api.test.mjs
- GradingStore
- ollama-grader.ts
- background-queues.test.mjs
- .flush
- documents.controller.ts
- ClassLibraryPanel
- dependencies
- TeacherAuthController
- QuestionCard
- DocumentsApi
- studio-backup.mjs
- GradingPanel
- classrooms-api.ts
- postgres-audit-records.ts
- CreateDocument
- SourceMaterials
- ClassroomsPage
- grading.service.ts
- .constructor
- SourceProcessingStorage
- PostgresDocuments
- Generator
- SourceWorker
- TeacherAuthController
- Notifications
- .prettierrc.json
- WorkspaceAutosave
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- Revision
- AssessmentBrief
- grading.ts
- DocumentTypesController
- extract-text.ts
- ClassMaterialInput
- assessment-export.ts
- source-storage.ts
- ui
- postgres-documents.ts
- Classroom
- api/src/main.ts
- .enqueue
- Scope
- ProviderError
- StudioStore
- AuditPage
- LessonInput
- DocumentHeader
- TeacherLibraryPage
- sources.service.ts
- DocumentTypeGuidanceModel
- DocumentTypesManager
- hlm-table.ts
- workspace-store.ts
- 3. Implement in order
- App
- telemetry.test.mjs
- VectorIndex
- app.ts
- Source
- grading.service.ts
- compare-versions.ts
- compilerOptions
- GenerationAudit
- src/application-error.ts
- build.mjs
- grading-panel.ts
- compilerOptions
- hlm-tooltip.ts
- GenerationControls
- generation.service.ts
- postgres-teacher-auth.ts
- Review findings
- question-operator.ts
- Question
- .export
- TeacherAuthPage
- src/index.ts
- brief.ts
- engines
- classrooms-page.ts
- rxjs
- tailwind-merge

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 154 edges
2. `check()` - 62 edges
3. `@angular/core` - 58 edges
4. `ui()` - 53 edges
5. `Job` - 51 edges
6. `StudioStore` - 50 edges
7. `AssessmentEditor` - 41 edges
8. `Settings` - 39 edges
9. `GradingPanel` - 39 edges
10. `Revision` - 38 edges

## Surprising Connections (you probably didn't know these)
- `2 · Persist grading separately from exam editing` --references--> `StudioStore`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/persistence/studio-store.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts
- `Review findings` --references--> `DocumentTypesService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/document-types/document-types.service.ts
- `Responsibilities and dependencies` --references--> `PostgresDatabase`  [INFERRED]
  AGENTS.md → apps/api/src/persistence/postgres-database.ts
- `Responsibilities and dependencies` --references--> `WorkspaceStore`  [INFERRED]
  AGENTS.md → apps/web/src/app/features/workspace/workspace-store.ts

## Import Cycles
- None detected.

## Communities (124 total, 45 thin omitted)

### Community 3 - "assessment-source-coverage.ts"
Cohesion: 0.60
Nodes (5): addressesTopic(), genericTitleWords, sourceCoverageIssues(), titleTopics(), words()

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (43): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+35 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "ClassroomsService"
Cohesion: 0.11
Nodes (5): ClassroomRepository, ClassroomsService, Classroom, ClassroomDetail, documentKind()

### Community 8 - "DocumentContextInput"
Cohesion: 0.19
Nodes (3): DocumentWorkspace, DocumentContextInput, StudioDocument

### Community 9 - "ollama-generator.ts"
Cohesion: 0.12
Nodes (32): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder() (+24 more)

### Community 10 - "StudioController"
Cohesion: 0.13
Nodes (4): StudioController, StudioGemini, StudioModels, 5. Finish composition and enforce dependencies

### Community 11 - "hlm.ts"
Cohesion: 0.14
Nodes (12): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, observedElements (+4 more)

### Community 12 - ".constructor"
Cohesion: 0.13
Nodes (4): CurriculumChunk, DocumentTypeRepository, DocumentTypesService, DocumentTypeInput

### Community 14 - "PostgresGenerationJobs"
Cohesion: 0.15
Nodes (3): jobFromRow(), PostgresGenerationJobs, encode()

### Community 15 - "assessments-page.ts"
Cohesion: 0.13
Nodes (8): isAssessment(), DocumentExport, Copy, BulkDelete, downloadJson(), isExamPlan(), ClassroomSummary, initialSettings()

### Community 16 - "verify Configuration"
Cohesion: 0.09
Nodes (21): NX_DAEMON, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, jobs, verify, name, on (+13 more)

### Community 18 - "compilerOptions"
Cohesion: 0.13
Nodes (14): angularCompilerOptions, strictInjectionParameters, strictTemplates, compilerOptions, allowSyntheticDefaultImports, lib, module, moduleResolution (+6 more)

### Community 19 - "nx.json Configuration"
Cohesion: 0.17
Nodes (11): analytics, cache, defaultBase, cache, neverConnectToCloud, $schema, targetDefaults, build (+3 more)

### Community 20 - "Job"
Cohesion: 0.13
Nodes (9): GenerationInput, GenerationJob, GenerationJobs, JobClaim, briefLimits(), GenerationObserver, GenerationService, recordModelRequest() (+1 more)

### Community 21 - "PostgresDocumentTypes"
Cohesion: 0.10
Nodes (4): DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, view()

### Community 22 - "ref_node_crypto"
Cohesion: 0.11
Nodes (3): @playwright/test, seedExam(), labels

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 25 - "sources.module.ts"
Cohesion: 0.14
Nodes (3): ClassLibrary, ClassLibraryController, LibraryClassrooms

### Community 26 - "app.module.ts"
Cohesion: 0.13
Nodes (18): AuditModule, TeacherAuthModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule (+10 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "exam-grading-implementation-plan.md"
Cohesion: 0.10
Nodes (18): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+10 more)

### Community 29 - "retrieval.ts"
Cohesion: 0.10
Nodes (25): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), chunksForSource(), sourceText(), SourceRequest (+17 more)

### Community 30 - "Settings"
Cohesion: 0.12
Nodes (9): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentTypes, selectSources(), ClassDocumentSelection, ClassLibrary, countWordingChanges() (+1 more)

### Community 31 - "zod"
Cohesion: 0.09
Nodes (17): suggestionSchema, updateSchema, enqueueSchema, editSchema, uploadSchema, SourceWorker, noteSchema, linkSchema (+9 more)

### Community 32 - "classrooms.ts"
Cohesion: 0.14
Nodes (17): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+9 more)

### Community 34 - "PostgresClassrooms"
Cohesion: 0.16
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 37 - "api.test.mjs"
Cohesion: 0.12
Nodes (15): docx, client, start(), terminalJob(), apiClient(), authenticate(), json(), send() (+7 more)

### Community 39 - "ollama-grader.ts"
Cohesion: 0.25
Nodes (8): Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 5 · Add a narrow, local grading provider, GradingQuestion, Suggestion

### Community 41 - "background-queues.test.mjs"
Cohesion: 0.07
Nodes (4): withStore(), teardown(), dropTestSchema(), postgresFixture()

### Community 43 - "documents.controller.ts"
Cohesion: 0.10
Nodes (15): Responsibilities and dependencies, DocumentChanges, commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema (+7 more)

### Community 45 - "dependencies"
Cohesion: 0.06
Nodes (36): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+28 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "classrooms-api.ts"
Cohesion: 0.07
Nodes (11): ClassStudents, StudentRow, ClassroomsApi, RemoteTablePage, SortDirection, TableColumn, TableMenuAction, TableRecord (+3 more)

### Community 53 - "postgres-audit-records.ts"
Cohesion: 0.07
Nodes (15): AuditController, AuditRecords, AuditService, AuditResult, AuditRow, orderBy, PostgresAuditRecords, AuditApi (+7 more)

### Community 57 - "grading.service.ts"
Cohesion: 0.30
Nodes (8): Change, paperHeader(), aiScores(), mapAnswers(), score(), validateReview(), gradeFromPoints(), readinessIssues()

### Community 59 - "SourceProcessingStorage"
Cohesion: 0.19
Nodes (3): SourceProcessor, SourceProcessingStorage, SourceTransactions

### Community 60 - "PostgresDocuments"
Cohesion: 0.08
Nodes (4): PostgresDatabase, PostgresDocuments, PostgresSources, now()

### Community 61 - "Generator"
Cohesion: 0.08
Nodes (35): ModelAssessment, modelAssessmentSchema, modelQuestion, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization (+27 more)

### Community 64 - "Notifications"
Cohesion: 0.15
Nodes (3): Notifications, GenerationTracker, JobSummary

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "Revision"
Cohesion: 0.13
Nodes (3): DocumentChangeStore, VersionHistory, Revision

### Community 70 - "grading.ts"
Cohesion: 0.08
Nodes (19): Params, PrivateResponse, GradingApi, 1 · Define the grading contract and deterministic rules, answers, createPaperSchema, Criterion, Decision (+11 more)

### Community 72 - "extract-text.ts"
Cohesion: 0.14
Nodes (15): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), pdf-parse@2.4.5 (+7 more)

### Community 73 - "ClassMaterialInput"
Cohesion: 0.25
Nodes (3): Upload, PendingFile, ClassMaterialInput

### Community 74 - "assessment-export.ts"
Cohesion: 0.19
Nodes (14): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+6 more)

### Community 75 - "source-storage.ts"
Cohesion: 0.38
Nodes (5): ExtractedText, PendingSource, SourceToCopy, LibraryMaterial, ClassMaterial

### Community 76 - "ui"
Cohesion: 0.24
Nodes (18): labels, ui(), Section, evidenceFor(), Section, generationAuditTitle, HlmBadge, HlmButton (+10 more)

### Community 77 - "postgres-documents.ts"
Cohesion: 0.07
Nodes (11): ContextRow, contextView(), DocumentRow, RevisionRow, decode(), AssessmentsPage, DocumentPage, DocumentSearch (+3 more)

### Community 79 - "api/src/main.ts"
Cohesion: 0.08
Nodes (21): AppModule, sessionToken(), generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger (+13 more)

### Community 81 - "Scope"
Cohesion: 0.13
Nodes (8): GradingStore, ListRecord, RecordData, PostgresGradingStore, NewPaper, PaperIdentity, PaperReview, PaperSummary

### Community 82 - "ProviderError"
Cohesion: 0.09
Nodes (19): ProviderError, defaultSampling, ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo, OllamaClient (+11 more)

### Community 83 - "StudioStore"
Cohesion: 0.08
Nodes (15): GenerationWorker, JobRow, BackgroundQueue, logger, retryDelays, logger, migrationDirectory, migrationFiles() (+7 more)

### Community 84 - "AuditPage"
Cohesion: 0.05
Nodes (5): AuditDetailSheet, AuditPage, DocumentsPage, TablePageRequest, AuditRecord

### Community 85 - "LessonInput"
Cohesion: 0.24
Nodes (3): LessonRow, Lesson, LessonInput

### Community 88 - "sources.service.ts"
Cohesion: 0.52
Nodes (5): MAX_UPLOAD, normalize(), splitText(), extensions, sourceLimit

### Community 89 - "DocumentTypeGuidanceModel"
Cohesion: 0.23
Nodes (8): DocumentTypeGuidanceModel, DocumentTypeGuidancePassage, plainGuidance(), Row, DemoDocumentTypeGuidanceModel, guidanceProposalSchema, sourceSummarySchema, documentTypeGuidanceResponseSchema

### Community 90 - "DocumentTypesManager"
Cohesion: 0.08
Nodes (16): cited(), levels, suggestCurriculum(), DocumentTypesManager, afbGuidanceSchema, Curriculum, CurriculumCitation, curriculumCitationSchema (+8 more)

### Community 91 - "hlm-table.ts"
Cohesion: 0.37
Nodes (10): HlmCaption, HlmTable, HlmTableContainer, HlmTBody, HlmTd, HlmTFoot, HlmTh, HlmTHead (+2 more)

### Community 92 - "workspace-store.ts"
Cohesion: 0.09
Nodes (11): DocumentTypesStore, GenerationApi, DocumentTabs, Copy, LibrarySection, ReviewMode, documentTabs, workspaceTabs (+3 more)

### Community 93 - "3. Implement in order"
Cohesion: 0.33
Nodes (6): 0 · Prepare the branch, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 6 · Queue AI requests and recover safely

### Community 96 - "VectorIndex"
Cohesion: 0.19
Nodes (4): extractFile(), LocalSourceFiles, readSubmission(), SourceFiles

### Community 98 - "app.ts"
Cohesion: 0.10
Nodes (23): TeacherProfile, initializeLocale(), InterfaceLocale, interfaceLocale, rememberLocale(), requested, numberFormat, durationFormat (+15 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.31
Nodes (7): checkMapping(), conflict(), empty(), GradingService, Scope, requireValid(), rubric()

### Community 101 - "compare-versions.ts"
Cohesion: 0.17
Nodes (9): compare(), settings(), fields, locate(), Located, orderAmongShared(), Side, VersionComparison (+1 more)

### Community 102 - "compilerOptions"
Cohesion: 0.20
Nodes (8): extends, include, compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 104 - "src/application-error.ts"
Cohesion: 0.11
Nodes (14): ApplicationError, PositionedTopic, ClassroomRow, ApplicationErrorFilter, statusByKind, Chunk, SourceRow, Backend Clean Architecture execution plan (+6 more)

### Community 105 - "build.mjs"
Cohesion: 0.11
Nodes (13): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+5 more)

### Community 106 - "grading-panel.ts"
Cohesion: 0.13
Nodes (10): AssessmentProgress, studentCopy, gradingCopy, PaperRow, PaperStudent, approvedVersions(), finalizedScores(), Submissions (+2 more)

### Community 108 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, noEmitOnError, outDir, rootDir (+1 more)

### Community 109 - "hlm-tooltip.ts"
Cohesion: 0.25
Nodes (6): hlm(), arrowPositionClasses, DEFAULT_TOOLTIP_CONTENT_CLASSES, DEFAULT_TOOLTIP_SVG_CLASS, HlmTooltip, HlmTooltipImports

### Community 112 - "generation.service.ts"
Cohesion: 0.14
Nodes (13): generationParameters(), generationPromptVersion(), PROMPT_VERSION, GenerationRequests, ReviewResponse, CloudReview, ConfiguredGemini, canReviewWithGemini() (+5 more)

### Community 113 - "postgres-teacher-auth.ts"
Cohesion: 0.36
Nodes (6): loginSchema, registerSchema, Teacher, berlinSchools, countries, federalStates

### Community 114 - "Review findings"
Cohesion: 0.29
Nodes (4): ExportDocument, copySchema, ExportsController, formatSchema

### Community 115 - "question-operator.ts"
Cohesion: 0.33
Nodes (3): AfbLevel, operators, questionOperator()

### Community 120 - "src/index.ts"
Cohesion: 0.13
Nodes (16): applyQuestionPreview(), assessmentLimits, canRepairDraft(), defaultInclusions, evidenceSchema, GenerationReview, inclusionsSchema, isActive() (+8 more)

### Community 122 - "brief.ts"
Cohesion: 0.19
Nodes (10): InvalidAssessmentError, validateAssessment(), citationId(), examQualityCheck(), examStudentInstructions(), kinds, singleTaskReference(), topicTextLimit (+2 more)

### Community 125 - "classrooms-page.ts"
Cohesion: 0.14
Nodes (15): ApiError, RequestOptions, StudioApi, ClassDocuments, emptyClass, example, Form, TeacherSource (+7 more)

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 811 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **45 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `DocumentContextInput`, `assessments-page.ts`, `Settings`, `.publish`, `.flush`, `documents.controller.ts`, `Notifications`, `WorkspaceAutosave`, `Revision`, `assessment-export.ts`, `ui`, `workspace-store.ts`, `.generate`, `app.ts`, `Source`, `grading-panel.ts`, `generation.service.ts`, `Question`, `classrooms-page.ts`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.045718432510885344 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `classrooms-page.ts` to `package.json`, `hlm.ts`, `assessments-page.ts`, `dependencies`, `classrooms-api.ts`, `grading.ts`, `ui`, `hlm-table.ts`, `workspace-store.ts`, `app.ts`, `grading-panel.ts`, `hlm-tooltip.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06262626262626263 - nodes in this community are weakly interconnected._
- **Why does `StudioStore` connect `StudioStore` to `.run`, `PostgresGenerationJobs`, `Job`, `PostgresDocumentTypes`, `app.module.ts`, `zod`, `PostgresClassrooms`, `documents.controller.ts`, `postgres-audit-records.ts`, `SourceProcessingStorage`, `PostgresDocuments`, `TeacherAuthController`, `source-storage.ts`, `api/src/main.ts`, `Scope`, `DocumentTypeGuidanceModel`, `3. Implement in order`, `src/application-error.ts`, `.one`, `postgres-teacher-auth.ts`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `Documented Teacher Workflow` be split into smaller, more focused modules?**
  _Cohesion score 0.09247311827956989 - nodes in this community are weakly interconnected._