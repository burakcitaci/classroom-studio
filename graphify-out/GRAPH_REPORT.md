# Graph Report - classroom-studio  (2026-12-31)

## Corpus Check
- 266 files · ~184,260 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2647 nodes · 6952 edges · 124 communities (71 shown, 53 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 447 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9cb98f8b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DocumentContextInput
- WorkspaceStore
- GradingController
- document-workspace.ts
- package.json
- DataTable
- Documented Teacher Workflow
- ClassroomsService
- PostgresDatabase
- assessment-validation.ts
- StudioController
- hlm.ts
- PostgresClassrooms
- classrooms-page.ts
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
- ClassLibraryPanel
- app.module.ts
- scripts Configuration
- 3. Implement in order
- assessment-validation.ts
- studio-telemetry.ts
- zod
- classrooms.ts
- AssessmentEditor
- Revision
- ollama-adapters.test.mjs
- api.test.mjs
- GradingStore
- generation.service.ts
- .flush
- qdrant-index.ts
- documents.service.ts
- dependencies
- SourceCommandStorage
- QuestionCard
- DocumentsApi
- grading.test.mjs
- studio-backup.mjs
- GradingPanel
- ClassroomsApi
- src/index.ts
- CreateDocument
- SourceMaterials
- ClassroomsPage
- .run
- .constructor
- retrieval.ts
- Settings
- ollama-generator.ts
- SourcesController
- TeacherAuthController
- Notifications
- .prettierrc.json
- .change
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- DocumentsController
- AssessmentBrief
- Scope
- smoke-ollama.mjs
- extract-text.ts
- .change
- assessment-export.ts
- postgres-audit-records.ts
- assessment-brief.ts
- Settings
- Classroom
- generation-sources.ts
- .enqueue
- documents.controller.ts
- ProviderError
- StudioStore
- AuditPage
- postgres-documents.ts
- DocumentHeader
- TeacherLibraryPage
- .storeFile
- studio-store.ts
- DocumentTypesManager
- grading.ts
- ref_node_fs
- App
- source-storage.ts
- @angular/core
- app.ts
- .create
- grading.service.ts
- compare-versions.ts
- gemini-client.ts
- TeacherAuthController
- exam-grading-implementation-plan.md
- build.mjs
- @angular/core
- grading.service.ts
- .transaction
- Settings
- GenerationApi
- LessonInput
- postgres-teacher-auth.ts
- policy.ts
- createLogger
- Question
- .export
- Classroom Studio design system
- TeacherAuthPage
- brief.ts
- StudioTelemetry
- renumberTaskWarning
- .list

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 154 edges
2. `check()` - 60 edges
3. `@angular/core` - 57 edges
4. `Job` - 51 edges
5. `ui()` - 51 edges
6. `StudioStore` - 50 edges
7. `AssessmentEditor` - 41 edges
8. `GradingPanel` - 39 edges
9. `Settings` - 39 edges
10. `Revision` - 38 edges

## Surprising Connections (you probably didn't know these)
- `2 · Persist grading separately from exam editing` --references--> `StudioStore`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/persistence/studio-store.ts
- `7 · Build the teacher workflow` --references--> `WorkspaceAutosave`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/web/src/app/features/workspace/workspace-autosave.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts
- `Responsibilities and dependencies` --references--> `PostgresDatabase`  [INFERRED]
  AGENTS.md → apps/api/src/persistence/postgres-database.ts
- `Responsibilities and dependencies` --references--> `WorkspaceStore`  [INFERRED]
  AGENTS.md → apps/web/src/app/features/workspace/workspace-store.ts

## Import Cycles
- None detected.

## Communities (124 total, 53 thin omitted)

### Community 0 - "DocumentContextInput"
Cohesion: 0.13
Nodes (3): DocumentsService, DocumentWorkspace, StudioDocument

### Community 3 - "document-workspace.ts"
Cohesion: 0.15
Nodes (6): generationAuditTitle, DocumentTabs, DocumentWorkspace, documentTabs, workspaceTabs, HlmSheet

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (45): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+37 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "ClassroomsService"
Cohesion: 0.12
Nodes (4): ClassroomRepository, ClassroomsService, Classroom, Lesson

### Community 9 - "assessment-validation.ts"
Cohesion: 0.16
Nodes (20): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), requestedTaskCount() (+12 more)

### Community 10 - "StudioController"
Cohesion: 0.12
Nodes (6): geminiSetup, sampleSchema, StudioController, StudioGemini, StudioModels, 5. Finish composition and enforce dependencies

### Community 11 - "hlm.ts"
Cohesion: 0.10
Nodes (27): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+19 more)

### Community 12 - "PostgresClassrooms"
Cohesion: 0.09
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 13 - "classrooms-page.ts"
Cohesion: 0.08
Nodes (23): isAssessment(), ClassDocuments, ClassStudents, StudentRow, emptyClass, example, Form, TeacherSourceClass (+15 more)

### Community 15 - "api/src/main.ts"
Cohesion: 0.15
Nodes (13): AppModule, sessionToken(), localOnly(), bootstrap(), logger, logger, watchParentProcess(), severity (+5 more)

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
Cohesion: 0.09
Nodes (5): GenerationJob, GenerationJobs, JobRow, GenerationAudit, Job

### Community 21 - "postgres-document-types.ts"
Cohesion: 0.10
Nodes (9): DocumentTypesController, DocumentTypeRepository, DocumentTypesService, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view() (+1 more)

### Community 22 - "ref_node_crypto"
Cohesion: 0.11
Nodes (3): @playwright/test, seedExam(), labels

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 25 - "ClassLibraryPanel"
Cohesion: 0.07
Nodes (7): PositionedTopic, LibraryClassrooms, ClassLibraryPanel, PendingFile, ClassLibrary, ClassMaterialInput, ClassTopic

### Community 26 - "app.module.ts"
Cohesion: 0.13
Nodes (17): TeacherAuthModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule, GenerationModule (+9 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "3. Implement in order"
Cohesion: 0.15
Nodes (13): 0 · Prepare the branch, 1. Start with this acceptance test, 2. Boundaries in the current code, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 4. Release checks for grading quality and privacy (+5 more)

### Community 29 - "assessment-validation.ts"
Cohesion: 0.18
Nodes (21): atlasPlaceholder(), addressesTopic(), genericTitleWords, sourceCoverageIssues(), titleTopics(), words(), copiesTeacherGuidance(), draftIssue() (+13 more)

### Community 30 - "studio-telemetry.ts"
Cohesion: 0.13
Nodes (13): generationObserver, generationTracer, logger, requestLogger, requestTracer, sdkLogger, createTracer(), @opentelemetry/api@1.9.0 (+5 more)

### Community 31 - "zod"
Cohesion: 0.12
Nodes (17): updateSchema, enqueueSchema, Params, PrivateResponse, editSchema, ClassLibrary, ClassLibraryController, uploadSchema (+9 more)

### Community 32 - "classrooms.ts"
Cohesion: 0.14
Nodes (16): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+8 more)

### Community 34 - "Revision"
Cohesion: 0.14
Nodes (3): RevisionRow, VersionHistory, Revision

### Community 37 - "api.test.mjs"
Cohesion: 0.12
Nodes (16): docx@9.15.3, docx, client, start(), terminalJob(), apiClient(), authenticate(), json() (+8 more)

### Community 38 - "GradingStore"
Cohesion: 0.08
Nodes (3): GradingApi, GradingStore, Paper

### Community 39 - "generation.service.ts"
Cohesion: 0.10
Nodes (19): ModelAssessment, generationPromptVersion(), PROMPT_VERSION, Generator, GenerationRequests, addUsage(), DraftReview, ReviewDependencies (+11 more)

### Community 43 - "qdrant-index.ts"
Cohesion: 0.21
Nodes (7): countResponse, deleteResponse, embeddingResponse, hitsResponse, QdrantIndex, Hit, Passage

### Community 44 - "documents.service.ts"
Cohesion: 0.21
Nodes (6): CreateDocumentInput, ClassDocumentSelection, DocumentContextInput, DocumentPage, DocumentSearch, countWordingChanges()

### Community 45 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+20 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 53 - "src/index.ts"
Cohesion: 0.08
Nodes (30): Section, applyQuestionPreview(), evidenceFor(), Section, AfbLevel, operators, questionOperator(), Copy (+22 more)

### Community 56 - "ClassroomsPage"
Cohesion: 0.05
Nodes (4): AssessmentsPage, ClassroomsPage, DocumentsPage, DocumentSummary

### Community 59 - "retrieval.ts"
Cohesion: 0.20
Nodes (15): closeText(), cosine(), DemoIndex, formatId(), isReferenceBoilerplate(), isTaskOnlyPassage(), keywordRank(), retrieve() (+7 more)

### Community 61 - "ollama-generator.ts"
Cohesion: 0.11
Nodes (24): modelAssessmentSchema, modelQuestion, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization, pastExamFactInstructions (+16 more)

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 70 - "Scope"
Cohesion: 0.18
Nodes (9): ListRecord, RecordData, Scope, PostgresGradingStore, NewPaper, PaperHeader, PaperIdentity, PaperReview (+1 more)

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 72 - "extract-text.ts"
Cohesion: 0.14
Nodes (17): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), normalize() (+9 more)

### Community 74 - "assessment-export.ts"
Cohesion: 0.18
Nodes (14): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+6 more)

### Community 75 - "postgres-audit-records.ts"
Cohesion: 0.14
Nodes (7): AuditController, AuditModule, AuditRecords, AuditService, AuditResult, AuditRow, orderBy

### Community 76 - "assessment-brief.ts"
Cohesion: 0.26
Nodes (10): authCopy, stateNames, GenerationControls, HlmCheckbox, HlmField, HlmInput, HlmNativeSelect, HlmRadio (+2 more)

### Community 79 - "generation-sources.ts"
Cohesion: 0.24
Nodes (9): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), chunksForSource(), sourceText(), SourceRequest (+1 more)

### Community 81 - "documents.controller.ts"
Cohesion: 0.14
Nodes (13): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+5 more)

### Community 82 - "ProviderError"
Cohesion: 0.15
Nodes (13): ProviderError, defaultSampling, generationParameters(), ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo (+5 more)

### Community 83 - "StudioStore"
Cohesion: 0.09
Nodes (11): Responsibilities and dependencies, GenerationService, GenerationWorker, BackgroundQueue, logger, retryDelays, StudioStore, SourceProcessor (+3 more)

### Community 84 - "AuditPage"
Cohesion: 0.05
Nodes (11): AuditApi, AuditDetailSheet, AuditPage, AuditPage, AuditRecord, AuditReviewPass, AuditSearch, auditSearchSchema (+3 more)

### Community 85 - "postgres-documents.ts"
Cohesion: 0.15
Nodes (7): ContextRow, contextView(), DocumentRow, decode(), documentKind(), canRepairDraft(), DocumentActivity

### Community 89 - "studio-store.ts"
Cohesion: 0.09
Nodes (18): ClassroomRow, ExportDocument, copySchema, ExportsController, formatSchema, logger, migrationDirectory, migrationFiles() (+10 more)

### Community 90 - "DocumentTypesManager"
Cohesion: 0.15
Nodes (3): DocumentTypesManager, DocumentTypesStore, DocumentType

### Community 92 - "grading.ts"
Cohesion: 0.18
Nodes (9): answers, createPaperSchema, edit, paperHeaderSchema, paperIdentitySchema, reviewSchema, scaleSchema, studentSchema (+1 more)

### Community 93 - "ref_node_fs"
Cohesion: 0.32
Nodes (3): extractFile(), LocalSourceFiles, readSubmission()

### Community 96 - "source-storage.ts"
Cohesion: 0.12
Nodes (8): ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage, SourceToCopy, SourceTransactions, LibraryMaterial, ClassMaterial

### Community 97 - "@angular/core"
Cohesion: 0.16
Nodes (8): Notifications, ApiError, RequestOptions, StudioApi, DocumentExport, Copy, downloadJson(), @angular/core

### Community 98 - "app.ts"
Cohesion: 0.13
Nodes (27): TeacherProfile, initializeLocale(), InterfaceLocale, interfaceLocale, rememberLocale(), requested, labels, ui() (+19 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.19
Nodes (8): checkMapping(), conflict(), empty(), GradingService, GradingStore, requireValid(), rubric(), validateReview()

### Community 101 - "compare-versions.ts"
Cohesion: 0.17
Nodes (8): compare(), settings(), fields, locate(), Located, orderAmongShared(), VersionComparison, describe()

### Community 102 - "gemini-client.ts"
Cohesion: 0.28
Nodes (6): canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, reviewOutputSchema

### Community 104 - "exam-grading-implementation-plan.md"
Cohesion: 0.13
Nodes (10): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, ApplicationError, ApplicationErrorFilter (+2 more)

### Community 105 - "build.mjs"
Cohesion: 0.22
Nodes (8): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program

### Community 106 - "@angular/core"
Cohesion: 0.11
Nodes (11): AssessmentProgress, studentCopy, gradingCopy, PaperRow, PaperStudent, approvedVersions(), finalizedScores(), Submissions (+3 more)

### Community 108 - "grading.service.ts"
Cohesion: 0.17
Nodes (14): Change, Grader, paperHeader(), asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 1 · Define the grading contract and deterministic rules (+6 more)

### Community 110 - "Settings"
Cohesion: 0.24
Nodes (7): ExportData, GenerationInput, JobClaim, encode(), Side, Assessment, Settings

### Community 113 - "postgres-teacher-auth.ts"
Cohesion: 0.31
Nodes (6): loginSchema, registerSchema, Teacher, berlinSchools, countries, federalStates

### Community 114 - "policy.ts"
Cohesion: 0.36
Nodes (5): aiScores(), mapAnswers(), score(), Criterion, gradeFromPoints()

### Community 118 - "Classroom Studio design system"
Cohesion: 0.33
Nodes (6): Classroom Studio design system, Foundation, Frontend checks, Page layout and tables, Shared Angular components, Status and feedback

### Community 120 - "brief.ts"
Cohesion: 0.21
Nodes (9): abiturTaskExample, kinds, singleTaskReference(), topicTextLimit, warningLengthLimit, warningTaskNumber(), documentTypeInputSchema, DocumentTypeSnapshot (+1 more)

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 793 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **53 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `DocumentContextInput`, `document-workspace.ts`, `assessment-validation.ts`, `classrooms-page.ts`, `Revision`, `.publish`, `.flush`, `src/index.ts`, `Notifications`, `.change`, `.change`, `assessment-brief.ts`, `StudioStore`, `.saveQuestion`, `app.ts`, `@angular/core`, `Settings`, `Question`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DocumentContextInput` be split into smaller, more focused modules?**
  _Cohesion score 0.12903225806451613 - nodes in this community are weakly interconnected._
- **Why does `GradingPanel` connect `GradingPanel` to `classrooms-page.ts`, `@angular/core`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.047474747474747475 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `@angular/core` to `document-workspace.ts`, `package.json`, `hlm.ts`, `classrooms-page.ts`, `dependencies`, `src/index.ts`, `assessment-brief.ts`, `app.ts`, `@angular/core`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `document-workspace.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14705882352941177 - nodes in this community are weakly interconnected._