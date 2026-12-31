# Graph Report - classroom-studio  (2026-12-31)

## Corpus Check
- 273 files · ~187,492 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2710 nodes · 7125 edges · 132 communities (79 shown, 53 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 460 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b3660e59`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DocumentContextInput
- WorkspaceStore
- workspace-store.ts
- assessment-validation.ts
- package.json
- DataTable
- Documented Teacher Workflow
- ClassroomsService
- PostgresDatabase
- ollama-generator.ts
- StudioController
- hlm.ts
- PostgresClassrooms
- DocumentWorkspace
- PostgresGenerationJobs
- api/src/main.ts
- verify Configuration
- DocumentFiling
- compilerOptions
- nx.json Configuration
- Job
- .all
- ref_node_crypto
- postgres
- check
- ClassMaterialInput
- app.module.ts
- scripts Configuration
- 3. Implement in order
- retrieval.ts
- Settings
- sources.module.ts
- classrooms.ts
- AssessmentEditor
- ollama-adapters.test.mjs
- api.test.mjs
- GradingStore
- document-types.service.ts
- background-queues.test.mjs
- .flush
- documents.controller.ts
- ClassLibraryPanel
- dependencies
- PostgresDatabase
- QuestionCard
- DocumentsApi
- studio-backup.mjs
- GradingPanel
- classrooms-api.ts
- postgres-documents.ts
- CreateDocument
- SourceMaterials
- ClassroomsPage
- .run
- .constructor
- SourceProcessingStorage
- PostgresDocuments
- Generator
- SourceWorker
- TeacherAuthController
- Notifications
- .prettierrc.json
- .change
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- Revision
- AssessmentBrief
- grading.ts
- smoke-ollama.mjs
- extract-text.ts
- qdrant-index.ts
- assessment-export.ts
- postgres-audit-records.ts
- ui
- Settings
- Classroom
- studio-telemetry.ts
- .enqueue
- Scope
- ProviderError
- StudioStore
- AuditPage
- LessonInput
- DocumentHeader
- TeacherLibraryPage
- generation-sources.ts
- source-storage.ts
- DocumentTypesManager
- hlm-table.ts
- PostgresTeacherAuth
- grading.ts
- App
- telemetry.test.mjs
- VectorIndex
- GradingApi
- audit-page.ts
- Source
- grading.service.ts
- Settings
- compilerOptions
- GenerationAudit
- src/application-error.ts
- build.mjs
- grading-panel.ts
- .one
- compilerOptions
- hlm-tooltip.ts
- VersionComparison
- createLogger
- document-changes.ts
- postgres-teacher-auth.ts
- policy.ts
- Classroom Studio design system
- Question
- .export
- DocumentsService
- TeacherAuthPage
- src/index.ts
- @angular/core
- brief.ts
- package.json
- StudioTelemetry
- studio-api.ts
- DocumentTabs
- GenerationControls
- DocumentSearch
- @typescript-eslint/parser

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 154 edges
2. `check()` - 62 edges
3. `@angular/core` - 58 edges
4. `ui()` - 52 edges
5. `Job` - 51 edges
6. `StudioStore` - 50 edges
7. `AssessmentEditor` - 41 edges
8. `Settings` - 39 edges
9. `GradingPanel` - 39 edges
10. `Revision` - 38 edges

## Surprising Connections (you probably didn't know these)
- `2 · Persist grading separately from exam editing` --references--> `StudioStore`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/persistence/studio-store.ts
- `7 · Build the teacher workflow` --references--> `WorkspaceAutosave`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/web/src/app/features/workspace/workspace-autosave.ts
- `Review findings` --references--> `Chunk`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/postgres-sources.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts
- `Responsibilities and dependencies` --references--> `PostgresDatabase`  [INFERRED]
  AGENTS.md → apps/api/src/persistence/postgres-database.ts

## Import Cycles
- None detected.

## Communities (132 total, 53 thin omitted)

### Community 2 - "workspace-store.ts"
Cohesion: 0.11
Nodes (22): isAssessment(), DocumentExport, Copy, TodayPage, Copy, LibrarySection, ReviewMode, documentTabs (+14 more)

### Community 3 - "assessment-validation.ts"
Cohesion: 0.18
Nodes (21): atlasPlaceholder(), addressesTopic(), genericTitleWords, sourceCoverageIssues(), titleTopics(), words(), copiesTeacherGuidance(), draftIssue() (+13 more)

### Community 4 - "package.json"
Cohesion: 0.07
Nodes (30): devDependencies, @angular/build@22.2.6, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5, @playwright/test@1.65.0 (+22 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "ClassroomsService"
Cohesion: 0.10
Nodes (5): ClassroomRepository, ClassroomsService, Classroom, ClassroomDetail, documentKind()

### Community 9 - "ollama-generator.ts"
Cohesion: 0.11
Nodes (25): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, abiturTaskSlots(), keys() (+17 more)

### Community 10 - "StudioController"
Cohesion: 0.12
Nodes (6): geminiSetup, sampleSchema, StudioController, StudioGemini, StudioModels, 5. Finish composition and enforce dependencies

### Community 11 - "hlm.ts"
Cohesion: 0.14
Nodes (12): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, observedElements (+4 more)

### Community 12 - "PostgresClassrooms"
Cohesion: 0.15
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 14 - "PostgresGenerationJobs"
Cohesion: 0.19
Nodes (3): JobClaim, jobFromRow(), PostgresGenerationJobs

### Community 15 - "api/src/main.ts"
Cohesion: 0.23
Nodes (8): AppModule, sessionToken(), localOnly(), bootstrap(), logger, logger, watchParentProcess(), express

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
Cohesion: 0.10
Nodes (14): simplifyWording(), generationParameters(), generationPromptVersion(), PROMPT_VERSION, GenerationInput, GenerationJob, GenerationJobs, briefLimits() (+6 more)

### Community 22 - "ref_node_crypto"
Cohesion: 0.11
Nodes (3): @playwright/test, seedExam(), labels

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "check"
Cohesion: 0.07
Nodes (5): ClassroomsController, DocumentsController, GradingController, scope(), check()

### Community 25 - "ClassMaterialInput"
Cohesion: 0.12
Nodes (4): LibraryClassrooms, Upload, PendingFile, ClassMaterialInput

### Community 26 - "app.module.ts"
Cohesion: 0.11
Nodes (19): TeacherAuthModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule, GenerationModule (+11 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "3. Implement in order"
Cohesion: 0.15
Nodes (13): 0 · Prepare the branch, 1. Start with this acceptance test, 2. Boundaries in the current code, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 4. Release checks for grading quality and privacy (+5 more)

### Community 29 - "retrieval.ts"
Cohesion: 0.16
Nodes (17): assessmentRequirements(), requestedTaskCount(), closeText(), cosine(), DemoIndex, formatId(), isReferenceBoilerplate(), isTaskOnlyPassage() (+9 more)

### Community 30 - "Settings"
Cohesion: 0.14
Nodes (9): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentTypes, Brief, ClassDocumentSelection, ClassLibrary, DocumentContextInput (+1 more)

### Community 31 - "sources.module.ts"
Cohesion: 0.10
Nodes (18): enqueueSchema, Params, PrivateResponse, editSchema, ClassLibrary, ClassLibraryController, uploadSchema, SourceProcessor (+10 more)

### Community 32 - "classrooms.ts"
Cohesion: 0.18
Nodes (14): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+6 more)

### Community 37 - "api.test.mjs"
Cohesion: 0.12
Nodes (16): docx@9.15.3, docx, client, start(), terminalJob(), apiClient(), authenticate(), json() (+8 more)

### Community 39 - "document-types.service.ts"
Cohesion: 0.06
Nodes (28): cited(), CurriculumChunk, levels, suggestCurriculum(), DocumentTypeGuidanceModel, DocumentTypeGuidancePassage, DocumentTypesController, suggestionSchema (+20 more)

### Community 43 - "documents.controller.ts"
Cohesion: 0.14
Nodes (13): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+5 more)

### Community 44 - "ClassLibraryPanel"
Cohesion: 0.13
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 45 - "dependencies"
Cohesion: 0.06
Nodes (31): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+23 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "classrooms-api.ts"
Cohesion: 0.06
Nodes (12): ClassDocuments, ClassStudents, StudentRow, ClassroomsApi, emptyClass, example, Form, BulkDelete (+4 more)

### Community 53 - "postgres-documents.ts"
Cohesion: 0.21
Nodes (5): duplicateTitle(), ContextRow, DocumentRow, encode(), now()

### Community 56 - "ClassroomsPage"
Cohesion: 0.05
Nodes (4): AssessmentsPage, ClassroomsPage, DocumentsPage, DocumentSummary

### Community 60 - "PostgresDocuments"
Cohesion: 0.18
Nodes (3): contextView(), PostgresDocuments, decode()

### Community 61 - "Generator"
Cohesion: 0.10
Nodes (21): ModelAssessment, modelAssessmentSchema, modelQuestion, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization (+13 more)

### Community 64 - "Notifications"
Cohesion: 0.13
Nodes (3): Notifications, GenerationTracker, JobSummary

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "Revision"
Cohesion: 0.18
Nodes (3): RevisionRow, VersionHistory, Revision

### Community 70 - "grading.ts"
Cohesion: 0.17
Nodes (14): Change, Grader, paperHeader(), asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 1 · Define the grading contract and deterministic rules (+6 more)

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.15
Nodes (9): pg@^8.23.1, pg, api, directory, client, port, server, teardown() (+1 more)

### Community 72 - "extract-text.ts"
Cohesion: 0.14
Nodes (17): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), normalize() (+9 more)

### Community 73 - "qdrant-index.ts"
Cohesion: 0.21
Nodes (7): countResponse, deleteResponse, embeddingResponse, hitsResponse, QdrantIndex, Hit, Passage

### Community 74 - "assessment-export.ts"
Cohesion: 0.19
Nodes (13): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+5 more)

### Community 75 - "postgres-audit-records.ts"
Cohesion: 0.14
Nodes (7): AuditController, AuditModule, AuditRecords, AuditService, AuditResult, AuditRow, orderBy

### Community 76 - "ui"
Cohesion: 0.22
Nodes (19): labels, ui(), Section, evidenceFor(), Section, stateNames, generationAuditTitle, HlmBadge (+11 more)

### Community 79 - "studio-telemetry.ts"
Cohesion: 0.17
Nodes (9): generationObserver, generationTracer, logger, severity, requestLogger, requestTracer, sdkLogger, createTracer() (+1 more)

### Community 81 - "Scope"
Cohesion: 0.16
Nodes (8): ListRecord, RecordData, PostgresGradingStore, NewPaper, PaperHeader, PaperIdentity, PaperReview, PaperSummary

### Community 82 - "ProviderError"
Cohesion: 0.10
Nodes (19): ProviderError, defaultSampling, canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, ChatRequest (+11 more)

### Community 83 - "StudioStore"
Cohesion: 0.06
Nodes (27): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Responsibilities and dependencies, Testing and quality gates, Working in this repository, ExportDocument (+19 more)

### Community 84 - "AuditPage"
Cohesion: 0.05
Nodes (11): AuditApi, AuditDetailSheet, AuditPage, AuditPage, AuditRecord, AuditReviewPass, AuditSearch, auditSearchSchema (+3 more)

### Community 85 - "LessonInput"
Cohesion: 0.22
Nodes (4): ClassroomRow, LessonRow, Lesson, LessonInput

### Community 88 - "generation-sources.ts"
Cohesion: 0.24
Nodes (9): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), chunksForSource(), sourceText(), SourceRequest (+1 more)

### Community 89 - "source-storage.ts"
Cohesion: 0.23
Nodes (9): Chunk, SourceRow, ExtractedText, PendingSource, SourceToCopy, LibraryMaterial, ClassMaterial, roles (+1 more)

### Community 90 - "DocumentTypesManager"
Cohesion: 0.14
Nodes (3): DocumentTypesManager, DocumentType, DocumentTypeSnapshot

### Community 91 - "hlm-table.ts"
Cohesion: 0.37
Nodes (10): HlmCaption, HlmTable, HlmTableContainer, HlmTBody, HlmTd, HlmTFoot, HlmTh, HlmTHead (+2 more)

### Community 93 - "grading.ts"
Cohesion: 0.18
Nodes (9): answers, createPaperSchema, edit, paperHeaderSchema, paperIdentitySchema, reviewSchema, scaleSchema, studentSchema (+1 more)

### Community 96 - "VectorIndex"
Cohesion: 0.15
Nodes (5): extractFile(), LocalSourceFiles, readSubmission(), VectorIndex, SourceFiles

### Community 98 - "audit-page.ts"
Cohesion: 0.15
Nodes (16): initializeLocale(), InterfaceLocale, interfaceLocale, rememberLocale(), requested, numberFormat, durationFormat, numberFormat (+8 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.21
Nodes (9): checkMapping(), conflict(), empty(), GradingService, GradingStore, Scope, requireValid(), rubric() (+1 more)

### Community 101 - "Settings"
Cohesion: 0.18
Nodes (10): ExportData, compare(), settings(), fields, locate(), Located, orderAmongShared(), Side (+2 more)

### Community 102 - "compilerOptions"
Cohesion: 0.20
Nodes (8): extends, include, compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 104 - "src/application-error.ts"
Cohesion: 0.19
Nodes (7): ApplicationError, JobRow, ApplicationErrorFilter, statusByKind, 4. Separate the generation workflow from its worker and adapters, uuid, @nestjs/core

### Community 105 - "build.mjs"
Cohesion: 0.22
Nodes (8): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program

### Community 106 - "grading-panel.ts"
Cohesion: 0.10
Nodes (13): AfbLevel, operators, questionOperator(), AssessmentProgress, studentCopy, gradingCopy, PaperRow, PaperStudent (+5 more)

### Community 108 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, noEmitOnError, outDir, rootDir (+1 more)

### Community 109 - "hlm-tooltip.ts"
Cohesion: 0.25
Nodes (6): hlm(), arrowPositionClasses, DEFAULT_TOOLTIP_CONTENT_CLASSES, DEFAULT_TOOLTIP_SVG_CLASS, HlmTooltip, HlmTooltipImports

### Community 111 - "createLogger"
Cohesion: 0.29
Nodes (4): logger, migrationDirectory, createLogger(), write()

### Community 113 - "postgres-teacher-auth.ts"
Cohesion: 0.36
Nodes (6): loginSchema, registerSchema, Teacher, berlinSchools, countries, federalStates

### Community 114 - "policy.ts"
Cohesion: 0.31
Nodes (6): aiScores(), mapAnswers(), score(), Criterion, gradeFromPoints(), readinessIssues()

### Community 115 - "Classroom Studio design system"
Cohesion: 0.33
Nodes (6): Classroom Studio design system, Foundation, Frontend checks, Page layout and tables, Shared Angular components, Status and feedback

### Community 118 - "DocumentsService"
Cohesion: 0.17
Nodes (3): DocumentChanges, DocumentsService, DocumentActivity

### Community 120 - "src/index.ts"
Cohesion: 0.11
Nodes (18): applyQuestionPreview(), DocumentContext, DocumentPage, assessmentLimits, canRepairDraft(), defaultInclusions, evidenceSchema, GenerationReview (+10 more)

### Community 121 - "@angular/core"
Cohesion: 0.15
Nodes (12): TeacherProfile, authCopy, DocumentTypesStore, TeacherSource, TeacherSourceClass, HlmSheet, Icon, icons (+4 more)

### Community 122 - "brief.ts"
Cohesion: 0.27
Nodes (8): examQualityCheck(), kinds, renumberTaskWarning(), singleTaskReference(), topicTextLimit, warningLengthLimit, warningTaskNumber(), documentTypeSnapshotSchema

### Community 123 - "package.json"
Cohesion: 0.09
Nodes (21): @opentelemetry/api-logs@0.222.0, reflect-metadata@0.2.2, tslib@2.9.1, tw-animate-css@1.4.0, @angular/compiler-cli@22.2.5, @types/multer@2.3.0, @types/node@26.6.6, engines (+13 more)

### Community 125 - "studio-api.ts"
Cohesion: 0.13
Nodes (4): ApiError, RequestOptions, StudioApi, GenerationApi

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 806 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **53 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `DocumentContextInput`, `workspace-store.ts`, `Settings`, `.saveQuestion`, `.publish`, `.flush`, `classrooms-api.ts`, `Notifications`, `.change`, `Revision`, `ui`, `StudioStore`, `audit-page.ts`, `Source`, `Settings`, `grading-panel.ts`, `Question`, `@angular/core`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.04244897959183674 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `StudioController`, `ClassMaterialInput`, `sources.module.ts`, `classrooms.ts`, `document-types.service.ts`, `documents.controller.ts`, `SourceWorker`, `postgres-audit-records.ts`, `.enqueue`, `StudioStore`, `AuditPage`, `PostgresTeacherAuth`, `.one`, `postgres-teacher-auth.ts`, `.export`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `workspace-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11379800853485064 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `@angular/core` to `workspace-store.ts`, `hlm.ts`, `dependencies`, `classrooms-api.ts`, `ui`, `Scope`, `hlm-table.ts`, `audit-page.ts`, `grading-panel.ts`, `hlm-tooltip.ts`, `package.json`, `studio-api.ts`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._