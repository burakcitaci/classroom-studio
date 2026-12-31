# Graph Report - classroom-studio  (2026-12-31)

## Corpus Check
- 268 files · ~185,895 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2681 nodes · 7041 edges · 123 communities (70 shown, 53 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 456 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fd60795b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- documents.service.ts
- WorkspaceStore
- GradingController
- workspace-store.ts
- package.json
- DataTable
- Documented Teacher Workflow
- ClassroomsService
- PostgresDatabase
- assessment-validation.ts
- StudioController
- hlm.ts
- PostgresClassrooms
- qdrant-index.ts
- PostgresGenerationJobs
- api/src/main.ts
- verify Configuration
- DocumentFiling
- compilerOptions
- nx.json Configuration
- Job
- postgres-document-types.ts
- ref_node_crypto
- postgres
- check
- ClassMaterialInput
- app.module.ts
- scripts Configuration
- 3. Implement in order
- assessment-validation.ts
- hlm-table.ts
- src/index.ts
- classrooms.ts
- AssessmentEditor
- ollama-adapters.test.mjs
- api.test.mjs
- GradingStore
- ClassMaterialInput
- .flush
- GradingApi
- ClassLibraryPanel
- dependencies
- .constructor
- QuestionCard
- DocumentsApi
- grading.test.mjs
- studio-backup.mjs
- GradingPanel
- classrooms-api.ts
- postgres-documents.ts
- CreateDocument
- SourceMaterials
- ClassroomsPage
- .run
- SourcesService
- source-storage.ts
- Settings
- ollama-generator.ts
- SourcesController
- TeacherAuthController
- Notifications
- .prettierrc.json
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- DocumentsController
- AssessmentBrief
- grading.service.ts
- smoke-ollama.mjs
- extract-text.ts
- .change
- assessment-export.ts
- postgres-audit-records.ts
- assessment-editor.ts
- Settings
- Classroom
- SourceWorker
- .enqueue
- PostgresGradingStore
- ProviderError
- StudioStore
- AuditPage
- DocumentHeader
- TeacherLibraryPage
- retrieval.ts
- Review findings
- DocumentTypesManager
- DocumentWorkspace
- DocumentTypesController
- GenerationControls
- App
- grading.module.ts
- Notifications
- app.ts
- exports.controller.ts
- grading.service.ts
- compare-versions.ts
- GenerationAudit
- scoringGuidance
- Settings
- build.mjs
- grading-panel.ts
- .one
- ollama-grader.ts
- VersionComparison
- .read
- Classroom Studio engineering guide
- .replaceQuestion
- postgres-teacher-auth.ts
- policy.ts
- Question
- TeacherAuthPage
- document-types.service.ts
- ReadinessIssue
- app.ts

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 154 edges
2. `check()` - 61 edges
3. `@angular/core` - 57 edges
4. `Job` - 51 edges
5. `ui()` - 51 edges
6. `StudioStore` - 50 edges
7. `AssessmentEditor` - 41 edges
8. `Settings` - 39 edges
9. `GradingPanel` - 39 edges
10. `Revision` - 38 edges

## Surprising Connections (you probably didn't know these)
- `2 · Persist grading separately from exam editing` --references--> `StudioStore`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/persistence/studio-store.ts
- `5. Finish composition and enforce dependencies` --references--> `StudioController`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/studio.controller.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts
- `Responsibilities and dependencies` --references--> `PostgresDatabase`  [INFERRED]
  AGENTS.md → apps/api/src/persistence/postgres-database.ts
- `Responsibilities and dependencies` --references--> `WorkspaceStore`  [INFERRED]
  AGENTS.md → apps/web/src/app/features/workspace/workspace-store.ts

## Import Cycles
- None detected.

## Communities (123 total, 53 thin omitted)

### Community 0 - "documents.service.ts"
Cohesion: 0.08
Nodes (17): Responsibilities and dependencies, DocumentChanges, CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentsService, DocumentTypes, DocumentWorkspace (+9 more)

### Community 3 - "workspace-store.ts"
Cohesion: 0.08
Nodes (14): ApiError, RequestOptions, StudioApi, GenerationApi, DocumentTabs, Copy, LibrarySection, ReviewMode (+6 more)

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (45): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+37 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "ClassroomsService"
Cohesion: 0.10
Nodes (3): ClassroomRepository, ClassroomsService, Classroom

### Community 9 - "assessment-validation.ts"
Cohesion: 0.18
Nodes (19): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder() (+11 more)

### Community 10 - "StudioController"
Cohesion: 0.11
Nodes (5): CloudReview, ConfiguredGemini, StudioController, StudioGemini, StudioModels

### Community 11 - "hlm.ts"
Cohesion: 0.11
Nodes (17): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+9 more)

### Community 12 - "PostgresClassrooms"
Cohesion: 0.12
Nodes (6): ClassroomRow, classroomView(), LessonRow, lessonView(), PostgresClassrooms, LessonInput

### Community 13 - "qdrant-index.ts"
Cohesion: 0.21
Nodes (7): countResponse, deleteResponse, embeddingResponse, hitsResponse, QdrantIndex, Hit, Passage

### Community 14 - "PostgresGenerationJobs"
Cohesion: 0.14
Nodes (4): JobClaim, jobFromRow(), PostgresGenerationJobs, encode()

### Community 15 - "api/src/main.ts"
Cohesion: 0.08
Nodes (21): AppModule, sessionToken(), generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger (+13 more)

### Community 16 - "verify Configuration"
Cohesion: 0.09
Nodes (21): NX_DAEMON, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, jobs, verify, name, on (+13 more)

### Community 18 - "compilerOptions"
Cohesion: 0.06
Nodes (29): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, noEmitOnError, outDir, rootDir (+21 more)

### Community 19 - "nx.json Configuration"
Cohesion: 0.17
Nodes (11): analytics, cache, defaultBase, cache, neverConnectToCloud, $schema, targetDefaults, build (+3 more)

### Community 20 - "Job"
Cohesion: 0.10
Nodes (15): simplifyWording(), generationPromptVersion(), GenerationJob, GenerationJobs, addUsage(), DraftReview, reviewDraft(), reviewPass() (+7 more)

### Community 21 - "postgres-document-types.ts"
Cohesion: 0.11
Nodes (6): DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view(), DocumentTypeInput

### Community 22 - "ref_node_crypto"
Cohesion: 0.12
Nodes (3): @playwright/test, seedExam(), labels

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 25 - "ClassMaterialInput"
Cohesion: 0.14
Nodes (3): ClassLibrary, ClassLibraryController, LibraryClassrooms

### Community 26 - "app.module.ts"
Cohesion: 0.12
Nodes (19): AuditModule, TeacherAuthModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule (+11 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "3. Implement in order"
Cohesion: 0.17
Nodes (12): 0 · Prepare the branch, 1. Start with this acceptance test, 2. Boundaries in the current code, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 4. Release checks for grading quality and privacy (+4 more)

### Community 29 - "assessment-validation.ts"
Cohesion: 0.18
Nodes (22): addressesTopic(), genericTitleWords, sourceCoverageIssues(), titleTopics(), words(), copiesTeacherGuidance(), draftIssue(), InvalidAssessmentError (+14 more)

### Community 30 - "hlm-table.ts"
Cohesion: 0.37
Nodes (10): HlmCaption, HlmTable, HlmTableContainer, HlmTBody, HlmTd, HlmTFoot, HlmTh, HlmTHead (+2 more)

### Community 31 - "src/index.ts"
Cohesion: 0.06
Nodes (41): AuditService, commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema (+33 more)

### Community 32 - "classrooms.ts"
Cohesion: 0.14
Nodes (15): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+7 more)

### Community 37 - "api.test.mjs"
Cohesion: 0.12
Nodes (15): docx, client, start(), terminalJob(), apiClient(), authenticate(), json(), send() (+7 more)

### Community 45 - "dependencies"
Cohesion: 0.05
Nodes (38): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+30 more)

### Community 46 - ".constructor"
Cohesion: 0.17
Nodes (3): CurriculumChunk, DocumentTypeRepository, DocumentTypesService

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "classrooms-api.ts"
Cohesion: 0.07
Nodes (13): isAssessment(), ClassDocuments, ClassStudents, ClassroomsApi, emptyClass, example, Form, isExamPlan() (+5 more)

### Community 53 - "postgres-documents.ts"
Cohesion: 0.12
Nodes (12): ContextRow, DocumentRow, RevisionRow, SourceRow, SourceToCopy, DocumentPage, DocumentSearch, canRepairDraft() (+4 more)

### Community 56 - "ClassroomsPage"
Cohesion: 0.05
Nodes (4): AssessmentsPage, ClassroomsPage, DocumentsPage, DocumentSummary

### Community 59 - "source-storage.ts"
Cohesion: 0.13
Nodes (8): SourceProcessor, ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage, SourceTransactions, LibraryMaterial, ClassMaterial

### Community 60 - "Settings"
Cohesion: 0.12
Nodes (4): contextView(), PostgresDocuments, decode(), now()

### Community 61 - "ollama-generator.ts"
Cohesion: 0.09
Nodes (31): ModelAssessment, modelAssessmentSchema, modelQuestion, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization (+23 more)

### Community 63 - "TeacherAuthController"
Cohesion: 0.15
Nodes (3): PostgresTeacherAuth, scrypt, TeacherAuthController

### Community 64 - "Notifications"
Cohesion: 0.19
Nodes (3): GenerationTracker, isActive(), JobSummary

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 69 - "AssessmentBrief"
Cohesion: 0.11
Nodes (3): AssessmentBrief, isLegacyGradingPrompt(), defaultInclusions

### Community 70 - "grading.service.ts"
Cohesion: 0.12
Nodes (21): Change, ListRecord, RecordData, paperHeader(), 1 · Define the grading contract and deterministic rules, answers, createPaperSchema, Decision (+13 more)

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 72 - "extract-text.ts"
Cohesion: 0.14
Nodes (17): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), normalize() (+9 more)

### Community 74 - "assessment-export.ts"
Cohesion: 0.23
Nodes (13): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+5 more)

### Community 75 - "postgres-audit-records.ts"
Cohesion: 0.09
Nodes (9): AuditController, AuditRecords, AuditResult, AuditRow, orderBy, PostgresAuditRecords, AuditApi, AuditPage (+1 more)

### Community 76 - "assessment-editor.ts"
Cohesion: 0.21
Nodes (19): labels, ui(), Section, evidenceFor(), Section, CurriculumChunk, TeacherSource, HlmBadge (+11 more)

### Community 77 - "Settings"
Cohesion: 0.15
Nodes (3): DocumentChangeStore, VersionHistory, Revision

### Community 82 - "ProviderError"
Cohesion: 0.12
Nodes (16): ProviderError, defaultSampling, PROMPT_VERSION, canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema } (+8 more)

### Community 83 - "StudioStore"
Cohesion: 0.08
Nodes (18): GenerationWorker, JobRow, BackgroundQueue, logger, retryDelays, logger, migrationDirectory, migrationFiles() (+10 more)

### Community 84 - "AuditPage"
Cohesion: 0.07
Nodes (8): AuditDetailSheet, AuditPage, AuditRecord, AuditReviewPass, auditSearchSchema, auditSorts, AuditStage, auditStages

### Community 88 - "retrieval.ts"
Cohesion: 0.10
Nodes (24): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), chunksForSource(), sourceText(), SourceRequest (+16 more)

### Community 89 - "Review findings"
Cohesion: 0.40
Nodes (5): Chunk, Backend Clean Architecture execution plan, Baseline observed during the review, Review findings, Target dependencies

### Community 90 - "DocumentTypesManager"
Cohesion: 0.11
Nodes (4): DocumentTypesManager, DocumentTypesStore, DocumentType, DocumentTypeSnapshot

### Community 96 - "grading.module.ts"
Cohesion: 0.32
Nodes (3): extractFile(), LocalSourceFiles, readSubmission()

### Community 97 - "Notifications"
Cohesion: 0.20
Nodes (3): Notifications, DocumentExport, downloadJson()

### Community 98 - "app.ts"
Cohesion: 0.12
Nodes (28): initializeLocale(), InterfaceLocale, interfaceLocale, requested, numberFormat, durationFormat, numberFormat, StudentRow (+20 more)

### Community 99 - "exports.controller.ts"
Cohesion: 0.29
Nodes (4): ExportDocument, copySchema, ExportsController, formatSchema

### Community 100 - "grading.service.ts"
Cohesion: 0.21
Nodes (9): checkMapping(), conflict(), empty(), GradingService, GradingStore, Scope, requireValid(), rubric() (+1 more)

### Community 101 - "compare-versions.ts"
Cohesion: 0.32
Nodes (6): compare(), settings(), fields, locate(), Located, orderAmongShared()

### Community 104 - "Settings"
Cohesion: 0.13
Nodes (12): ApplicationError, PositionedTopic, ExportData, GenerationInput, ApplicationErrorFilter, statusByKind, selectSources(), Side (+4 more)

### Community 105 - "build.mjs"
Cohesion: 0.20
Nodes (8): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program

### Community 106 - "grading-panel.ts"
Cohesion: 0.10
Nodes (13): AfbLevel, operators, questionOperator(), AssessmentProgress, studentCopy, gradingCopy, PaperRow, PaperStudent (+5 more)

### Community 108 - "ollama-grader.ts"
Cohesion: 0.25
Nodes (8): Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 5 · Add a narrow, local grading provider, GradingQuestion, Suggestion

### Community 111 - "Classroom Studio engineering guide"
Cohesion: 0.14
Nodes (12): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+4 more)

### Community 113 - "postgres-teacher-auth.ts"
Cohesion: 0.31
Nodes (6): loginSchema, registerSchema, Teacher, berlinSchools, countries, federalStates

### Community 114 - "policy.ts"
Cohesion: 0.31
Nodes (6): aiScores(), mapAnswers(), score(), Criterion, gradeFromPoints(), readinessIssues()

### Community 120 - "document-types.service.ts"
Cohesion: 0.11
Nodes (19): cited(), levels, suggestCurriculum(), suggestionSchema, updateSchema, briefSchema, singleTaskReference(), topicTextLimit (+11 more)

### Community 125 - "app.ts"
Cohesion: 0.16
Nodes (10): TeacherProfile, rememberLocale(), authCopy, stateNames, TeacherSourceClass, TodayPage, HlmButton, HlmCard (+2 more)

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 802 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **53 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `documents.service.ts`, `workspace-store.ts`, `.publish`, `.publish`, `.flush`, `classrooms-api.ts`, `Notifications`, `.change`, `.change`, `assessment-editor.ts`, `Settings`, `.runAfterQuestionEdits`, `app.ts`, `Settings`, `grading-panel.ts`, `Question`, `app.ts`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `documents.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07676767676767676 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `GradingController`, `StudioController`, `ClassMaterialInput`, `app.module.ts`, `src/index.ts`, `classrooms.ts`, `SourcesController`, `TeacherAuthController`, `DocumentsController`, `postgres-audit-records.ts`, `.enqueue`, `StudioStore`, `DocumentTypesController`, `exports.controller.ts`, `.one`, `postgres-teacher-auth.ts`, `.export`, `document-types.service.ts`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.0463768115942029 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `workspace-store.ts` to `documents.service.ts`, `package.json`, `hlm.ts`, `hlm-table.ts`, `dependencies`, `classrooms-api.ts`, `grading.service.ts`, `assessment-editor.ts`, `Notifications`, `app.ts`, `grading-panel.ts`, `app.ts`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `workspace-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08412698412698413 - nodes in this community are weakly interconnected._