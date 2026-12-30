# Graph Report - classroom-studio  (2026-12-30)

## Corpus Check
- 251 files · ~171,800 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2476 nodes · 6531 edges · 109 communities (66 shown, 43 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 420 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `91bae761`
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
- ClassroomsService
- documents.controller.ts
- assessment-validation.ts
- StudioController
- hlm.ts
- retrieval.ts
- PostgresDatabase
- Job
- studio-telemetry.ts
- verify Configuration
- DocumentFiling
- compilerOptions
- nx.json Configuration
- .export
- DocumentTypesManager
- workspace-layout.browser.mjs
- postgres
- .create
- ClassLibraryPanel
- app.module.ts
- scripts Configuration
- 3. Implement in order
- grading.ts
- exam-grading-implementation-plan.md
- generation-provider.ts
- AssessmentEditor
- Responsibilities and dependencies
- ollama-adapters.test.mjs
- ref_node_crypto
- GradingStore
- assessments-page.ts
- .flush
- postgres-audit-records.ts
- grading.ts
- dependencies
- ClassMaterialInput
- QuestionCard
- DocumentsApi
- now
- studio-backup.mjs
- GradingPanel
- assessment-source-coverage.ts
- exports.controller.ts
- CreateDocument
- SourceMaterials
- ClassroomsPage
- Revision
- SourceCommandStorage
- App
- GenerationTracker
- SourcesController
- source-storage.ts
- .constructor
- .prettierrc.json
- Source
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- DocumentsController
- AssessmentBrief
- Scope
- smoke-ollama.mjs
- GenerationApi
- .change
- assessment-export.ts
- GenerationAudit
- assessment-editor.ts
- .save
- policy.ts
- DocumentsService
- .enqueue
- AuditRecord
- ProviderError
- Notifications
- AuditPage
- generation-sources.ts
- DocumentHeader
- PostgresDocuments
- classrooms-page.ts
- DocumentWorkspace
- Settings
- src/index.ts
- AuditController
- GenerationControls
- PostgresClassrooms
- data-table.ts
- brief.ts
- workspace-store.ts
- grading.service.ts
- compare-versions.ts
- question-operator.ts
- telemetry.test.mjs
- Classroom Studio design system
- build.mjs
- grading-panel.ts
- generation.service.ts
- src/application-error.ts
- tailwind-merge
- workspace-store.ts

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 137 edges
2. `@angular/core` - 55 edges
3. `check()` - 54 edges
4. `ui()` - 51 edges
5. `Job` - 46 edges
6. `StudioStore` - 39 edges
7. `Settings` - 39 edges
8. `Revision` - 38 edges
9. `ClassroomsPage` - 38 edges
10. `AssessmentEditor` - 36 edges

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

## Communities (109 total, 43 thin omitted)

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (43): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+35 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "ClassroomsService"
Cohesion: 0.05
Nodes (20): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassroomsController, ClassroomRepository (+12 more)

### Community 8 - "documents.controller.ts"
Cohesion: 0.08
Nodes (23): updateSchema, DocumentTypesService, commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema (+15 more)

### Community 9 - "assessment-validation.ts"
Cohesion: 0.11
Nodes (37): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder() (+29 more)

### Community 10 - "StudioController"
Cohesion: 0.09
Nodes (11): migrationFiles(), StudioController, StudioGemini, StudioModels, 0. Establish the baseline, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities (+3 more)

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "retrieval.ts"
Cohesion: 0.08
Nodes (26): countResponse, deleteResponse, embeddingResponse, hitsResponse, QdrantIndex, closeText(), cosine(), DemoIndex (+18 more)

### Community 14 - "Job"
Cohesion: 0.14
Nodes (6): GenerationJob, GenerationJobs, GenerationObserver, GenerationService, JobRow, Job

### Community 15 - "studio-telemetry.ts"
Cohesion: 0.06
Nodes (22): AppModule, generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger, logger (+14 more)

### Community 16 - "verify Configuration"
Cohesion: 0.09
Nodes (21): NX_DAEMON, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, jobs, verify, name, on (+13 more)

### Community 18 - "compilerOptions"
Cohesion: 0.06
Nodes (29): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, noEmitOnError, outDir, rootDir (+21 more)

### Community 19 - "nx.json Configuration"
Cohesion: 0.17
Nodes (11): analytics, cache, defaultBase, cache, neverConnectToCloud, $schema, targetDefaults, build (+3 more)

### Community 21 - "DocumentTypesManager"
Cohesion: 0.05
Nodes (14): DocumentTypesController, DocumentTypeRepository, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view(), DocumentTypesManager (+6 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - ".create"
Cohesion: 0.24
Nodes (3): DocumentClassrooms, DocumentMaterials, ClassLibrary

### Community 25 - "ClassLibraryPanel"
Cohesion: 0.16
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 26 - "app.module.ts"
Cohesion: 0.11
Nodes (20): AuditModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule, GenerationModule (+12 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "3. Implement in order"
Cohesion: 0.15
Nodes (13): 0 · Prepare the branch, 1. Start with this acceptance test, 2. Boundaries in the current code, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 4. Release checks for grading quality and privacy (+5 more)

### Community 29 - "grading.ts"
Cohesion: 0.18
Nodes (9): answers, createPaperSchema, edit, paperHeaderSchema, paperIdentitySchema, reviewSchema, scaleSchema, studentSchema (+1 more)

### Community 31 - "exam-grading-implementation-plan.md"
Cohesion: 0.15
Nodes (15): ClassLibrary, ClassLibraryController, uploadSchema, extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf() (+7 more)

### Community 32 - "generation-provider.ts"
Cohesion: 0.12
Nodes (14): modelAssessmentSchema, modelQuestion, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization, demoWording() (+6 more)

### Community 34 - "Responsibilities and dependencies"
Cohesion: 0.10
Nodes (10): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, GenerationWorker, BackgroundQueue (+2 more)

### Community 37 - "ref_node_crypto"
Cohesion: 0.08
Nodes (15): docx@9.15.3, docx, @playwright/test, client, start(), terminalJob(), apiClient(), json() (+7 more)

### Community 38 - "GradingStore"
Cohesion: 0.08
Nodes (3): GradingApi, GradingStore, Paper

### Community 39 - "assessments-page.ts"
Cohesion: 0.31
Nodes (5): isAssessment(), DocumentExport, downloadJson(), isExamPlan(), initialSettings()

### Community 43 - "postgres-audit-records.ts"
Cohesion: 0.14
Nodes (8): AuditRecords, AuditResult, AuditRow, orderBy, PostgresAuditRecords, AuditApi, AuditPage, AuditSearch

### Community 44 - "grading.ts"
Cohesion: 0.16
Nodes (15): Change, empty(), Grader, paperHeader(), asksToChangeGrading(), DemoGrader, OllamaGrader, schema (+7 more)

### Community 45 - "dependencies"
Cohesion: 0.04
Nodes (47): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+39 more)

### Community 46 - "ClassMaterialInput"
Cohesion: 0.13
Nodes (3): LibraryClassrooms, PendingFile, ClassMaterialInput

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "assessment-source-coverage.ts"
Cohesion: 0.60
Nodes (5): addressesTopic(), genericTitleWords, sourceCoverageIssues(), titleTopics(), words()

### Community 53 - "exports.controller.ts"
Cohesion: 0.25
Nodes (5): ExportDocument, copySchema, ExportsController, formatSchema, express

### Community 56 - "ClassroomsPage"
Cohesion: 0.05
Nodes (4): AssessmentsPage, ClassroomsPage, DocumentsPage, DocumentSummary

### Community 57 - "Revision"
Cohesion: 0.20
Nodes (3): RevisionRow, VersionHistory, Revision

### Community 60 - "GenerationTracker"
Cohesion: 0.21
Nodes (3): GenerationTracker, isActive(), JobSummary

### Community 63 - "source-storage.ts"
Cohesion: 0.07
Nodes (21): Responsibilities and dependencies, Chunk, SourceRow, extractFile(), LocalSourceFiles, readSubmission(), SourceProcessor, ExtractedText (+13 more)

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - "Source"
Cohesion: 0.17
Nodes (3): ClassDocumentSelection, RagMode, SourceRole

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 70 - "Scope"
Cohesion: 0.19
Nodes (8): ListRecord, RecordData, Scope, PostgresGradingStore, NewPaper, PaperHeader, PaperReview, PaperSummary

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 74 - "assessment-export.ts"
Cohesion: 0.18
Nodes (14): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+6 more)

### Community 76 - "assessment-editor.ts"
Cohesion: 0.23
Nodes (18): labels, ui(), Section, Section, generationAuditTitle, HlmButton, HlmCheckbox, HlmField (+10 more)

### Community 78 - "policy.ts"
Cohesion: 0.27
Nodes (6): aiScores(), mapAnswers(), score(), Criterion, gradeFromPoints(), readinessIssues()

### Community 82 - "ProviderError"
Cohesion: 0.14
Nodes (14): ProviderError, defaultSampling, modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, ChatRequest, chatResponse (+6 more)

### Community 85 - "generation-sources.ts"
Cohesion: 0.23
Nodes (9): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), chunksForSource(), sourceText(), SourceRequest (+1 more)

### Community 87 - "PostgresDocuments"
Cohesion: 0.15
Nodes (3): contextView(), PostgresDocuments, decode()

### Community 88 - "classrooms-page.ts"
Cohesion: 0.07
Nodes (12): ClassStudents, StudentRow, ClassroomsApi, emptyClass, example, Form, BulkDelete, TableColumn (+4 more)

### Community 90 - "Settings"
Cohesion: 0.12
Nodes (10): ExportData, GenerationInput, JobClaim, jobFromRow(), PostgresGenerationJobs, encode(), Side, Assessment (+2 more)

### Community 91 - "src/index.ts"
Cohesion: 0.07
Nodes (27): CreateDocumentInput, ContextRow, DocumentRow, applyQuestionPreview(), AuditReviewPass, auditSorts, auditStages, Brief (+19 more)

### Community 94 - "PostgresClassrooms"
Cohesion: 0.10
Nodes (6): ClassroomRow, classroomView(), LessonRow, lessonView(), PostgresClassrooms, LessonInput

### Community 95 - "data-table.ts"
Cohesion: 0.11
Nodes (12): ClassDocuments, DocumentTabs, documentTabs, RemoteTablePage, SortDirection, TableMenuAction, TablePageRequest, TableSort (+4 more)

### Community 97 - "brief.ts"
Cohesion: 0.17
Nodes (9): abiturTaskExample, briefSchema, examQualityCheck(), isLegacyGradingPrompt(), renumberTaskWarning(), singleTaskReference(), topicTextLimit, warningLengthLimit (+1 more)

### Community 98 - "workspace-store.ts"
Cohesion: 0.15
Nodes (20): initializeLocale(), InterfaceLocale, interfaceLocale, requested, numberFormat, durationFormat, numberFormat, Copy (+12 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.19
Nodes (8): checkMapping(), conflict(), GradingService, GradingStore, requireValid(), rubric(), validateReview(), PaperIdentity

### Community 101 - "compare-versions.ts"
Cohesion: 0.17
Nodes (8): compare(), settings(), fields, locate(), Located, orderAmongShared(), VersionComparison, describe()

### Community 102 - "question-operator.ts"
Cohesion: 0.33
Nodes (3): AfbLevel, operators, questionOperator()

### Community 103 - "telemetry.test.mjs"
Cohesion: 0.10
Nodes (3): eslint@10.14.0, eslint, pdfStream()

### Community 104 - "Classroom Studio design system"
Cohesion: 0.33
Nodes (6): Classroom Studio design system, Foundation, Frontend checks, Page layout and tables, Shared Angular components, Status and feedback

### Community 105 - "build.mjs"
Cohesion: 0.18
Nodes (10): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+2 more)

### Community 106 - "grading-panel.ts"
Cohesion: 0.14
Nodes (11): AssessmentProgress, studentCopy, gradingCopy, PaperRow, PaperStudent, approvedVersions(), finalizedScores(), Submissions (+3 more)

### Community 108 - "generation.service.ts"
Cohesion: 0.12
Nodes (25): ModelAssessment, pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), wordingInput(), generationParameters(), generationPromptVersion(), PROMPT_VERSION (+17 more)

### Community 109 - "src/application-error.ts"
Cohesion: 0.17
Nodes (6): ApplicationError, AuditService, ApplicationErrorFilter, statusByKind, auditSearchSchema, @nestjs/core

### Community 118 - "workspace-store.ts"
Cohesion: 0.16
Nodes (8): ApiError, RequestOptions, StudioApi, Copy, LibrarySection, ReviewMode, workspaceTabs, TableRecord

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 734 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **43 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `.publish`, `assessments-page.ts`, `.flush`, `Revision`, `GenerationTracker`, `source-storage.ts`, `Source`, `.change`, `assessment-editor.ts`, `policy.ts`, `classrooms-page.ts`, `Settings`, `src/index.ts`, `data-table.ts`, `workspace-store.ts`, `grading-panel.ts`, `workspace-store.ts`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.047474747474747475 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `grading-panel.ts` to `package.json`, `hlm.ts`, `assessments-page.ts`, `dependencies`, `assessment-editor.ts`, `classrooms-page.ts`, `data-table.ts`, `workspace-store.ts`, `workspace-store.ts`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `.run` be split into smaller, more focused modules?**
  _Cohesion score 0.12666666666666668 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `ClassroomsService` to `GradingController`, `documents.controller.ts`, `StudioController`, `studio-telemetry.ts`, `.export`, `DocumentTypesManager`, `exam-grading-implementation-plan.md`, `ClassMaterialInput`, `exports.controller.ts`, `SourcesController`, `source-storage.ts`, `DocumentsController`, `.enqueue`, `AuditController`, `src/application-error.ts`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06161616161616162 - nodes in this community are weakly interconnected._