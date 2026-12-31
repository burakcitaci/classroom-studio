# Graph Report - classroom-studio  (2026-12-31)

## Corpus Check
- 273 files · ~189,639 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2719 nodes · 7147 edges · 138 communities (77 shown, 61 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 461 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a65e772c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StudioDocument
- WorkspaceStore
- GradingController
- assessment-validation.ts
- package.json
- DataTable
- Documented Teacher Workflow
- ClassroomsService
- postgres-sources.ts
- ollama-generator.ts
- StudioController
- hlm.ts
- .constructor
- DocumentWorkspace
- PostgresGenerationJobs
- AuditDetailSheet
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
- DocumentContextInput
- @nestjs/common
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
- postgres-audit-records.ts
- CreateDocument
- SourceMaterials
- ClassroomsPage
- DocumentsPage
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
- DocumentTypesController
- extract-text.ts
- qdrant-index.ts
- assessment-export.ts
- AuditService
- ui
- DocumentSummary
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
- ollama-generator.ts
- DocumentTypeGuidanceModel
- DocumentTypesManager
- hlm-table.ts
- GenerationApi
- App
- telemetry.test.mjs
- VectorIndex
- GradingApi
- app.ts
- Source
- grading.service.ts
- compare-versions.ts
- compilerOptions
- GenerationAudit
- http/application-error.ts
- build.mjs
- grading-panel.ts
- .run
- compilerOptions
- hlm-tooltip.ts
- VersionComparison
- postgres-database.ts
- generation.service.ts
- postgres-teacher-auth.ts
- Review findings
- question-operator.ts
- Question
- decode
- TeacherAuthPage
- src/index.ts
- DocumentTypesStore
- brief.ts
- engines
- audit.ts
- @angular/core
- document-types.controller.ts
- DocumentTabs
- .read
- DocumentSearch
- examStudentInstructions
- scoringGuidance
- StudioToaster
- DocumentsModule
- ClassDocuments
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
- `7 · Build the teacher workflow` --references--> `WorkspaceAutosave`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/web/src/app/features/workspace/workspace-autosave.ts
- `3. Separate classroom, source, and retrieval responsibilities` --references--> `BackgroundQueue`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/background-queue.ts
- `Review findings` --references--> `Chunk`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/postgres-sources.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts

## Import Cycles
- None detected.

## Communities (138 total, 61 thin omitted)

### Community 0 - "StudioDocument"
Cohesion: 0.05
Nodes (8): DocumentChangeStore, DocumentsController, DocumentClassrooms, DocumentMaterials, DocumentTypes, DocumentWorkspace, countWordingChanges(), StudioDocument

### Community 3 - "assessment-validation.ts"
Cohesion: 0.11
Nodes (31): addressesTopic(), genericTitleWords, sourceCoverageIssues(), titleTopics(), words(), copiesTeacherGuidance(), draftIssue(), InvalidAssessmentError (+23 more)

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (43): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+35 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "ClassroomsService"
Cohesion: 0.11
Nodes (5): ClassroomRepository, ClassroomsService, Classroom, ClassroomDetail, documentKind()

### Community 8 - "postgres-sources.ts"
Cohesion: 0.32
Nodes (3): Chunk, PostgresSources, SourceRow

### Community 9 - "ollama-generator.ts"
Cohesion: 0.19
Nodes (18): assessmentDraftRequest(), formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount(), abiturTaskSlots() (+10 more)

### Community 10 - "StudioController"
Cohesion: 0.14
Nodes (3): StudioController, StudioModels, 5. Finish composition and enforce dependencies

### Community 11 - "hlm.ts"
Cohesion: 0.14
Nodes (12): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, observedElements (+4 more)

### Community 14 - "PostgresGenerationJobs"
Cohesion: 0.13
Nodes (5): GenerationJob, JobClaim, jobFromRow(), PostgresGenerationJobs, encode()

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
Cohesion: 0.12
Nodes (8): simplifyWording(), GenerationJobs, briefLimits(), GenerationObserver, GenerationService, recordModelRequest(), JobRow, Job

### Community 21 - "PostgresDocumentTypes"
Cohesion: 0.22
Nodes (3): duplicateTitle(), PostgresDocumentTypes, view()

### Community 22 - "ref_node_crypto"
Cohesion: 0.10
Nodes (4): @playwright/test, seedExam(), ensureDocumentTypes(), labels

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 25 - "sources.module.ts"
Cohesion: 0.08
Nodes (9): ClassLibrary, ClassLibraryController, uploadSchema, LibraryClassrooms, SourceProcessor, SourceWorker, SourcesModule, TeacherLibraryController (+1 more)

### Community 26 - "app.module.ts"
Cohesion: 0.10
Nodes (19): AuditModule, TeacherAuthModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, ExportsModule, GenerationModule (+11 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "exam-grading-implementation-plan.md"
Cohesion: 0.10
Nodes (18): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+10 more)

### Community 29 - "retrieval.ts"
Cohesion: 0.18
Nodes (16): closeText(), cosine(), DemoIndex, formatId(), isReferenceBoilerplate(), isTaskOnlyPassage(), keywordRank(), RetrievalSource (+8 more)

### Community 30 - "DocumentContextInput"
Cohesion: 0.32
Nodes (3): CreateDocumentInput, ClassDocumentSelection, DocumentContextInput

### Community 31 - "@nestjs/common"
Cohesion: 0.12
Nodes (21): copySchema, formatSchema, enqueueSchema, Params, PrivateResponse, editSchema, MAX_UPLOAD, normalize() (+13 more)

### Community 32 - "classrooms.ts"
Cohesion: 0.14
Nodes (17): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+9 more)

### Community 37 - "api.test.mjs"
Cohesion: 0.12
Nodes (17): docx, client, port, server, client, start(), terminalJob(), apiClient() (+9 more)

### Community 39 - "document-types.service.ts"
Cohesion: 0.16
Nodes (17): cited(), CurriculumChunk, levels, suggestCurriculum(), DocumentTypeUpdate, Row, afbGuidanceSchema, Curriculum (+9 more)

### Community 41 - "background-queues.test.mjs"
Cohesion: 0.06
Nodes (6): api, directory, withStore(), teardown(), dropTestSchema(), postgresFixture()

### Community 43 - "documents.controller.ts"
Cohesion: 0.11
Nodes (18): PositionedTopic, DocumentChanges, commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema (+10 more)

### Community 45 - "dependencies"
Cohesion: 0.06
Nodes (36): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+28 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "classrooms-api.ts"
Cohesion: 0.06
Nodes (6): ClassStudents, StudentRow, ClassroomsApi, BulkDelete, TableColumn, Student

### Community 53 - "postgres-audit-records.ts"
Cohesion: 0.15
Nodes (8): AuditRecords, AuditResult, AuditRow, orderBy, PostgresAuditRecords, AuditApi, AuditPage, AuditSearch

### Community 58 - ".constructor"
Cohesion: 0.12
Nodes (5): SourceCommandStorage, Upload, SourcesService, PendingFile, ClassMaterialInput

### Community 59 - "SourceProcessingStorage"
Cohesion: 0.17
Nodes (7): ExtractedText, PendingSource, SourceProcessingStorage, SourceToCopy, SourceTransactions, LibraryMaterial, ClassMaterial

### Community 61 - "Generator"
Cohesion: 0.08
Nodes (24): ModelAssessment, modelAssessmentSchema, modelQuestion, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization (+16 more)

### Community 63 - "TeacherAuthController"
Cohesion: 0.15
Nodes (3): PostgresTeacherAuth, scrypt, TeacherAuthController

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "Revision"
Cohesion: 0.21
Nodes (6): ContextRow, DocumentRow, RevisionRow, VersionHistory, Revision, settingsSchema

### Community 70 - "grading.ts"
Cohesion: 0.08
Nodes (29): Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 0 · Prepare the branch, 1 · Define the grading contract and deterministic rules, 2 · Persist grading separately from exam editing (+21 more)

### Community 72 - "extract-text.ts"
Cohesion: 0.14
Nodes (15): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), pdf-parse@2.4.5 (+7 more)

### Community 73 - "qdrant-index.ts"
Cohesion: 0.21
Nodes (7): countResponse, deleteResponse, embeddingResponse, hitsResponse, QdrantIndex, Hit, Passage

### Community 74 - "assessment-export.ts"
Cohesion: 0.32
Nodes (11): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+3 more)

### Community 76 - "ui"
Cohesion: 0.16
Nodes (27): labels, ui(), Section, evidenceFor(), Section, emptyClass, example, Form (+19 more)

### Community 77 - "DocumentSummary"
Cohesion: 0.18
Nodes (3): contextView(), AssessmentsPage, DocumentSummary

### Community 79 - "api/src/main.ts"
Cohesion: 0.08
Nodes (21): AppModule, sessionToken(), generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger (+13 more)

### Community 80 - ".enqueue"
Cohesion: 0.15
Nodes (3): Responsibilities and dependencies, GenerationController, GenerationRequests

### Community 81 - "Scope"
Cohesion: 0.12
Nodes (9): GradingStore, ListRecord, RecordData, PostgresGradingStore, NewPaper, PaperHeader, PaperIdentity, PaperReview (+1 more)

### Community 82 - "ProviderError"
Cohesion: 0.13
Nodes (15): ProviderError, defaultSampling, ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo, OllamaClient (+7 more)

### Community 83 - "StudioStore"
Cohesion: 0.12
Nodes (5): GenerationWorker, BackgroundQueue, logger, retryDelays, StudioStore

### Community 85 - "LessonInput"
Cohesion: 0.22
Nodes (4): ClassroomRow, LessonRow, Lesson, LessonInput

### Community 88 - "ollama-generator.ts"
Cohesion: 0.24
Nodes (10): assessmentDraftInstructions, assessmentRevisionInstructions, pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), simplerWordingInstructions, simplerWordingSchema, wordingInput() (+2 more)

### Community 89 - "DocumentTypeGuidanceModel"
Cohesion: 0.33
Nodes (4): DocumentTypeGuidanceModel, DocumentTypeGuidancePassage, plainGuidance(), DemoDocumentTypeGuidanceModel

### Community 90 - "DocumentTypesManager"
Cohesion: 0.13
Nodes (3): DocumentTypesManager, DocumentType, DocumentTypeSnapshot

### Community 91 - "hlm-table.ts"
Cohesion: 0.37
Nodes (10): HlmCaption, HlmTable, HlmTableContainer, HlmTBody, HlmTd, HlmTFoot, HlmTh, HlmTHead (+2 more)

### Community 96 - "VectorIndex"
Cohesion: 0.15
Nodes (5): extractFile(), LocalSourceFiles, readSubmission(), VectorIndex, SourceFiles

### Community 98 - "app.ts"
Cohesion: 0.11
Nodes (30): TeacherProfile, initializeLocale(), InterfaceLocale, interfaceLocale, rememberLocale(), requested, numberFormat, durationFormat (+22 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.20
Nodes (14): Change, checkMapping(), conflict(), empty(), GradingService, Scope, paperHeader(), aiScores() (+6 more)

### Community 101 - "compare-versions.ts"
Cohesion: 0.32
Nodes (6): compare(), settings(), fields, locate(), Located, orderAmongShared()

### Community 102 - "compilerOptions"
Cohesion: 0.20
Nodes (8): extends, include, compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 104 - "http/application-error.ts"
Cohesion: 0.25
Nodes (4): ApplicationErrorFilter, statusByKind, @nestjs/core@12.4.2, @nestjs/core

### Community 105 - "build.mjs"
Cohesion: 0.20
Nodes (8): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program

### Community 106 - "grading-panel.ts"
Cohesion: 0.12
Nodes (9): AssessmentProgress, studentCopy, gradingCopy, PaperRow, PaperStudent, approvedVersions(), finalizedScores(), Submissions (+1 more)

### Community 107 - ".run"
Cohesion: 0.05
Nodes (4): classroomView(), lessonView(), PostgresClassrooms, PostgresSourceStorage

### Community 108 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, noEmitOnError, outDir, rootDir (+1 more)

### Community 109 - "hlm-tooltip.ts"
Cohesion: 0.25
Nodes (6): hlm(), arrowPositionClasses, DEFAULT_TOOLTIP_CONTENT_CLASSES, DEFAULT_TOOLTIP_SVG_CLASS, HlmTooltip, HlmTooltipImports

### Community 111 - "postgres-database.ts"
Cohesion: 0.18
Nodes (9): logger, migrationDirectory, migrationFiles(), 0. Establish the baseline, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters (+1 more)

### Community 112 - "generation.service.ts"
Cohesion: 0.18
Nodes (14): ApplicationError, ExportData, generationParameters(), generationPromptVersion(), PROMPT_VERSION, GenerationInput, GenerationContext, DraftReview (+6 more)

### Community 113 - "postgres-teacher-auth.ts"
Cohesion: 0.31
Nodes (6): loginSchema, registerSchema, Teacher, berlinSchools, countries, federalStates

### Community 114 - "Review findings"
Cohesion: 0.33
Nodes (3): ExportDocument, ExportsController, Review findings

### Community 115 - "question-operator.ts"
Cohesion: 0.33
Nodes (3): AfbLevel, operators, questionOperator()

### Community 120 - "src/index.ts"
Cohesion: 0.08
Nodes (29): applyQuestionPreview(), isAssessment(), Copy, LibrarySection, ReviewMode, workspaceTabs, briefSchema, isExamPlan() (+21 more)

### Community 122 - "brief.ts"
Cohesion: 0.18
Nodes (8): isLegacyGradingPrompt(), kinds, renumberTaskWarning(), singleTaskReference(), topicTextLimit, warningLengthLimit, warningTaskNumber(), documentTypeSnapshotSchema

### Community 124 - "audit.ts"
Cohesion: 0.33
Nodes (5): AuditReviewPass, auditSearchSchema, auditSorts, AuditStage, auditStages

### Community 125 - "@angular/core"
Cohesion: 0.13
Nodes (10): Notifications, ApiError, RequestOptions, StudioApi, authCopy, stateNames, DocumentExport, Copy (+2 more)

### Community 126 - "document-types.controller.ts"
Cohesion: 0.40
Nodes (4): suggestionSchema, updateSchema, documentTypeGuidanceRequestSchema, documentTypeInputSchema

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 808 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **61 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `check()` connect `check` to `StudioDocument`, `GradingController`, `StudioController`, `sources.module.ts`, `@nestjs/common`, `classrooms.ts`, `documents.controller.ts`, `SourceWorker`, `TeacherAuthController`, `DocumentTypesController`, `AuditService`, `.enqueue`, `.run`, `postgres-teacher-auth.ts`, `.export`, `document-types.controller.ts`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `StudioDocument` be split into smaller, more focused modules?**
  _Cohesion score 0.05123456790123457 - nodes in this community are weakly interconnected._
- **Why does `WorkspaceStore` connect `WorkspaceStore` to `StudioDocument`, `ollama-generator.ts`, `DocumentContextInput`, `.runAfterQuestionEdits`, `.publish`, `.flush`, `Notifications`, `.change`, `Revision`, `ui`, `.enqueue`, `app.ts`, `Source`, `grading-panel.ts`, `generation.service.ts`, `Question`, `src/index.ts`, `@angular/core`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.048726467331118496 - nodes in this community are weakly interconnected._
- **Why does `AssessmentEditor` connect `AssessmentEditor` to `Notifications`, `ui`, `question-operator.ts`, `Question`, `brief.ts`, `.removeQuestionById`, `examStudentInstructions`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `assessment-validation.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1066066066066066 - nodes in this community are weakly interconnected._