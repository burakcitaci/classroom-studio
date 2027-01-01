# Graph Report - classroom-studio  (2027-01-01)

## Corpus Check
- 277 files · ~194,350 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2754 nodes · 7243 edges · 128 communities (75 shown, 53 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 469 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `254e9f9e`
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
- StudioStore
- build.mjs
- scripts Configuration
- 3. Implement in order
- retrieval.ts
- grading.service.ts
- sources.module.ts
- classrooms.ts
- AssessmentEditor
- ollama-adapters.test.mjs
- api.test.mjs
- GradingStore
- document-workspace.ts
- app.module.ts
- .flush
- AuditService
- ClassLibraryPanel
- dependencies
- generation.service.ts
- QuestionCard
- DocumentsApi
- smoke-ollama.mjs
- studio-backup.mjs
- GradingPanel
- workspace-store.ts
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
- assessment-output-schema.ts
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- Revision
- AssessmentBrief
- ClassMaterialInput
- DocumentTypesController
- GenerationAudit
- documents-page.ts
- assessment-export.ts
- Notifications
- assessment-brief.ts
- DocumentsPage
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
- ProviderError
- DocumentTypesManager
- hlm-table.ts
- WorkspaceAutosave
- documents.controller.ts
- App
- DocumentSummary
- PostgresGradingStore
- document-types-manager.ts
- Source
- grading.service.ts
- compare-versions.ts
- compilerOptions
- ClassroomInput
- exports.controller.ts
- grading-panel.ts
- .run
- compilerOptions
- hlm-tooltip.ts
- Classroom Studio design system
- workspace-store.ts
- DocumentType
- postgres-teacher-auth.ts
- StudioStore
- architecture.test.mjs
- Question
- .generate
- document-summary.ts
- TeacherAuthPage
- src/index.ts
- brief.ts
- examStudentInstructions
- engines

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 154 edges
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
- `5. Finish composition and enforce dependencies` --references--> `StudioController`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/studio.controller.ts
- `3. Separate classroom, source, and retrieval responsibilities` --references--> `BackgroundQueue`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/persistence/background-queue.ts
- `7 · Build the teacher workflow` --references--> `WorkspaceAutosave`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/web/src/app/features/workspace/workspace-autosave.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts

## Import Cycles
- None detected.

## Communities (128 total, 53 thin omitted)

### Community 3 - "ClassroomsApi"
Cohesion: 0.07
Nodes (15): ClassDocuments, ClassStudents, StudentRow, ClassroomsApi, emptyClass, example, Form, studentCopy (+7 more)

### Community 4 - "package.json"
Cohesion: 0.07
Nodes (41): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+33 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "ClassroomsService"
Cohesion: 0.11
Nodes (4): ClassroomRepository, ClassroomsService, Classroom, ClassroomDetail

### Community 8 - "documents.service.ts"
Cohesion: 0.13
Nodes (3): DocumentsService, DocumentWorkspace, StudioDocument

### Community 9 - "assessment-validation.ts"
Cohesion: 0.11
Nodes (33): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder() (+25 more)

### Community 10 - "source-storage.ts"
Cohesion: 0.10
Nodes (10): extractFile(), LocalSourceFiles, readSubmission(), SourceProcessor, ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage (+2 more)

### Community 11 - "hlm.ts"
Cohesion: 0.14
Nodes (12): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, observedElements (+4 more)

### Community 12 - ".constructor"
Cohesion: 0.14
Nodes (5): plainGuidance(), DocumentTypeRepository, DocumentTypesService, Curriculum, DocumentTypeInput

### Community 13 - "PostgresClassrooms"
Cohesion: 0.10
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
Cohesion: 0.12
Nodes (9): GenerationJob, GenerationJobs, JobClaim, DraftReview, briefLimits(), GenerationObserver, GenerationService, recordModelRequest() (+1 more)

### Community 21 - "PostgresDocumentTypes"
Cohesion: 0.15
Nodes (4): duplicateTitle(), PostgresDocumentTypes, view(), encode()

### Community 22 - "ref_node_crypto"
Cohesion: 0.09
Nodes (4): @playwright/test, seedExam(), ensureDocumentTypes(), labels

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 25 - "StudioStore"
Cohesion: 0.14
Nodes (14): CurriculumChunk, DocumentTypeGuidanceModel, DocumentTypeGuidancePassage, suggestionSchema, updateSchema, DocumentTypesModule, DocumentTypeUpdate, Row (+6 more)

### Community 26 - "build.mjs"
Cohesion: 0.18
Nodes (10): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+2 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "3. Implement in order"
Cohesion: 0.15
Nodes (13): 0 · Prepare the branch, 1. Start with this acceptance test, 2. Boundaries in the current code, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 4. Release checks for grading quality and privacy (+5 more)

### Community 29 - "retrieval.ts"
Cohesion: 0.09
Nodes (33): comparable(), examQuestionCheck(), factPassages(), isExamReference(), mapDistances(), phrases(), questionSections(), referenceMapDistances() (+25 more)

### Community 30 - "grading.service.ts"
Cohesion: 0.10
Nodes (29): Change, Grader, paperHeader(), aiScores(), mapAnswers(), score(), validateReview(), asksToChangeGrading() (+21 more)

### Community 31 - "sources.module.ts"
Cohesion: 0.11
Nodes (18): enqueueSchema, Params, PrivateResponse, editSchema, ClassLibrary, ClassLibraryController, uploadSchema, MAX_UPLOAD (+10 more)

### Community 32 - "classrooms.ts"
Cohesion: 0.12
Nodes (21): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+13 more)

### Community 37 - "api.test.mjs"
Cohesion: 0.16
Nodes (15): docx@9.15.3, docx, client, start(), terminalJob(), apiClient(), authenticate(), json() (+7 more)

### Community 39 - "document-workspace.ts"
Cohesion: 0.17
Nodes (5): generationAuditTitle, DocumentTabs, DocumentWorkspace, documentTabs, workspaceTabs

### Community 40 - "app.module.ts"
Cohesion: 0.12
Nodes (18): TeacherAuthModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentsModule, ExportsModule, GenerationModule, GradingModule (+10 more)

### Community 44 - "ClassLibraryPanel"
Cohesion: 0.13
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 45 - "dependencies"
Cohesion: 0.05
Nodes (39): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+31 more)

### Community 46 - "generation.service.ts"
Cohesion: 0.14
Nodes (13): ModelAssessment, generationPromptVersion(), Generator, GenerationRequests, addUsage(), ReviewDependencies, reviewDraft(), reviewPass() (+5 more)

### Community 48 - "DocumentsApi"
Cohesion: 0.06
Nodes (8): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentTypes, DocumentsApi, ClassLibrary, DocumentContextInput, countWordingChanges()

### Community 49 - "smoke-ollama.mjs"
Cohesion: 0.15
Nodes (11): pg@^8.23.1, pg, api, directory, client, port, server, withStore() (+3 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "workspace-store.ts"
Cohesion: 0.14
Nodes (20): TeacherProfile, rememberLocale(), labels, ui(), isAssessment(), authCopy, Copy, TodayPage (+12 more)

### Community 53 - "postgres-audit-records.ts"
Cohesion: 0.11
Nodes (14): AuditModule, AuditRecords, AuditService, AuditResult, orderBy, PostgresAuditRecords, AuditPage, AuditReviewPass (+6 more)

### Community 57 - "extract-text.ts"
Cohesion: 0.14
Nodes (17): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), normalize() (+9 more)

### Community 60 - "PostgresDocuments"
Cohesion: 0.08
Nodes (4): PostgresDatabase, PostgresDocuments, PostgresSources, DocumentActivity

### Community 61 - "ProviderError"
Cohesion: 0.10
Nodes (25): pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), simplerWordingInstructions, simplerWordingSchema, simplifyWording(), wordingInput(), defaultSampling (+17 more)

### Community 62 - "document-types.ts"
Cohesion: 0.16
Nodes (14): cited(), levels, suggestCurriculum(), afbGuidanceSchema, CurriculumCitation, curriculumCitationSchema, curriculumSchema, DocumentTypeGuidanceRequest (+6 more)

### Community 63 - "TeacherAuthController"
Cohesion: 0.15
Nodes (3): PostgresTeacherAuth, scrypt, TeacherAuthController

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - "assessment-output-schema.ts"
Cohesion: 0.12
Nodes (16): modelAssessmentSchema, modelQuestion, ModelQuestion, replacementQuestionSchema, replacementScoringQuestionSchema, addressesTopic(), genericTitleWords, sourceCoverageIssues() (+8 more)

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "Revision"
Cohesion: 0.14
Nodes (7): DocumentChanges, DocumentChangeStore, RevisionRow, VersionHistory, readinessIssues(), Revision, Working

### Community 70 - "ClassMaterialInput"
Cohesion: 0.12
Nodes (4): LibraryClassrooms, Upload, PendingFile, ClassMaterialInput

### Community 73 - "documents-page.ts"
Cohesion: 0.18
Nodes (10): BulkDelete, RemoteTablePage, SortDirection, TableColumn, TableMenuAction, TablePageRequest, TableRecord, TableSort (+2 more)

### Community 74 - "assessment-export.ts"
Cohesion: 0.14
Nodes (12): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+4 more)

### Community 76 - "assessment-brief.ts"
Cohesion: 0.21
Nodes (15): evidenceFor(), Section, stateNames, TeacherSourceClass, GenerationControls, HlmCard, HlmCheckbox, HlmField (+7 more)

### Community 78 - "studio.controller.ts"
Cohesion: 0.13
Nodes (5): geminiSetup, sampleSchema, StudioController, StudioGemini, StudioModels

### Community 79 - "api/src/main.ts"
Cohesion: 0.08
Nodes (20): AppModule, sessionToken(), generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger (+12 more)

### Community 81 - "postgres-grading-store.ts"
Cohesion: 0.12
Nodes (9): GradingStore, ListRecord, RecordData, GradingApi, NewPaper, PaperHeader, PaperIdentity, PaperReview (+1 more)

### Community 82 - "qdrant-index.ts"
Cohesion: 0.18
Nodes (9): send(), localRequest(), countResponse, deleteResponse, embeddingResponse, hitsResponse, QdrantIndex, Hit (+1 more)

### Community 83 - "SourceWorker"
Cohesion: 0.11
Nodes (11): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Responsibilities and dependencies, Testing and quality gates, Working in this repository, GenerationWorker (+3 more)

### Community 84 - "AuditPage"
Cohesion: 0.08
Nodes (4): AuditRow, AuditDetailSheet, AuditPage, AuditRecord

### Community 85 - "LessonInput"
Cohesion: 0.24
Nodes (3): LessonRow, Lesson, LessonInput

### Community 89 - "ProviderError"
Cohesion: 0.24
Nodes (8): ProviderError, ConfiguredGemini, canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, ProviderHttpError

### Community 91 - "hlm-table.ts"
Cohesion: 0.37
Nodes (10): HlmCaption, HlmTable, HlmTableContainer, HlmTBody, HlmTd, HlmTFoot, HlmTh, HlmTHead (+2 more)

### Community 93 - "documents.controller.ts"
Cohesion: 0.14
Nodes (13): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+5 more)

### Community 96 - "DocumentSummary"
Cohesion: 0.18
Nodes (3): contextView(), AssessmentsPage, DocumentSummary

### Community 98 - "document-types-manager.ts"
Cohesion: 0.12
Nodes (13): initializeLocale(), InterfaceLocale, interfaceLocale, requested, AuditApi, numberFormat, durationFormat, numberFormat (+5 more)

### Community 100 - "grading.service.ts"
Cohesion: 0.29
Nodes (7): checkMapping(), conflict(), empty(), GradingService, Scope, requireValid(), rubric()

### Community 101 - "compare-versions.ts"
Cohesion: 0.12
Nodes (13): ExportData, GenerationInput, compare(), settings(), fields, locate(), Located, orderAmongShared() (+5 more)

### Community 102 - "compilerOptions"
Cohesion: 0.20
Nodes (8): extends, include, compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 105 - "exports.controller.ts"
Cohesion: 0.29
Nodes (4): ExportDocument, copySchema, ExportsController, formatSchema

### Community 106 - "grading-panel.ts"
Cohesion: 0.12
Nodes (10): AssessmentProgress, gradingCopy, PaperRow, approvedVersions(), finalizedScores(), Submissions, Icon, icons (+2 more)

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
Cohesion: 0.13
Nodes (4): ApiError, RequestOptions, StudioApi, GenerationApi

### Community 112 - "DocumentType"
Cohesion: 0.20
Nodes (3): DocumentTypesStore, DocumentType, DocumentTypeSnapshot

### Community 113 - "postgres-teacher-auth.ts"
Cohesion: 0.31
Nodes (6): loginSchema, registerSchema, Teacher, berlinSchools, countries, federalStates

### Community 114 - "StudioStore"
Cohesion: 0.08
Nodes (23): ApplicationError, ClassroomRow, JobRow, logger, migrationDirectory, migrationFiles(), ContextRow, DocumentRow (+15 more)

### Community 120 - "src/index.ts"
Cohesion: 0.08
Nodes (23): Section, applyQuestionPreview(), AfbLevel, operators, questionOperator(), briefSchema, assessmentLimits, defaultInclusions (+15 more)

### Community 122 - "brief.ts"
Cohesion: 0.24
Nodes (8): examQualityCheck(), isLegacyGradingPrompt(), kinds, renumberTaskWarning(), singleTaskReference(), topicTextLimit, warningLengthLimit, warningTaskNumber()

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 817 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **53 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `ClassroomsApi`, `documents.service.ts`, `assessment-validation.ts`, `.publish`, `document-workspace.ts`, `.flush`, `workspace-store.ts`, `Notifications`, `Revision`, `documents-page.ts`, `assessment-brief.ts`, `SourceWorker`, `.runAfterQuestionEdits`, `WorkspaceAutosave`, `document-types-manager.ts`, `Source`, `compare-versions.ts`, `grading-panel.ts`, `Question`, `.generate`, `src/index.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.04591836734693878 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `DocumentsController`, `GradingController`, `SourcesController`, `StudioStore`, `sources.module.ts`, `classrooms.ts`, `.transaction`, `AuditService`, `postgres-audit-records.ts`, `TeacherAuthController`, `ClassMaterialInput`, `DocumentTypesController`, `assessment-export.ts`, `studio.controller.ts`, `.enqueue`, `documents.controller.ts`, `exports.controller.ts`, `postgres-teacher-auth.ts`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Should `ClassroomsApi` be split into smaller, more focused modules?**
  _Cohesion score 0.06693877551020408 - nodes in this community are weakly interconnected._
- **Why does `GradingStore` connect `GradingStore` to `ClassroomsApi`, `grading.service.ts`, `grading-panel.ts`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06533776301218161 - nodes in this community are weakly interconnected._