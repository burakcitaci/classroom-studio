# Graph Report - classroom-studio  (2027-01-01)

## Corpus Check
- 277 files · ~194,280 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2753 nodes · 7242 edges · 123 communities (76 shown, 47 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 469 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ba17cbf7`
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
- source-storage.ts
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
- assessment-validation.ts
- build.mjs
- scripts Configuration
- 3. Implement in order
- retrieval.ts
- ollama-grader.ts
- sources.module.ts
- classrooms.ts
- AssessmentEditor
- ollama-adapters.test.mjs
- api.test.mjs
- GradingStore
- ui
- app.module.ts
- .flush
- AuditService
- ClassLibraryPanel
- dependencies
- ollama-generator.ts
- QuestionCard
- DocumentsApi
- smoke-ollama.mjs
- studio-backup.mjs
- GradingPanel
- classrooms-page.ts
- postgres-audit-records.ts
- CreateDocument
- SourceMaterials
- ClassroomsPage
- extract-text.ts
- SourcesService
- PostgresDocuments
- ProviderError
- document-types.ts
- TeacherAuthController
- Notifications
- .prettierrc.json
- ollama-generator.ts
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- Revision
- AssessmentBrief
- generation-provider.ts
- DocumentTypesController
- GenerationAudit
- Revision
- assessment-export.ts
- Notifications
- assessment-brief.ts
- AuditDetailSheet
- studio.controller.ts
- api/src/main.ts
- .enqueue
- postgres-grading-store.ts
- qdrant-index.ts
- SourceWorker
- AuditPage
- LessonInput
- DocumentHeader
- TeacherLibraryPage
- grading.service.ts
- DocumentTypesManager
- hlm-table.ts
- WorkspaceAutosave
- documents.controller.ts
- App
- audit.ts
- PostgresGradingStore
- audit-page.ts
- Source
- grading.service.ts
- compare-versions.ts
- compilerOptions
- ClassroomInput
- audit.module.ts
- grading-panel.ts
- .run
- compilerOptions
- hlm-tooltip.ts
- Classroom Studio design system
- workspace-store.ts
- DocumentTypesStore
- postgres-teacher-auth.ts
- StudioStore
- architecture.test.mjs
- Question
- TeacherAuthPage
- src/index.ts
- brief.ts
- hlm.ts

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 154 edges
2. `check()` - 63 edges
3. `@angular/core` - 58 edges
4. `ui()` - 54 edges
5. `Job` - 51 edges
6. `StudioStore` - 50 edges
7. `AssessmentEditor` - 41 edges
8. `GradingPanel` - 39 edges
9. `Settings` - 39 edges
10. `Revision` - 38 edges

## Surprising Connections (you probably didn't know these)
- `2 · Persist grading separately from exam editing` --references--> `StudioStore`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/persistence/studio-store.ts
- `3. Separate classroom, source, and retrieval responsibilities` --references--> `BackgroundQueue`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/background-queue.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts
- `Responsibilities and dependencies` --references--> `PostgresDatabase`  [INFERRED]
  AGENTS.md → apps/api/src/persistence/postgres-database.ts
- `Responsibilities and dependencies` --references--> `WorkspaceStore`  [INFERRED]
  AGENTS.md → apps/web/src/app/features/workspace/workspace-store.ts

## Import Cycles
- None detected.

## Communities (123 total, 47 thin omitted)

### Community 3 - "ClassroomsApi"
Cohesion: 0.08
Nodes (6): PendingFile, ClassStudents, StudentRow, ClassroomsApi, ClassMaterialInput, Student

### Community 4 - "package.json"
Cohesion: 0.05
Nodes (49): @angular/localize@22.2.5, fflate@0.8.3, @opentelemetry/sdk-node@0.222.0, devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6 (+41 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "ClassroomsService"
Cohesion: 0.11
Nodes (4): ClassroomRepository, ClassroomsService, Classroom, ClassroomDetail

### Community 8 - "documents.service.ts"
Cohesion: 0.09
Nodes (12): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentsService, DocumentTypes, DocumentWorkspace, ClassLibrary, DocumentContextInput (+4 more)

### Community 9 - "assessment-validation.ts"
Cohesion: 0.20
Nodes (17): assessmentDraftRequest(), formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount(), abiturTaskSlots() (+9 more)

### Community 10 - "source-storage.ts"
Cohesion: 0.08
Nodes (17): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Responsibilities and dependencies, Testing and quality gates, Working in this repository, extractFile() (+9 more)

### Community 11 - "hlm.ts"
Cohesion: 0.19
Nodes (6): classes(), updateClasses(), restoreTransitionSuppression(), setupGlobalObserver(), toClassList(), updateElement()

### Community 12 - ".constructor"
Cohesion: 0.13
Nodes (6): DocumentTypeGuidanceModel, DocumentTypeGuidancePassage, plainGuidance(), DocumentTypeRepository, DocumentTypesService, DemoDocumentTypeGuidanceModel

### Community 13 - "PostgresClassrooms"
Cohesion: 0.09
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 14 - "PostgresGenerationJobs"
Cohesion: 0.12
Nodes (4): JobClaim, jobFromRow(), PostgresGenerationJobs, decode()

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
Nodes (10): GenerationJob, GenerationJobs, Generator, DraftReview, briefLimits(), GenerationObserver, GenerationService, recordModelRequest() (+2 more)

### Community 21 - "PostgresDocumentTypes"
Cohesion: 0.18
Nodes (5): duplicateTitle(), PostgresDocumentTypes, view(), encode(), now()

### Community 22 - "ref_node_crypto"
Cohesion: 0.11
Nodes (3): @playwright/test, seedExam(), labels

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 25 - "assessment-validation.ts"
Cohesion: 0.14
Nodes (26): addressesTopic(), genericTitleWords, sourceCoverageIssues(), titleTopics(), words(), copiesTeacherGuidance(), draftIssue(), InvalidAssessmentError (+18 more)

### Community 26 - "build.mjs"
Cohesion: 0.18
Nodes (10): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+2 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "3. Implement in order"
Cohesion: 0.17
Nodes (12): 0 · Prepare the branch, 1. Start with this acceptance test, 2. Boundaries in the current code, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 4. Release checks for grading quality and privacy (+4 more)

### Community 29 - "retrieval.ts"
Cohesion: 0.15
Nodes (17): closeText(), cosine(), DemoIndex, formatId(), isReferenceBoilerplate(), isTaskOnlyPassage(), keywordRank(), RetrievalSource (+9 more)

### Community 30 - "ollama-grader.ts"
Cohesion: 0.19
Nodes (12): Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 1 · Define the grading contract and deterministic rules, 5 · Add a narrow, local grading provider, Decision (+4 more)

### Community 31 - "sources.module.ts"
Cohesion: 0.11
Nodes (21): copySchema, formatSchema, enqueueSchema, Params, PrivateResponse, editSchema, ClassLibrary, ClassLibraryController (+13 more)

### Community 32 - "classrooms.ts"
Cohesion: 0.12
Nodes (21): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+13 more)

### Community 37 - "api.test.mjs"
Cohesion: 0.12
Nodes (16): docx@9.15.3, docx, client, start(), terminalJob(), apiClient(), authenticate(), json() (+8 more)

### Community 38 - "GradingStore"
Cohesion: 0.08
Nodes (3): GradingApi, GradingStore, Paper

### Community 39 - "ui"
Cohesion: 0.16
Nodes (14): labels, ui(), TeacherSourceClass, generationAuditTitle, DocumentTabs, documentTabs, workspaceTabs, HlmButton (+6 more)

### Community 40 - "app.module.ts"
Cohesion: 0.11
Nodes (17): TeacherAuthModule, ClassroomsModule, ClassroomRow, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, GenerationModule (+9 more)

### Community 44 - "ClassLibraryPanel"
Cohesion: 0.07
Nodes (4): PositionedTopic, LibraryClassrooms, ClassLibraryPanel, ClassTopic

### Community 45 - "dependencies"
Cohesion: 0.06
Nodes (31): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/platform-browser@22.2.5, express@^5.1.0 (+23 more)

### Community 46 - "ollama-generator.ts"
Cohesion: 0.13
Nodes (21): ModelAssessment, modelAssessmentSchema, replacementQuestionSchema, replacementScoringQuestionSchema, PROMPT_VERSION, addUsage(), ReviewDependencies, reviewDraft() (+13 more)

### Community 49 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "classrooms-page.ts"
Cohesion: 0.12
Nodes (12): isAssessment(), ClassDocuments, emptyClass, example, Form, DocumentExport, BulkDelete, downloadJson() (+4 more)

### Community 53 - "postgres-audit-records.ts"
Cohesion: 0.18
Nodes (6): AuditRecords, AuditResult, AuditRow, orderBy, PostgresAuditRecords, GuidanceAuditDetail

### Community 56 - "ClassroomsPage"
Cohesion: 0.05
Nodes (4): AssessmentsPage, ClassroomsPage, DocumentsPage, DocumentSummary

### Community 57 - "extract-text.ts"
Cohesion: 0.14
Nodes (17): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), normalize() (+9 more)

### Community 58 - "SourcesService"
Cohesion: 0.12
Nodes (3): SourceCommandStorage, Upload, SourcesService

### Community 60 - "PostgresDocuments"
Cohesion: 0.08
Nodes (4): PostgresDatabase, contextView(), PostgresDocuments, PostgresSources

### Community 61 - "ProviderError"
Cohesion: 0.13
Nodes (16): ProviderError, defaultSampling, ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo, OllamaClient (+8 more)

### Community 62 - "document-types.ts"
Cohesion: 0.11
Nodes (22): cited(), CurriculumChunk, levels, suggestCurriculum(), suggestionSchema, updateSchema, DocumentTypeUpdate, Row (+14 more)

### Community 63 - "TeacherAuthController"
Cohesion: 0.15
Nodes (3): PostgresTeacherAuth, scrypt, TeacherAuthController

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - "ollama-generator.ts"
Cohesion: 0.12
Nodes (17): assessmentDraftInstructions, assessmentRevisionInstructions, modelQuestion, ModelQuestion, DemoGenerator, ecosystem, localization, pastExamFactInstructions (+9 more)

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "Revision"
Cohesion: 0.16
Nodes (7): DocumentChanges, DocumentChangeStore, GenerationInput, Assessment, readinessIssues(), Settings, Working

### Community 70 - "generation-provider.ts"
Cohesion: 0.16
Nodes (15): factPassages(), isExamReference(), generationParameters(), generationPromptVersion(), GenerationContext, GenerationRequests, GenerationSource, GenerationSourceReader (+7 more)

### Community 73 - "Revision"
Cohesion: 0.18
Nodes (3): RevisionRow, VersionHistory, Revision

### Community 74 - "assessment-export.ts"
Cohesion: 0.13
Nodes (13): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+5 more)

### Community 76 - "assessment-brief.ts"
Cohesion: 0.16
Nodes (19): Section, evidenceFor(), Section, AfbLevel, operators, questionOperator(), stateNames, GenerationControls (+11 more)

### Community 78 - "studio.controller.ts"
Cohesion: 0.12
Nodes (6): geminiSetup, sampleSchema, StudioController, StudioGemini, StudioModels, 5. Finish composition and enforce dependencies

### Community 79 - "api/src/main.ts"
Cohesion: 0.08
Nodes (20): AppModule, sessionToken(), generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger (+12 more)

### Community 81 - "postgres-grading-store.ts"
Cohesion: 0.12
Nodes (16): ListRecord, RecordData, answers, createPaperSchema, Criterion, edit, NewPaper, PaperHeader (+8 more)

### Community 82 - "qdrant-index.ts"
Cohesion: 0.21
Nodes (7): countResponse, deleteResponse, embeddingResponse, hitsResponse, QdrantIndex, Hit, Passage

### Community 83 - "SourceWorker"
Cohesion: 0.17
Nodes (4): GenerationWorker, BackgroundQueue, logger, retryDelays

### Community 85 - "LessonInput"
Cohesion: 0.24
Nodes (3): LessonRow, Lesson, LessonInput

### Community 89 - "grading.service.ts"
Cohesion: 0.30
Nodes (11): Change, checkMapping(), paperHeader(), aiScores(), mapAnswers(), requireValid(), rubric(), score() (+3 more)

### Community 91 - "hlm-table.ts"
Cohesion: 0.37
Nodes (10): HlmCaption, HlmTable, HlmTableContainer, HlmTBody, HlmTd, HlmTFoot, HlmTh, HlmTHead (+2 more)

### Community 93 - "documents.controller.ts"
Cohesion: 0.15
Nodes (12): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+4 more)

### Community 96 - "audit.ts"
Cohesion: 0.24
Nodes (7): AuditPage, AuditReviewPass, AuditSearch, auditSearchSchema, auditSorts, AuditStage, auditStages

### Community 98 - "audit-page.ts"
Cohesion: 0.08
Nodes (31): TeacherProfile, initializeLocale(), InterfaceLocale, interfaceLocale, rememberLocale(), requested, AuditApi, numberFormat (+23 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.23
Nodes (5): conflict(), empty(), GradingService, GradingStore, Scope

### Community 101 - "compare-versions.ts"
Cohesion: 0.17
Nodes (9): compare(), settings(), fields, locate(), Located, orderAmongShared(), Side, VersionComparison (+1 more)

### Community 102 - "compilerOptions"
Cohesion: 0.20
Nodes (8): extends, include, compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 106 - "grading-panel.ts"
Cohesion: 0.13
Nodes (9): AssessmentProgress, studentCopy, gradingCopy, PaperRow, PaperStudent, approvedVersions(), finalizedScores(), Submissions (+1 more)

### Community 108 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, noEmitOnError, outDir, rootDir (+1 more)

### Community 109 - "hlm-tooltip.ts"
Cohesion: 0.25
Nodes (6): hlm(), arrowPositionClasses, DEFAULT_TOOLTIP_CONTENT_CLASSES, DEFAULT_TOOLTIP_SVG_CLASS, HlmTooltip, HlmTooltipImports

### Community 110 - "Classroom Studio design system"
Cohesion: 0.33
Nodes (6): Classroom Studio design system, Foundation, Frontend checks, Page layout and tables, Shared Angular components, Status and feedback

### Community 111 - "workspace-store.ts"
Cohesion: 0.12
Nodes (9): ApiError, RequestOptions, StudioApi, Copy, GenerationApi, Copy, LibrarySection, ReviewMode (+1 more)

### Community 113 - "postgres-teacher-auth.ts"
Cohesion: 0.31
Nodes (6): loginSchema, registerSchema, Teacher, berlinSchools, countries, federalStates

### Community 114 - "StudioStore"
Cohesion: 0.06
Nodes (28): ApplicationError, ExportDocument, ExportsController, ExportsModule, JobRow, ApplicationErrorFilter, statusByKind, logger (+20 more)

### Community 120 - "src/index.ts"
Cohesion: 0.10
Nodes (20): applyQuestionPreview(), briefSchema, DocumentContext, DocumentPage, assessmentLimits, canRepairDraft(), defaultInclusions, evidenceSchema (+12 more)

### Community 122 - "brief.ts"
Cohesion: 0.18
Nodes (8): examStudentInstructions(), kinds, renumberTaskWarning(), singleTaskReference(), topicTextLimit, warningLengthLimit, warningTaskNumber(), documentTypeSnapshotSchema

### Community 130 - "hlm.ts"
Cohesion: 0.18
Nodes (10): ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, observedElements, clsx@2.1.1, tailwind-merge@3.7.0 (+2 more)

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 816 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **47 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `documents.service.ts`, `source-storage.ts`, `.publish`, `ui`, `.flush`, `ollama-generator.ts`, `classrooms-page.ts`, `Notifications`, `Revision`, `Revision`, `assessment-brief.ts`, `.publish`, `WorkspaceAutosave`, `audit-page.ts`, `Source`, `grading-panel.ts`, `workspace-store.ts`, `Question`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.047474747474747475 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `DocumentsController`, `GradingController`, `SourcesController`, `sources.module.ts`, `classrooms.ts`, `.transaction`, `AuditService`, `ClassLibraryPanel`, `document-types.ts`, `TeacherAuthController`, `DocumentTypesController`, `assessment-export.ts`, `studio.controller.ts`, `.enqueue`, `documents.controller.ts`, `audit.module.ts`, `postgres-teacher-auth.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `ClassroomsApi` be split into smaller, more focused modules?**
  _Cohesion score 0.08045977011494253 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `workspace-store.ts` to `ClassroomsApi`, `package.json`, `ui`, `dependencies`, `classrooms-page.ts`, `assessment-brief.ts`, `hlm-table.ts`, `audit-page.ts`, `grading-panel.ts`, `hlm-tooltip.ts`, `hlm.ts`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05254901960784314 - nodes in this community are weakly interconnected._