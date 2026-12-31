# Graph Report - classroom-studio  (2026-12-31)

## Corpus Check
- 270 files · ~186,365 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .toml 1, .example 1)

## Summary
- 2692 nodes · 7062 edges · 126 communities (78 shown, 48 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 456 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1416d837`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DocumentContextInput
- WorkspaceStore
- GradingController
- Responsibilities and dependencies
- package.json
- DataTable
- Documented Teacher Workflow
- ClassroomsService
- PostgresDatabase
- assessment-draft-request.ts
- StudioController
- hlm.ts
- PostgresClassrooms
- document-workspace.ts
- Assessment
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
- .flush
- documents.controller.ts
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
- .constructor
- source-storage.ts
- Settings
- generation.service.ts
- SourceWorker
- TeacherAuthController
- Notifications
- .prettierrc.json
- .change
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- DocumentsController
- AssessmentBrief
- grading.ts
- smoke-ollama.mjs
- extract-text.ts
- qdrant-index.ts
- assessment-export.ts
- postgres-audit-records.ts
- assessment-editor.ts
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
- DocumentsPage
- DocumentTypesManager
- hlm-table.ts
- DocumentTypesController
- grading.ts
- App
- grading.module.ts
- demo-generator.ts
- workspace-store.ts
- export-document.ts
- grading.service.ts
- compare-versions.ts
- compilerOptions
- AuditApi
- src/application-error.ts
- build.mjs
- grading-panel.ts
- .one
- compilerOptions
- hlm-tooltip.ts
- ClassStudents
- createLogger
- DocumentTypesStore
- postgres-teacher-auth.ts
- policy.ts
- Question
- .export
- DocumentActivity
- TeacherAuthPage
- src/index.ts
- hlm-button.ts
- brief.ts
- @angular/compiler@22.2.5
- PrivateResponse
- @angular/core

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 154 edges
2. `check()` - 61 edges
3. `@angular/core` - 58 edges
4. `ui()` - 52 edges
5. `Job` - 51 edges
6. `StudioStore` - 50 edges
7. `AssessmentEditor` - 41 edges
8. `GradingPanel` - 39 edges
9. `Settings` - 39 edges
10. `ClassroomsPage` - 38 edges

## Surprising Connections (you probably didn't know these)
- `2 · Persist grading separately from exam editing` --references--> `StudioStore`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/persistence/studio-store.ts
- `3 · Extract typed answers and require teacher confirmation` --references--> `splitText()`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/api/src/sources/source-text.ts
- `7 · Build the teacher workflow` --references--> `WorkspaceAutosave`  [INFERRED]
  docs/exam-grading-implementation-plan.md → apps/web/src/app/features/workspace/workspace-autosave.ts
- `Review findings` --references--> `ProviderError`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/application-error.ts
- `Review findings` --references--> `ClassroomsService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/classrooms/classrooms.service.ts

## Import Cycles
- None detected.

## Communities (126 total, 48 thin omitted)

### Community 0 - "DocumentContextInput"
Cohesion: 0.14
Nodes (3): DocumentsService, DocumentWorkspace, StudioDocument

### Community 3 - "Responsibilities and dependencies"
Cohesion: 0.12
Nodes (8): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Responsibilities and dependencies, Testing and quality gates, Working in this repository, GenerationApi

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (43): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, nx@24.0.5, @nx/angular@24.0.5 (+35 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 9 - "assessment-draft-request.ts"
Cohesion: 0.15
Nodes (21): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), atlasPlaceholder(), abiturTaskSlots(), keys() (+13 more)

### Community 10 - "StudioController"
Cohesion: 0.13
Nodes (4): StudioController, StudioGemini, StudioModels, 5. Finish composition and enforce dependencies

### Community 11 - "hlm.ts"
Cohesion: 0.14
Nodes (12): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, observedElements (+4 more)

### Community 12 - "PostgresClassrooms"
Cohesion: 0.16
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 13 - "document-workspace.ts"
Cohesion: 0.15
Nodes (7): generationAuditTitle, DocumentTabs, DocumentWorkspace, documentTabs, Icon, IconName, icons

### Community 14 - "Assessment"
Cohesion: 0.11
Nodes (9): generationParameters(), generationPromptVersion(), GenerationInput, GenerationJob, JobClaim, GenerationRequests, jobFromRow(), PostgresGenerationJobs (+1 more)

### Community 15 - "api/src/main.ts"
Cohesion: 0.14
Nodes (10): AppModule, sessionToken(), localOnly(), bootstrap(), logger, logger, watchParentProcess(), StudioTelemetry (+2 more)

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
Nodes (10): GenerationJobs, Generator, DraftReview, briefLimits(), GenerationObserver, GenerationService, recordModelRequest(), JobRow (+2 more)

### Community 22 - "ref_node_crypto"
Cohesion: 0.11
Nodes (3): @playwright/test, seedExam(), labels

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 25 - "ClassMaterialInput"
Cohesion: 0.13
Nodes (6): ClassLibrary, ClassLibraryController, LibraryClassrooms, Upload, PendingFile, ClassMaterialInput

### Community 26 - "app.module.ts"
Cohesion: 0.14
Nodes (15): TeacherAuthModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, GenerationModule, CloudReview (+7 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "3. Implement in order"
Cohesion: 0.15
Nodes (13): 0 · Prepare the branch, 1. Start with this acceptance test, 2. Boundaries in the current code, 2 · Persist grading separately from exam editing, 3 · Extract typed answers and require teacher confirmation, 3. Implement in order, 4 · Implement a manual grading path and the HTTP surface, 4. Release checks for grading quality and privacy (+5 more)

### Community 29 - "retrieval.ts"
Cohesion: 0.14
Nodes (18): assessmentRequirements(), requestedTaskCount(), closeText(), cosine(), DemoIndex, formatId(), isReferenceBoilerplate(), isTaskOnlyPassage() (+10 more)

### Community 30 - "Settings"
Cohesion: 0.12
Nodes (10): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentTypes, ClassDocumentSelection, ClassLibrary, DocumentContextInput, countWordingChanges() (+2 more)

### Community 31 - "sources.module.ts"
Cohesion: 0.15
Nodes (17): copySchema, formatSchema, enqueueSchema, Params, editSchema, uploadSchema, MAX_UPLOAD, normalize() (+9 more)

### Community 32 - "classrooms.ts"
Cohesion: 0.15
Nodes (16): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+8 more)

### Community 37 - "api.test.mjs"
Cohesion: 0.12
Nodes (16): docx@9.15.3, docx, client, start(), terminalJob(), apiClient(), authenticate(), json() (+8 more)

### Community 38 - "GradingStore"
Cohesion: 0.08
Nodes (3): GradingApi, GradingStore, Paper

### Community 39 - "document-types.service.ts"
Cohesion: 0.20
Nodes (11): cited(), CurriculumChunk, levels, suggestCurriculum(), DocumentTypeUpdate, Row, Curriculum, CurriculumCitation (+3 more)

### Community 43 - "documents.controller.ts"
Cohesion: 0.14
Nodes (13): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+5 more)

### Community 44 - "ClassLibraryPanel"
Cohesion: 0.13
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 45 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5, clsx@2.1.1 (+32 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 52 - "classrooms-api.ts"
Cohesion: 0.08
Nodes (7): ClassDocuments, ClassroomsApi, emptyClass, example, Form, downloadJson(), ClassroomSummary

### Community 53 - "postgres-documents.ts"
Cohesion: 0.09
Nodes (15): ContextRow, contextView(), DocumentRow, RevisionRow, AssessmentsPage, DocumentPage, DocumentSearch, DocumentSummary (+7 more)

### Community 59 - "source-storage.ts"
Cohesion: 0.13
Nodes (9): SourceProcessor, ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage, SourceToCopy, SourceTransactions, LibraryMaterial (+1 more)

### Community 60 - "Settings"
Cohesion: 0.11
Nodes (5): duplicateTitle(), PostgresDocuments, decode(), encode(), now()

### Community 61 - "generation.service.ts"
Cohesion: 0.09
Nodes (34): ModelAssessment, modelAssessmentSchema, replacementQuestionSchema, afbAreas, addressesTopic(), genericTitleWords, sourceCoverageIssues(), titleTopics() (+26 more)

### Community 63 - "TeacherAuthController"
Cohesion: 0.15
Nodes (3): PostgresTeacherAuth, scrypt, TeacherAuthController

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - ".change"
Cohesion: 0.12
Nodes (3): WorkspaceAutosave, Source, SourceRole

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 70 - "grading.ts"
Cohesion: 0.23
Nodes (10): Grader, asksToChangeGrading(), DemoGrader, OllamaGrader, schema, 1 · Define the grading contract and deterministic rules, 5 · Add a narrow, local grading provider, GradingQuestion (+2 more)

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 72 - "extract-text.ts"
Cohesion: 0.14
Nodes (13): extractText(), MAX_TEXT, readEntry(), readZip(), submissionPdf(), wordText(), run(), Classroom Studio design system (+5 more)

### Community 73 - "qdrant-index.ts"
Cohesion: 0.20
Nodes (7): countResponse, deleteResponse, embeddingResponse, hitsResponse, QdrantIndex, Hit, Passage

### Community 74 - "assessment-export.ts"
Cohesion: 0.20
Nodes (13): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+5 more)

### Community 75 - "postgres-audit-records.ts"
Cohesion: 0.10
Nodes (10): AuditController, AuditRecords, AuditService, AuditPage, AuditReviewPass, AuditSearch, auditSearchSchema, auditSorts (+2 more)

### Community 76 - "assessment-editor.ts"
Cohesion: 0.17
Nodes (14): Section, evidenceFor(), Section, AfbLevel, operators, questionOperator(), HlmField, HlmInput (+6 more)

### Community 77 - "Settings"
Cohesion: 0.13
Nodes (4): DocumentChanges, DocumentChangeStore, VersionHistory, Revision

### Community 79 - "studio-telemetry.ts"
Cohesion: 0.11
Nodes (16): generationObserver, generationTracer, logger, severity, requestLogger, requestTracer, sdkLogger, createTracer() (+8 more)

### Community 81 - "Scope"
Cohesion: 0.18
Nodes (8): ListRecord, RecordData, paperHeader(), PostgresGradingStore, NewPaper, PaperHeader, PaperReview, PaperSummary

### Community 82 - "ProviderError"
Cohesion: 0.10
Nodes (28): ProviderError, removeCopiedInstructions(), pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), simplerWordingInstructions, simplerWordingSchema, simplifyWording() (+20 more)

### Community 83 - "StudioStore"
Cohesion: 0.07
Nodes (20): AuditModule, AuditResult, orderBy, PostgresAuditRecords, ClassroomRow, GenerationWorker, BackgroundQueue, logger (+12 more)

### Community 84 - "AuditPage"
Cohesion: 0.08
Nodes (4): AuditRow, AuditDetailSheet, AuditPage, AuditRecord

### Community 85 - "LessonInput"
Cohesion: 0.17
Nodes (4): LessonRow, ClassroomDetail, Lesson, LessonInput

### Community 88 - "generation-sources.ts"
Cohesion: 0.22
Nodes (10): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), chunksForSource(), sourceText(), SourceRequest (+2 more)

### Community 91 - "hlm-table.ts"
Cohesion: 0.37
Nodes (10): HlmCaption, HlmTable, HlmTableContainer, HlmTBody, HlmTd, HlmTFoot, HlmTh, HlmTHead (+2 more)

### Community 92 - "DocumentTypesController"
Cohesion: 0.15
Nodes (4): DocumentTypesController, suggestionSchema, updateSchema, documentTypeInputSchema

### Community 93 - "grading.ts"
Cohesion: 0.15
Nodes (11): answers, createPaperSchema, Criterion, Decision, edit, paperHeaderSchema, paperIdentitySchema, reviewSchema (+3 more)

### Community 96 - "grading.module.ts"
Cohesion: 0.21
Nodes (5): GradingModule, GRADING_PROVIDER, extractFile(), LocalSourceFiles, readSubmission()

### Community 97 - "demo-generator.ts"
Cohesion: 0.22
Nodes (6): modelQuestion, ModelQuestion, DemoGenerator, ecosystem, localization, demoWording()

### Community 98 - "workspace-store.ts"
Cohesion: 0.10
Nodes (32): TeacherProfile, initializeLocale(), InterfaceLocale, interfaceLocale, rememberLocale(), requested, labels, ui() (+24 more)

### Community 99 - "export-document.ts"
Cohesion: 0.27
Nodes (4): ExportData, ExportDocument, ExportDocumentReader, StudentMaterial

### Community 100 - "grading.service.ts"
Cohesion: 0.19
Nodes (7): conflict(), empty(), GradingService, GradingStore, Scope, rubric(), PaperIdentity

### Community 101 - "compare-versions.ts"
Cohesion: 0.17
Nodes (9): compare(), settings(), fields, locate(), Located, orderAmongShared(), Side, VersionComparison (+1 more)

### Community 102 - "compilerOptions"
Cohesion: 0.20
Nodes (8): extends, include, compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 104 - "src/application-error.ts"
Cohesion: 0.10
Nodes (12): ApplicationError, ExportsModule, ApplicationErrorFilter, statusByKind, logger, migrationDirectory, Chunk, SourceRow (+4 more)

### Community 105 - "build.mjs"
Cohesion: 0.22
Nodes (8): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program

### Community 106 - "grading-panel.ts"
Cohesion: 0.12
Nodes (11): AssessmentProgress, studentCopy, gradingCopy, PaperRow, PaperStudent, approvedVersions(), finalizedScores(), Submissions (+3 more)

### Community 108 - "compilerOptions"
Cohesion: 0.22
Nodes (9): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, noEmitOnError, outDir, rootDir (+1 more)

### Community 109 - "hlm-tooltip.ts"
Cohesion: 0.25
Nodes (6): hlm(), arrowPositionClasses, DEFAULT_TOOLTIP_CONTENT_CLASSES, DEFAULT_TOOLTIP_SVG_CLASS, HlmTooltip, HlmTooltipImports

### Community 113 - "postgres-teacher-auth.ts"
Cohesion: 0.31
Nodes (6): loginSchema, registerSchema, Teacher, berlinSchools, countries, federalStates

### Community 114 - "policy.ts"
Cohesion: 0.40
Nodes (9): Change, checkMapping(), aiScores(), mapAnswers(), requireValid(), score(), validateReview(), gradeFromPoints() (+1 more)

### Community 120 - "src/index.ts"
Cohesion: 0.09
Nodes (27): Notifications, applyQuestionPreview(), isAssessment(), DocumentExport, Copy, LibrarySection, ReviewMode, workspaceTabs (+19 more)

### Community 121 - "hlm-button.ts"
Cohesion: 0.18
Nodes (6): StudentRow, BulkDelete, HlmButton, TeacherDialog, StudioToaster, @spartan-ng/brain

### Community 122 - "brief.ts"
Cohesion: 0.22
Nodes (5): renumberTaskWarning(), singleTaskReference(), topicTextLimit, warningLengthLimit, warningTaskNumber()

### Community 123 - "@angular/compiler@22.2.5"
Cohesion: 0.33
Nodes (4): @angular/compiler@22.2.5, engines, node, @angular/compiler

### Community 125 - "@angular/core"
Cohesion: 0.16
Nodes (12): ApiError, RequestOptions, StudioApi, stateNames, Copy, TeacherSource, TeacherSourceClass, GenerationControls (+4 more)

## Knowledge Gaps
- **10 isolated node(s):** `Question Regeneration Preview`, `Source Materials`, `Demo Mode`, `Shared Contract Schemas`, `Studio HTTP Client` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 807 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `check()` connect `check` to `GradingController`, `StudioController`, `ClassMaterialInput`, `sources.module.ts`, `classrooms.ts`, `documents.controller.ts`, `postgres-documents.ts`, `SourceWorker`, `TeacherAuthController`, `DocumentsController`, `postgres-audit-records.ts`, `.enqueue`, `DocumentTypesController`, `src/application-error.ts`, `.one`, `postgres-teacher-auth.ts`, `.export`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **What connects `Question Regeneration Preview`, `Source Materials`, `Demo Mode` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `DocumentContextInput` be split into smaller, more focused modules?**
  _Cohesion score 0.14039408866995073 - nodes in this community are weakly interconnected._
- **Why does `WorkspaceStore` connect `WorkspaceStore` to `DocumentContextInput`, `Responsibilities and dependencies`, `document-workspace.ts`, `Assessment`, `Settings`, `.saveQuestion`, `.publish`, `.flush`, `classrooms-api.ts`, `generation.service.ts`, `Notifications`, `.change`, `assessment-editor.ts`, `Settings`, `workspace-store.ts`, `grading-panel.ts`, `.generate`, `Question`, `src/index.ts`, `hlm-button.ts`, `@angular/core`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.04336734693877551 - nodes in this community are weakly interconnected._
- **Why does `StudioStore` connect `StudioStore` to `Responsibilities and dependencies`, `PostgresDatabase`, `PostgresClassrooms`, `Assessment`, `api/src/main.ts`, `.all`, `app.module.ts`, `3. Implement in order`, `sources.module.ts`, `document-types.service.ts`, `.run`, `source-storage.ts`, `Settings`, `TeacherAuthController`, `Scope`, `grading.module.ts`, `src/application-error.ts`, `.one`, `postgres-teacher-auth.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `Responsibilities and dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._