# Graph Report - classroom-studio  (2026-12-31)

## Corpus Check
- 266 files · ~183,138 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2636 nodes · 6922 edges · 122 communities (67 shown, 55 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 447 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1db4ddf8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DocumentContextInput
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
- ClassroomsApi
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
- AuditDetailSheet
- .upload
- zod
- classrooms.ts
- AssessmentEditor
- ollama-adapters.test.mjs
- api.test.mjs
- GradingStore
- Generator
- .flush
- audit.ts
- tailwind-merge
- dependencies
- SourceCommandStorage
- QuestionCard
- DocumentsApi
- grading.test.mjs
- studio-backup.mjs
- GradingPanel
- StudioStore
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
- postgres-grading-store.ts
- smoke-ollama.mjs
- package.json
- .change
- assessment-export.ts
- AuditController
- assessment-editor.ts
- Settings
- Classroom
- GenerationAudit
- .enqueue
- documents.controller.ts
- zod
- GenerationWorker
- AuditPage
- postgres-documents.ts
- DocumentHeader
- TeacherLibraryPage
- postgres-audit-records.ts
- exports.controller.ts
- DocumentTypesManager
- grading.ts
- ref_node_fs
- App
- source-storage.ts
- workspace-store.ts
- audit-page.ts
- PostgresGradingStore
- grading.service.ts
- compare-versions.ts
- Notifications
- TeacherAuthController
- Classroom Studio engineering guide
- build.mjs
- @angular/core
- grading.service.ts
- VersionComparison
- @opentelemetry/api-logs
- tslib@2.9.1
- postgres-teacher-auth.ts
- nx@24.0.5
- @schematics/angular@22.2.6
- AuditApi
- .export
- @tailwindcss/postcss@4.3.5
- TeacherAuthPage
- brief.ts

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 154 edges
2. `check()` - 60 edges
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

## Communities (122 total, 55 thin omitted)

### Community 0 - "DocumentContextInput"
Cohesion: 0.13
Nodes (5): DocumentClassrooms, DocumentMaterials, DocumentsService, DocumentWorkspace, StudioDocument

### Community 3 - "workspace-store.ts"
Cohesion: 0.11
Nodes (14): TeacherProfile, authCopy, TeacherSourceClass, generationAuditTitle, DocumentTabs, DocumentWorkspace, documentTabs, workspaceTabs (+6 more)

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (30): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, @nx/angular@24.0.5, @playwright/test@1.65.0 (+22 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 8 - "PostgresDatabase"
Cohesion: 0.09
Nodes (7): Responsibilities and dependencies, logger, migrationDirectory, migrationFiles(), PostgresDatabase, PostgresSources, 0. Establish the baseline

### Community 9 - "assessment-validation.ts"
Cohesion: 0.12
Nodes (35): assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), modelAssessmentSchema, afbAreas, assessmentRequirements(), atlasPlaceholder() (+27 more)

### Community 10 - "StudioController"
Cohesion: 0.10
Nodes (9): StudioController, StudioGemini, StudioModels, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters, 5. Finish composition and enforce dependencies (+1 more)

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "PostgresClassrooms"
Cohesion: 0.12
Nodes (5): classroomView(), LessonRow, lessonView(), PostgresClassrooms, LessonInput

### Community 13 - "ClassroomsApi"
Cohesion: 0.06
Nodes (24): isAssessment(), ClassDocuments, ClassStudents, ClassroomsApi, emptyClass, example, Form, DocumentExport (+16 more)

### Community 14 - "PostgresGenerationJobs"
Cohesion: 0.13
Nodes (3): jobFromRow(), PostgresGenerationJobs, decode()

### Community 15 - "api/src/main.ts"
Cohesion: 0.07
Nodes (23): AppModule, sessionToken(), generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger (+15 more)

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
Nodes (18): defaultSampling, generationPromptVersion(), PROMPT_VERSION, GenerationInput, GenerationJob, GenerationJobs, JobClaim, addUsage() (+10 more)

### Community 21 - "postgres-document-types.ts"
Cohesion: 0.09
Nodes (8): DocumentTypesController, DocumentTypeRepository, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view(), DocumentTypeInput

### Community 22 - "ref_node_crypto"
Cohesion: 0.11
Nodes (3): @playwright/test, seedExam(), labels

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 25 - "ClassLibraryPanel"
Cohesion: 0.12
Nodes (3): ClassLibraryPanel, PendingFile, ClassMaterialInput

### Community 26 - "app.module.ts"
Cohesion: 0.09
Nodes (17): AuditModule, TeacherAuthModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule, GenerationModule (+9 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "3. Implement in order"
Cohesion: 0.15
Nodes (13): 0 · Prepare the branch, 1. Start with this acceptance test, 2. Boundaries in the current code, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 4. Release checks for grading quality and privacy (+5 more)

### Community 31 - "zod"
Cohesion: 0.11
Nodes (19): editSchema, ClassLibrary, uploadSchema, LibraryClassrooms, extractText(), MAX_TEXT, readEntry(), readZip() (+11 more)

### Community 32 - "classrooms.ts"
Cohesion: 0.14
Nodes (17): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+9 more)

### Community 37 - "api.test.mjs"
Cohesion: 0.12
Nodes (16): docx@9.15.3, docx, client, start(), terminalJob(), apiClient(), authenticate(), json() (+8 more)

### Community 38 - "GradingStore"
Cohesion: 0.08
Nodes (3): GradingApi, GradingStore, Paper

### Community 39 - "Generator"
Cohesion: 0.08
Nodes (25): ModelAssessment, modelQuestion, ModelQuestion, replacementQuestionSchema, addressesTopic(), genericTitleWords, sourceCoverageIssues(), titleTopics() (+17 more)

### Community 43 - "audit.ts"
Cohesion: 0.24
Nodes (7): AuditPage, AuditReviewPass, AuditSearch, auditSearchSchema, auditSorts, AuditStage, auditStages

### Community 45 - "dependencies"
Cohesion: 0.07
Nodes (30): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5, clsx@2.1.1 (+22 more)

### Community 48 - "DocumentsApi"
Cohesion: 0.07
Nodes (5): CreateDocumentInput, DocumentsApi, ClassDocumentSelection, DocumentContextInput, countWordingChanges()

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "StudioStore"
Cohesion: 0.15
Nodes (13): ClassroomsModule, PositionedTopic, ClassroomRow, PersistenceModule, StudioStore, SourceProcessor, SourceWorker, SourcesModule (+5 more)

### Community 53 - "src/index.ts"
Cohesion: 0.06
Nodes (33): ApplicationError, AuditService, updateSchema, DocumentTypesService, assessmentDraftInstructions, simplerWordingInstructions, simplerWordingSchema, simplifyWording() (+25 more)

### Community 56 - "ClassroomsPage"
Cohesion: 0.05
Nodes (4): AssessmentsPage, ClassroomsPage, DocumentsPage, DocumentSummary

### Community 59 - "retrieval.ts"
Cohesion: 0.10
Nodes (25): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), chunksForSource(), sourceText(), SourceRequest (+17 more)

### Community 60 - "Settings"
Cohesion: 0.19
Nodes (4): PostgresDocuments, encode(), now(), Settings

### Community 61 - "ollama-generator.ts"
Cohesion: 0.23
Nodes (12): pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), wordingInput(), generationParameters(), FactPassage, GenerationContext, OllamaGenerator (+4 more)

### Community 64 - "Notifications"
Cohesion: 0.19
Nodes (3): GenerationTracker, isActive(), JobSummary

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - ".change"
Cohesion: 0.14
Nodes (4): Chunk, SourceRow, Source, SourceRole

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 70 - "postgres-grading-store.ts"
Cohesion: 0.20
Nodes (8): GradingStore, ListRecord, RecordData, NewPaper, PaperHeader, PaperIdentity, PaperReview, PaperSummary

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 72 - "package.json"
Cohesion: 0.10
Nodes (19): @angular/compiler@22.2.5, pdf-parse@2.4.5, pdfjs-dist@5.4.296, pg@^8.23.1, reflect-metadata@0.2.2, yauzl@3.4.0, engines, node (+11 more)

### Community 74 - "assessment-export.ts"
Cohesion: 0.16
Nodes (16): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+8 more)

### Community 76 - "assessment-editor.ts"
Cohesion: 0.16
Nodes (20): labels, ui(), Section, Section, AfbLevel, operators, questionOperator(), stateNames (+12 more)

### Community 77 - "Settings"
Cohesion: 0.12
Nodes (4): DocumentChanges, DocumentChangeStore, VersionHistory, Revision

### Community 81 - "documents.controller.ts"
Cohesion: 0.15
Nodes (12): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+4 more)

### Community 82 - "zod"
Cohesion: 0.10
Nodes (19): ProviderError, ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo, OllamaClient, send() (+11 more)

### Community 85 - "postgres-documents.ts"
Cohesion: 0.14
Nodes (11): ContextRow, contextView(), DocumentRow, RevisionRow, DocumentPage, DocumentSearch, documentKind(), canRepairDraft() (+3 more)

### Community 88 - "postgres-audit-records.ts"
Cohesion: 0.22
Nodes (5): AuditRecords, AuditResult, AuditRow, orderBy, PostgresAuditRecords

### Community 89 - "exports.controller.ts"
Cohesion: 0.29
Nodes (4): ExportDocument, copySchema, ExportsController, formatSchema

### Community 92 - "grading.ts"
Cohesion: 0.16
Nodes (10): Params, PrivateResponse, answers, createPaperSchema, edit, paperHeaderSchema, paperIdentitySchema, reviewSchema (+2 more)

### Community 93 - "ref_node_fs"
Cohesion: 0.20
Nodes (5): extractFile(), LocalSourceFiles, readSubmission(), geminiSetup, sampleSchema

### Community 96 - "source-storage.ts"
Cohesion: 0.12
Nodes (8): ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage, SourceToCopy, SourceTransactions, LibraryMaterial, ClassMaterial

### Community 97 - "workspace-store.ts"
Cohesion: 0.10
Nodes (12): ApiError, RequestOptions, StudioApi, DocumentTypesStore, Copy, GenerationApi, Copy, LibrarySection (+4 more)

### Community 98 - "audit-page.ts"
Cohesion: 0.13
Nodes (20): initializeLocale(), InterfaceLocale, interfaceLocale, rememberLocale(), requested, numberFormat, durationFormat, numberFormat (+12 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.29
Nodes (8): checkMapping(), conflict(), empty(), GradingService, Scope, requireValid(), rubric(), validateReview()

### Community 101 - "compare-versions.ts"
Cohesion: 0.16
Nodes (7): compare(), settings(), fields, locate(), Located, orderAmongShared(), Question

### Community 104 - "Classroom Studio engineering guide"
Cohesion: 0.14
Nodes (12): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+4 more)

### Community 105 - "build.mjs"
Cohesion: 0.18
Nodes (10): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+2 more)

### Community 106 - "@angular/core"
Cohesion: 0.11
Nodes (12): AssessmentProgress, studentCopy, gradingCopy, PaperRow, PaperStudent, approvedVersions(), finalizedScores(), Submissions (+4 more)

### Community 108 - "grading.service.ts"
Cohesion: 0.13
Nodes (18): Change, Grader, paperHeader(), aiScores(), mapAnswers(), score(), asksToChangeGrading(), DemoGrader (+10 more)

### Community 110 - "VersionComparison"
Cohesion: 0.32
Nodes (3): Side, VersionComparison, describe()

### Community 113 - "postgres-teacher-auth.ts"
Cohesion: 0.31
Nodes (6): loginSchema, registerSchema, Teacher, berlinSchools, countries, federalStates

### Community 120 - "brief.ts"
Cohesion: 0.19
Nodes (10): abiturTaskExample, briefSchema, kinds, singleTaskReference(), topicTextLimit, warningLengthLimit, warningTaskNumber(), documentTypeInputSchema (+2 more)

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 790 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **55 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `DocumentContextInput`, `workspace-store.ts`, `PostgresDatabase`, `ClassroomsApi`, `Job`, `.publish`, `Generator`, `.flush`, `DocumentsApi`, `Settings`, `Notifications`, `.change`, `.change`, `assessment-editor.ts`, `Settings`, `.saveQuestion`, `workspace-store.ts`, `audit-page.ts`, `compare-versions.ts`, `@angular/core`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DocumentContextInput` be split into smaller, more focused modules?**
  _Cohesion score 0.12701612903225806 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `GradingController`, `StudioController`, `postgres-document-types.ts`, `.upload`, `zod`, `classrooms.ts`, `StudioStore`, `src/index.ts`, `SourcesController`, `DocumentsController`, `AuditController`, `.enqueue`, `documents.controller.ts`, `exports.controller.ts`, `grading.ts`, `ref_node_fs`, `TeacherAuthController`, `.one`, `postgres-teacher-auth.ts`, `.export`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.04156862745098039 - nodes in this community are weakly interconnected._
- **Why does `GradingStore` connect `GradingStore` to `@angular/core`, `grading.service.ts`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `workspace-store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10810810810810811 - nodes in this community are weakly interconnected._