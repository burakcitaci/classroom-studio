# Graph Report - classroom-studio  (2026-12-31)

## Corpus Check
- 276 files · ~191,266 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2730 nodes · 7167 edges · 118 communities (75 shown, 43 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 465 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `66d29ab7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DocumentsController
- WorkspaceStore
- GradingController
- assessment-validation.ts
- package.json
- DataTable
- Documented Teacher Workflow
- ClassroomsService
- documents.service.ts
- ollama-generator.ts
- StudioController
- hlm.ts
- .constructor
- .run
- PostgresGenerationJobs
- documents-page.ts
- verify Configuration
- DocumentFiling
- compilerOptions
- nx.json Configuration
- Job
- PostgresDocumentTypes
- ref_node_crypto
- postgres
- check
- document-types.service.ts
- app.module.ts
- scripts Configuration
- exam-grading-implementation-plan.md
- retrieval.ts
- Settings
- StudioStore
- classrooms.ts
- AssessmentEditor
- PostgresClassrooms
- ollama-adapters.test.mjs
- api.test.mjs
- GradingStore
- document-workspace.ts
- background-queues.test.mjs
- .flush
- documents.controller.ts
- ClassLibraryPanel
- dependencies
- assessment-output-schema.ts
- QuestionCard
- DocumentsApi
- build.mjs
- studio-backup.mjs
- GradingPanel
- classrooms-api.ts
- postgres-audit-records.ts
- CreateDocument
- SourceMaterials
- ClassroomsPage
- grading.service.ts
- .constructor
- ref_node_crypto
- PostgresDocuments
- ollama-generator.ts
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
- assessment-export.ts
- PostgresGradingStore
- ui
- postgres-documents.ts
- Classroom
- api/src/main.ts
- .enqueue
- postgres-grading-store.ts
- ProviderError
- StudioStore
- AuditPage
- ClassroomsService
- DocumentHeader
- TeacherLibraryPage
- DocumentTypeGuidanceModel
- DocumentTypesManager
- hlm-table.ts
- Responsibilities and dependencies
- VersionComparison
- App
- app.ts
- Source
- grading.service.ts
- compare-versions.ts
- compilerOptions
- GenerationAudit
- src/application-error.ts
- ref_node_fs
- grading-panel.ts
- compilerOptions
- hlm-tooltip.ts
- generation.service.ts
- postgres-teacher-auth.ts
- Review findings
- Question
- .export
- TeacherAuthPage
- src/index.ts
- brief.ts
- @angular/core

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
- `5. Finish composition and enforce dependencies` --references--> `StudioController`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/studio.controller.ts
- `7 · Build the teacher workflow` --references--> `WorkspaceAutosave`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/web/src/app/features/workspace/workspace-autosave.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts
- `Responsibilities and dependencies` --references--> `PostgresDatabase`  [INFERRED]
  AGENTS.md → apps/api/src/persistence/postgres-database.ts

## Import Cycles
- None detected.

## Communities (118 total, 43 thin omitted)

### Community 3 - "assessment-validation.ts"
Cohesion: 0.23
Nodes (16): addressesTopic(), genericTitleWords, sourceCoverageIssues(), titleTopics(), words(), copiesTeacherGuidance(), draftIssue(), subjectGroup() (+8 more)

### Community 4 - "package.json"
Cohesion: 0.05
Nodes (51): @angular/compiler@22.2.5, tailwind-merge@3.7.0, tslib@2.9.1, devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6 (+43 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 8 - "documents.service.ts"
Cohesion: 0.10
Nodes (12): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentTypes, DocumentWorkspace, Brief, ClassDocumentSelection, ClassLibrary (+4 more)

### Community 9 - "ollama-generator.ts"
Cohesion: 0.18
Nodes (19): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder() (+11 more)

### Community 10 - "StudioController"
Cohesion: 0.13
Nodes (5): geminiSetup, sampleSchema, StudioController, StudioGemini, StudioModels

### Community 11 - "hlm.ts"
Cohesion: 0.14
Nodes (12): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, observedElements (+4 more)

### Community 14 - "PostgresGenerationJobs"
Cohesion: 0.15
Nodes (4): JobClaim, jobFromRow(), PostgresGenerationJobs, encode()

### Community 15 - "documents-page.ts"
Cohesion: 0.15
Nodes (10): BulkDelete, RemoteTablePage, SortDirection, TablePageRequest, TableRecord, TableSort, HlmButton, Icon (+2 more)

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
Cohesion: 0.14
Nodes (6): GenerationJob, GenerationJobs, GenerationObserver, GenerationService, recordModelRequest(), Job

### Community 21 - "PostgresDocumentTypes"
Cohesion: 0.11
Nodes (3): duplicateTitle(), PostgresDocumentTypes, view()

### Community 22 - "ref_node_crypto"
Cohesion: 0.12
Nodes (4): @playwright/test, seedExam(), ensureDocumentTypes(), labels

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 25 - "document-types.service.ts"
Cohesion: 0.13
Nodes (17): cited(), CurriculumChunk, levels, suggestCurriculum(), DocumentTypeUpdate, Row, afbGuidanceSchema, Curriculum (+9 more)

### Community 26 - "app.module.ts"
Cohesion: 0.11
Nodes (19): AuditModule, TeacherAuthModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, GenerationModule (+11 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "exam-grading-implementation-plan.md"
Cohesion: 0.14
Nodes (12): Classroom Studio design system, Foundation, Frontend checks, Page layout and tables, Shared Angular components, Status and feedback, 1. Start with this acceptance test, 2. Boundaries in the current code (+4 more)

### Community 29 - "retrieval.ts"
Cohesion: 0.05
Nodes (41): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), chunksForSource(), sourceText(), SourceRequest (+33 more)

### Community 30 - "Settings"
Cohesion: 0.29
Nodes (5): ExportData, GenerationInput, Side, Assessment, Settings

### Community 31 - "StudioStore"
Cohesion: 0.08
Nodes (23): ClassroomRow, logger, migrationDirectory, migrationFiles(), Chunk, SourceRow, StudioStore, ClassLibrary (+15 more)

### Community 32 - "classrooms.ts"
Cohesion: 0.14
Nodes (16): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+8 more)

### Community 34 - "PostgresClassrooms"
Cohesion: 0.16
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 37 - "api.test.mjs"
Cohesion: 0.17
Nodes (14): docx, client, start(), terminalJob(), apiClient(), authenticate(), json(), send() (+6 more)

### Community 38 - "GradingStore"
Cohesion: 0.08
Nodes (3): GradingApi, GradingStore, Paper

### Community 39 - "document-workspace.ts"
Cohesion: 0.13
Nodes (8): generationAuditTitle, DocumentTabs, DocumentWorkspace, documentTabs, HlmSheet, IconName, icons, TeacherDialog

### Community 43 - "documents.controller.ts"
Cohesion: 0.09
Nodes (23): suggestionSchema, updateSchema, commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema (+15 more)

### Community 44 - "ClassLibraryPanel"
Cohesion: 0.07
Nodes (4): PositionedTopic, LibraryClassrooms, ClassLibraryPanel, ClassTopic

### Community 45 - "dependencies"
Cohesion: 0.06
Nodes (34): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5, clsx@2.1.1 (+26 more)

### Community 46 - "assessment-output-schema.ts"
Cohesion: 0.12
Nodes (14): modelAssessmentSchema, modelQuestion, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization, demoWording() (+6 more)

### Community 49 - "build.mjs"
Cohesion: 0.18
Nodes (10): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+2 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "classrooms-api.ts"
Cohesion: 0.06
Nodes (13): ClassDocuments, ClassStudents, StudentRow, ClassroomsApi, emptyClass, example, Form, studentCopy (+5 more)

### Community 53 - "postgres-audit-records.ts"
Cohesion: 0.10
Nodes (13): AuditController, AuditRecords, AuditService, AuditResult, orderBy, PostgresAuditRecords, AuditPage, AuditReviewPass (+5 more)

### Community 56 - "ClassroomsPage"
Cohesion: 0.05
Nodes (4): AssessmentsPage, ClassroomsPage, DocumentsPage, DocumentSummary

### Community 57 - "grading.service.ts"
Cohesion: 0.23
Nodes (13): Change, checkMapping(), paperHeader(), aiScores(), mapAnswers(), requireValid(), rubric(), score() (+5 more)

### Community 58 - ".constructor"
Cohesion: 0.10
Nodes (6): SourceCommandStorage, normalize(), splitText(), SourcesService, PendingFile, ClassMaterialInput

### Community 59 - "ref_node_crypto"
Cohesion: 0.24
Nodes (3): pg, teardown(), dropTestSchema()

### Community 61 - "ollama-generator.ts"
Cohesion: 0.15
Nodes (17): ModelAssessment, removeCopiedInstructions(), pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), wordingInput(), generationParameters(), FactPassage (+9 more)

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
Cohesion: 0.13
Nodes (3): DocumentChangeStore, VersionHistory, Revision

### Community 70 - "grading.ts"
Cohesion: 0.08
Nodes (29): Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 0 · Prepare the branch, 1 · Define the grading contract and deterministic rules, 2 · Persist grading separately from exam editing (+21 more)

### Community 72 - "extract-text.ts"
Cohesion: 0.14
Nodes (15): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), pdf-parse@2.4.5 (+7 more)

### Community 74 - "assessment-export.ts"
Cohesion: 0.18
Nodes (14): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+6 more)

### Community 76 - "ui"
Cohesion: 0.14
Nodes (22): Section, evidenceFor(), Section, AfbLevel, operators, questionOperator(), stateNames, GenerationControls (+14 more)

### Community 77 - "postgres-documents.ts"
Cohesion: 0.10
Nodes (9): ContextRow, contextView(), DocumentRow, PostgresDocuments, RevisionRow, decode(), now(), DocumentActivity (+1 more)

### Community 79 - "api/src/main.ts"
Cohesion: 0.08
Nodes (21): AppModule, sessionToken(), generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger (+13 more)

### Community 81 - "postgres-grading-store.ts"
Cohesion: 0.36
Nodes (7): ListRecord, RecordData, NewPaper, PaperHeader, PaperIdentity, PaperReview, PaperSummary

### Community 82 - "ProviderError"
Cohesion: 0.10
Nodes (20): ProviderError, defaultSampling, canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, ChatRequest (+12 more)

### Community 83 - "StudioStore"
Cohesion: 0.11
Nodes (11): GenerationWorker, JobRow, BackgroundQueue, logger, retryDelays, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities (+3 more)

### Community 84 - "AuditPage"
Cohesion: 0.08
Nodes (4): AuditRow, AuditDetailSheet, AuditPage, AuditRecord

### Community 85 - "ClassroomsService"
Cohesion: 0.14
Nodes (6): ClassroomsService, LessonRow, ClassroomDetail, Lesson, LessonInput, documentKind()

### Community 89 - "DocumentTypeGuidanceModel"
Cohesion: 0.29
Nodes (5): DocumentTypeGuidanceModel, DocumentTypeGuidancePassage, plainGuidance(), DemoDocumentTypeGuidanceModel, documentTypeGuidanceResponseSchema

### Community 90 - "DocumentTypesManager"
Cohesion: 0.12
Nodes (3): DocumentTypesManager, DocumentTypesStore, DocumentType

### Community 91 - "hlm-table.ts"
Cohesion: 0.37
Nodes (10): HlmCaption, HlmTable, HlmTableContainer, HlmTBody, HlmTd, HlmTFoot, HlmTh, HlmTHead (+2 more)

### Community 92 - "Responsibilities and dependencies"
Cohesion: 0.08
Nodes (10): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Responsibilities and dependencies, Testing and quality gates, Working in this repository, DocumentChanges (+2 more)

### Community 98 - "app.ts"
Cohesion: 0.14
Nodes (21): TeacherProfile, initializeLocale(), InterfaceLocale, interfaceLocale, rememberLocale(), requested, labels, ui() (+13 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.21
Nodes (5): conflict(), empty(), GradingService, GradingStore, Scope

### Community 101 - "compare-versions.ts"
Cohesion: 0.32
Nodes (6): compare(), settings(), fields, locate(), Located, orderAmongShared()

### Community 102 - "compilerOptions"
Cohesion: 0.20
Nodes (8): extends, include, compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 104 - "src/application-error.ts"
Cohesion: 0.23
Nodes (5): ApplicationError, ApplicationErrorFilter, statusByKind, selectSources(), @nestjs/core

### Community 105 - "ref_node_fs"
Cohesion: 0.10
Nodes (8): extractFile(), LocalSourceFiles, readSubmission(), api, directory, client, port, server

### Community 106 - "grading-panel.ts"
Cohesion: 0.17
Nodes (7): AssessmentProgress, gradingCopy, PaperRow, approvedVersions(), finalizedScores(), Submissions, SubmissionRow

### Community 108 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, noEmitOnError, outDir, rootDir (+1 more)

### Community 109 - "hlm-tooltip.ts"
Cohesion: 0.25
Nodes (6): hlm(), arrowPositionClasses, DEFAULT_TOOLTIP_CONTENT_CLASSES, DEFAULT_TOOLTIP_SVG_CLASS, HlmTooltip, HlmTooltipImports

### Community 112 - "generation.service.ts"
Cohesion: 0.21
Nodes (12): InvalidAssessmentError, validateAssessment(), citationId(), generationPromptVersion(), PROMPT_VERSION, addUsage(), DraftReview, reviewDraft() (+4 more)

### Community 113 - "postgres-teacher-auth.ts"
Cohesion: 0.31
Nodes (6): loginSchema, registerSchema, Teacher, berlinSchools, countries, federalStates

### Community 114 - "Review findings"
Cohesion: 0.24
Nodes (5): ExportDocument, copySchema, ExportsController, formatSchema, ExportsModule

### Community 120 - "src/index.ts"
Cohesion: 0.10
Nodes (26): applyQuestionPreview(), isAssessment(), Copy, LibrarySection, ReviewMode, workspaceTabs, briefSchema, isExamPlan() (+18 more)

### Community 122 - "brief.ts"
Cohesion: 0.24
Nodes (7): kinds, renumberTaskWarning(), singleTaskReference(), topicTextLimit, warningLengthLimit, warningTaskNumber(), documentTypeSnapshotSchema

### Community 125 - "@angular/core"
Cohesion: 0.11
Nodes (11): Notifications, ApiError, RequestOptions, StudioApi, AuditApi, DocumentExport, Copy, TeacherSourceClass (+3 more)

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 813 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **43 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `documents.service.ts`, `documents-page.ts`, `Settings`, `.publish`, `document-workspace.ts`, `.flush`, `classrooms-api.ts`, `grading.service.ts`, `Notifications`, `Revision`, `ui`, `.saveQuestion`, `Responsibilities and dependencies`, `.generate`, `app.ts`, `Source`, `grading-panel.ts`, `Question`, `src/index.ts`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.04336734693877551 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `DocumentsController`, `GradingController`, `StudioController`, `StudioStore`, `classrooms.ts`, `documents.controller.ts`, `ClassLibraryPanel`, `postgres-audit-records.ts`, `SourceWorker`, `TeacherAuthController`, `DocumentTypesController`, `.enqueue`, `.one`, `postgres-teacher-auth.ts`, `Review findings`, `.export`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05079825834542816 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `@angular/core` to `package.json`, `hlm.ts`, `documents-page.ts`, `document-workspace.ts`, `dependencies`, `classrooms-api.ts`, `ui`, `hlm-table.ts`, `app.ts`, `grading-panel.ts`, `hlm-tooltip.ts`, `src/index.ts`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `Documented Teacher Workflow` be split into smaller, more focused modules?**
  _Cohesion score 0.09247311827956989 - nodes in this community are weakly interconnected._