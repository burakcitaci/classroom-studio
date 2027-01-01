# Graph Report - classroom-studio  (2027-01-01)

## Corpus Check
- 277 files · ~194,709 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2758 nodes · 7256 edges · 125 communities (77 shown, 48 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 469 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `003abbb4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DocumentsController
- WorkspaceStore
- GradingController
- ClassroomsApi
- package.json
- DataTable
- Documented Teacher Workflow
- ClassroomsService
- documents.service.ts
- assessment-validation.ts
- studio-store.ts
- hlm.ts
- .constructor
- PostgresClassrooms
- PostgresGenerationJobs
- SourcesController
- verify Configuration
- DocumentFiling
- compilerOptions
- nx.json Configuration
- Job
- PostgresDocumentTypes
- ref_node_crypto
- postgres
- check
- document-type-guidance.ts
- smoke-ollama.mjs
- scripts Configuration
- 3. Implement in order
- retrieval.ts
- grading.service.ts
- documents.controller.ts
- classrooms.ts
- AssessmentEditor
- ollama-adapters.test.mjs
- api.test.mjs
- GradingStore
- document-workspace.ts
- app.module.ts
- .flush
- generation.service.ts
- ClassLibraryPanel
- dependencies
- Settings
- QuestionCard
- DocumentsApi
- ClassMaterialInput
- studio-backup.mjs
- GradingPanel
- ui
- postgres-audit-records.ts
- CreateDocument
- SourceMaterials
- ClassroomsPage
- extract-text.ts
- SourcesService
- build.mjs
- ProviderError
- document-types.ts
- TeacherAuthController
- Notifications
- .prettierrc.json
- ollama-generator.ts
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- Revision
- AssessmentBrief
- Review findings
- DocumentTypesController
- exam-reference.ts
- assessment-export.ts
- GradingApi
- assessment-brief.ts
- .detail
- studio.controller.ts
- api/src/main.ts
- .enqueue
- postgres-grading-store.ts
- grading.service.ts
- StudioStore
- AuditPage
- LessonInput
- DocumentHeader
- TeacherLibraryPage
- http/application-error.ts
- ProviderError
- DocumentTypesManager
- hlm-table.ts
- WorkspaceAutosave
- assessment-source-coverage.ts
- App
- Classroom Studio design system
- GenerationApi
- Source
- grading.service.ts
- compare-versions.ts
- compilerOptions
- ClassroomInput
- grading-panel.ts
- .run
- compilerOptions
- hlm-tooltip.ts
- Classroom Studio engineering guide
- @angular/core
- DocumentType
- postgres-teacher-auth.ts
- PostgresDocuments
- architecture.test.mjs
- Question
- StudioToaster
- TeacherAuthPage
- src/index.ts
- @typescript-eslint/parser
- brief.ts
- rxjs

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 156 edges
2. `check()` - 63 edges
3. `@angular/core` - 58 edges
4. `ui()` - 54 edges
5. `Job` - 51 edges
6. `StudioStore` - 50 edges
7. `AssessmentEditor` - 42 edges
8. `GradingPanel` - 39 edges
9. `Settings` - 39 edges
10. `Revision` - 38 edges

## Surprising Connections (you probably didn't know these)
- `2 · Persist grading separately from exam editing` --references--> `StudioStore`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/persistence/studio-store.ts
- `3. Separate classroom, source, and retrieval responsibilities` --references--> `BackgroundQueue`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/background-queue.ts
- `7 · Build the teacher workflow` --references--> `WorkspaceAutosave`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/web/src/app/features/workspace/workspace-autosave.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts
- `Responsibilities and dependencies` --references--> `WorkspaceStore`  [INFERRED]
  AGENTS.md → apps/web/src/app/features/workspace/workspace-store.ts

## Import Cycles
- None detected.

## Communities (125 total, 48 thin omitted)

### Community 3 - "ClassroomsApi"
Cohesion: 0.06
Nodes (14): ClassDocuments, ClassStudents, StudentRow, ClassroomsApi, emptyClass, example, Form, studentCopy (+6 more)

### Community 4 - "package.json"
Cohesion: 0.07
Nodes (39): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+31 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "ClassroomsService"
Cohesion: 0.15
Nodes (3): ClassroomRepository, ClassroomsService, Classroom

### Community 8 - "documents.service.ts"
Cohesion: 0.08
Nodes (11): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentsService, DocumentTypes, DocumentWorkspace, ClassDocumentSelection, DocumentContextInput (+3 more)

### Community 9 - "assessment-validation.ts"
Cohesion: 0.12
Nodes (31): assessmentDraftRequest(), formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount(), abiturTaskSlots() (+23 more)

### Community 10 - "studio-store.ts"
Cohesion: 0.12
Nodes (9): ClassroomRow, GradingModule, logger, migrationDirectory, migrationFiles(), GRADING_PROVIDER, extractFile(), LocalSourceFiles (+1 more)

### Community 11 - "hlm.ts"
Cohesion: 0.14
Nodes (12): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, observedElements (+4 more)

### Community 12 - ".constructor"
Cohesion: 0.20
Nodes (3): DocumentTypeRepository, DocumentTypesService, DocumentTypeInput

### Community 13 - "PostgresClassrooms"
Cohesion: 0.09
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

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
Cohesion: 0.08
Nodes (12): simplifyWording(), GenerationJob, GenerationJobs, addUsage(), reviewDraft(), reviewPass(), briefLimits(), GenerationObserver (+4 more)

### Community 21 - "PostgresDocumentTypes"
Cohesion: 0.16
Nodes (7): DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view(), encode(), now()

### Community 22 - "ref_node_crypto"
Cohesion: 0.11
Nodes (3): @playwright/test, seedExam(), labels

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 25 - "document-type-guidance.ts"
Cohesion: 0.39
Nodes (4): DocumentTypeGuidanceModel, DocumentTypeGuidancePassage, plainGuidance(), DemoDocumentTypeGuidanceModel

### Community 26 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "3. Implement in order"
Cohesion: 0.15
Nodes (13): 0 · Prepare the branch, 1. Start with this acceptance test, 2. Boundaries in the current code, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 4. Release checks for grading quality and privacy (+5 more)

### Community 29 - "retrieval.ts"
Cohesion: 0.06
Nodes (30): countResponse, deleteResponse, embeddingResponse, hitsResponse, QdrantIndex, closeText(), cosine(), DemoIndex (+22 more)

### Community 30 - "grading.service.ts"
Cohesion: 0.11
Nodes (21): Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 1 · Define the grading contract and deterministic rules, 5 · Add a narrow, local grading provider, answers (+13 more)

### Community 31 - "documents.controller.ts"
Cohesion: 0.08
Nodes (25): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+17 more)

### Community 32 - "classrooms.ts"
Cohesion: 0.12
Nodes (19): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+11 more)

### Community 37 - "api.test.mjs"
Cohesion: 0.12
Nodes (15): docx, client, start(), terminalJob(), apiClient(), authenticate(), json(), send() (+7 more)

### Community 39 - "document-workspace.ts"
Cohesion: 0.16
Nodes (6): generationAuditTitle, DocumentTabs, DocumentWorkspace, documentTabs, IconName, icons

### Community 40 - "app.module.ts"
Cohesion: 0.10
Nodes (22): AuditModule, TeacherAuthModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule (+14 more)

### Community 43 - "generation.service.ts"
Cohesion: 0.16
Nodes (14): ModelAssessment, generationParameters(), generationPromptVersion(), PROMPT_VERSION, GenerationContext, Generator, DraftReview, ReviewDependencies (+6 more)

### Community 44 - "ClassLibraryPanel"
Cohesion: 0.13
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 45 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+32 more)

### Community 46 - "Settings"
Cohesion: 0.11
Nodes (20): ApplicationError, ExportData, factPassages(), isExamReference(), GenerationInput, JobClaim, GenerationSource, GenerationSourceReader (+12 more)

### Community 48 - "DocumentsApi"
Cohesion: 0.07
Nodes (4): DocumentsApi, VersionHistory, Revision, Working

### Community 49 - "ClassMaterialInput"
Cohesion: 0.18
Nodes (6): ClassLibrary, LibraryClassrooms, Upload, PendingFile, ClassLibrary, ClassMaterialInput

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "ui"
Cohesion: 0.11
Nodes (33): TeacherProfile, initializeLocale(), InterfaceLocale, interfaceLocale, rememberLocale(), requested, labels, ui() (+25 more)

### Community 53 - "postgres-audit-records.ts"
Cohesion: 0.08
Nodes (15): AuditController, AuditRecords, AuditService, AuditResult, AuditRow, orderBy, PostgresAuditRecords, AuditPage (+7 more)

### Community 56 - "ClassroomsPage"
Cohesion: 0.05
Nodes (4): AssessmentsPage, ClassroomsPage, DocumentsPage, DocumentSummary

### Community 57 - "extract-text.ts"
Cohesion: 0.14
Nodes (17): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), normalize() (+9 more)

### Community 60 - "build.mjs"
Cohesion: 0.18
Nodes (10): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+2 more)

### Community 61 - "ProviderError"
Cohesion: 0.13
Nodes (17): ProviderError, defaultSampling, FactPassage, ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo (+9 more)

### Community 62 - "document-types.ts"
Cohesion: 0.14
Nodes (18): cited(), CurriculumChunk, levels, suggestCurriculum(), suggestionSchema, updateSchema, afbGuidanceSchema, Curriculum (+10 more)

### Community 63 - "TeacherAuthController"
Cohesion: 0.15
Nodes (3): PostgresTeacherAuth, scrypt, TeacherAuthController

### Community 64 - "Notifications"
Cohesion: 0.15
Nodes (3): Notifications, GenerationTracker, JobSummary

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - "ollama-generator.ts"
Cohesion: 0.12
Nodes (17): assessmentDraftInstructions, assessmentRevisionInstructions, modelAssessmentSchema, modelQuestion, ModelQuestion, replacementQuestionSchema, replacementScoringQuestionSchema, DemoGenerator (+9 more)

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 70 - "Review findings"
Cohesion: 0.14
Nodes (4): Chunk, SourceRow, ClassLibraryController, Review findings

### Community 72 - "exam-reference.ts"
Cohesion: 0.33
Nodes (10): comparable(), examQuestionCheck(), mapDistances(), phrases(), questionSections(), referenceMapDistances(), segments(), pastExamFactInstructions (+2 more)

### Community 74 - "assessment-export.ts"
Cohesion: 0.10
Nodes (17): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+9 more)

### Community 76 - "assessment-brief.ts"
Cohesion: 0.13
Nodes (23): Section, evidenceFor(), Section, AfbLevel, operators, questionOperator(), authCopy, stateNames (+15 more)

### Community 78 - "studio.controller.ts"
Cohesion: 0.08
Nodes (12): JobRow, StudioController, 0. Establish the baseline, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters, 5. Finish composition and enforce dependencies (+4 more)

### Community 79 - "api/src/main.ts"
Cohesion: 0.08
Nodes (20): AppModule, sessionToken(), generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger (+12 more)

### Community 81 - "postgres-grading-store.ts"
Cohesion: 0.19
Nodes (9): ListRecord, RecordData, Scope, PostgresGradingStore, NewPaper, PaperHeader, PaperIdentity, PaperReview (+1 more)

### Community 82 - "grading.service.ts"
Cohesion: 0.24
Nodes (10): Change, empty(), paperHeader(), aiScores(), mapAnswers(), rubric(), score(), Criterion (+2 more)

### Community 83 - "StudioStore"
Cohesion: 0.11
Nodes (11): Responsibilities and dependencies, GenerationWorker, BackgroundQueue, logger, retryDelays, StudioStore, SourceProcessor, SourceWorker (+3 more)

### Community 84 - "AuditPage"
Cohesion: 0.08
Nodes (3): AuditDetailSheet, AuditPage, AuditRecord

### Community 85 - "LessonInput"
Cohesion: 0.24
Nodes (3): LessonRow, Lesson, LessonInput

### Community 88 - "http/application-error.ts"
Cohesion: 0.29
Nodes (3): ApplicationErrorFilter, statusByKind, @nestjs/core

### Community 89 - "ProviderError"
Cohesion: 0.32
Nodes (6): canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, reviewOutputSchema

### Community 91 - "hlm-table.ts"
Cohesion: 0.37
Nodes (10): HlmCaption, HlmTable, HlmTableContainer, HlmTBody, HlmTd, HlmTFoot, HlmTh, HlmTHead (+2 more)

### Community 93 - "assessment-source-coverage.ts"
Cohesion: 0.60
Nodes (5): addressesTopic(), genericTitleWords, sourceCoverageIssues(), titleTopics(), words()

### Community 96 - "Classroom Studio design system"
Cohesion: 0.33
Nodes (6): Classroom Studio design system, Foundation, Frontend checks, Page layout and tables, Shared Angular components, Status and feedback

### Community 100 - "grading.service.ts"
Cohesion: 0.18
Nodes (6): checkMapping(), conflict(), GradingService, GradingStore, requireValid(), validateReview()

### Community 101 - "compare-versions.ts"
Cohesion: 0.17
Nodes (8): compare(), settings(), fields, locate(), Located, orderAmongShared(), VersionComparison, describe()

### Community 102 - "compilerOptions"
Cohesion: 0.20
Nodes (8): extends, include, compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 106 - "grading-panel.ts"
Cohesion: 0.16
Nodes (8): AssessmentProgress, gradingCopy, PaperRow, approvedVersions(), finalizedScores(), Submissions, SubmissionRow, totalPoints()

### Community 108 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, noEmitOnError, outDir, rootDir (+1 more)

### Community 109 - "hlm-tooltip.ts"
Cohesion: 0.25
Nodes (6): hlm(), arrowPositionClasses, DEFAULT_TOOLTIP_CONTENT_CLASSES, DEFAULT_TOOLTIP_SVG_CLASS, HlmTooltip, HlmTooltipImports

### Community 110 - "Classroom Studio engineering guide"
Cohesion: 0.29
Nodes (7): AI-assisted UI/UX work (addendum), Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository

### Community 111 - "@angular/core"
Cohesion: 0.13
Nodes (9): ApiError, RequestOptions, StudioApi, AuditApi, DocumentExport, Copy, TeacherSourceClass, downloadJson() (+1 more)

### Community 112 - "DocumentType"
Cohesion: 0.22
Nodes (3): DocumentTypesStore, DocumentType, DocumentTypeSnapshot

### Community 113 - "postgres-teacher-auth.ts"
Cohesion: 0.36
Nodes (6): loginSchema, registerSchema, Teacher, berlinSchools, countries, federalStates

### Community 114 - "PostgresDocuments"
Cohesion: 0.07
Nodes (6): PostgresDatabase, contextView(), PostgresDocuments, PostgresSources, decode(), DocumentActivity

### Community 120 - "src/index.ts"
Cohesion: 0.10
Nodes (23): applyQuestionPreview(), Copy, LibrarySection, ReviewMode, workspaceTabs, briefSchema, DocumentPage, assessmentLimits (+15 more)

### Community 122 - "brief.ts"
Cohesion: 0.20
Nodes (7): kinds, renumberTaskWarning(), singleTaskReference(), topicTextLimit, warningLengthLimit, warningTaskNumber(), documentTypeSnapshotSchema

### Community 127 - "rxjs"
Cohesion: 0.33
Nodes (4): rxjs@7.8.2, engines, node, rxjs

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 818 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `ClassroomsApi`, `documents.service.ts`, `.publish`, `document-workspace.ts`, `.flush`, `generation.service.ts`, `Settings`, `DocumentsApi`, `ui`, `Notifications`, `.resolveConflict`, `assessment-brief.ts`, `StudioStore`, `Source`, `.generate`, `grading-panel.ts`, `Question`, `src/index.ts`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.0463768115942029 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `DocumentsController`, `GradingController`, `SourcesController`, `documents.controller.ts`, `classrooms.ts`, `.transaction`, `app.module.ts`, `postgres-audit-records.ts`, `document-types.ts`, `TeacherAuthController`, `Review findings`, `DocumentTypesController`, `assessment-export.ts`, `studio.controller.ts`, `.enqueue`, `StudioStore`, `postgres-teacher-auth.ts`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `ClassroomsApi` be split into smaller, more focused modules?**
  _Cohesion score 0.06448979591836734 - nodes in this community are weakly interconnected._
- **Why does `Job` connect `Job` to `documents.service.ts`, `PostgresGenerationJobs`, `AssessmentEditor`, `.publish`, `generation.service.ts`, `Settings`, `ui`, `Notifications`, `assessment-brief.ts`, `studio.controller.ts`, `AuditPage`, `Source`, `.generate`, `@angular/core`, `PostgresDocuments`, `src/index.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07051282051282051 - nodes in this community are weakly interconnected._