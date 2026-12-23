# Graph Report - classroom-studio  (2026-12-23)

## Corpus Check
- 201 files · ~122,093 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 9, (none) 6, .example 1)

## Summary
- 1978 nodes · 5124 edges · 100 communities (65 shown, 35 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 319 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fac693be`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DocumentContextInput
- WorkspaceStore
- SourceWorker
- .run
- package.json
- DataTable
- Documented Teacher Workflow
- SourceWorker
- retrieval.ts
- DocumentsController
- dependencies Configuration
- hlm.ts
- StudioController
- studio-telemetry.ts
- Job
- compiler Options
- verify Configuration
- DocumentFiling
- web/tsconfig.json Configuration
- nx.json Configuration
- @playwright/test
- DocumentTypesManager
- PostgresDocuments
- postgres
- assessment-export.ts
- ClassLibraryPanel
- app.module.ts
- scripts Configuration
- compiler Options
- generation.service.ts
- PostgresDatabase
- api/src/main.ts
- StudioStore
- AssessmentEditor
- GenerationWorker
- ollama-adapters.test.mjs
- .publish
- AuditPage
- Responsibilities and dependencies
- ClassroomsApi
- Classroom Studio engineering guide
- .flush
- sources.service.ts
- SourcesService
- ollama-generator.ts
- ClassMaterialInput
- @angular/core
- DocumentsPage
- documents.controller.ts
- studio-backup.mjs
- ui
- qdrant-index.ts
- ref_node_path
- CreateDocument
- Settings
- ClassroomsPage
- src/index.ts
- gemini-client.ts
- SimplerWording
- .export
- document-types.controller.ts
- postgres-document-types.ts
- assessment-draft-request.ts
- Source
- .prettierrc.json
- @angular/core
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- audit-page.ts
- AssessmentBrief
- DocumentTypesService
- smoke-ollama.mjs
- .change
- http/application-error.ts
- Settings
- assessment-brief.ts
- postgres-documents.ts
- documents.service.ts
- GenerationAudit
- ClassroomsService
- source-storage.ts
- postgres-audit-records.ts
- App
- VersionComparison
- ref_node_crypto
- DocumentHeader
- StudioTelemetry
- SourceProcessingStorage
- Revision
- generation-sources.ts
- SourceMaterials
- Backend Clean Architecture execution plan
- Notifications
- totalPoints
- SourceTransactions
- exam-reference.ts
- examQualityCheck
- documents.service.ts
- examStudentInstructions

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 122 edges
2. `ApplicationError` - 60 edges
3. `ui()` - 43 edges
4. `Job` - 43 edges
5. `AssessmentEditor` - 42 edges
6. `@angular/core` - 42 edges
7. `check()` - 39 edges
8. `Settings` - 36 edges
9. `StudioStore` - 35 edges
10. `ClassroomsPage` - 32 edges

## Surprising Connections (you probably didn't know these)
- `5. Finish composition and enforce dependencies` --references--> `StudioController`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/studio.controller.ts
- `Review findings` --references--> `ProviderError`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/application-error.ts
- `Review findings` --references--> `ClassroomsService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/classrooms/classrooms.service.ts
- `Review findings` --references--> `DocumentTypesService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/document-types/document-types.service.ts
- `Review findings` --references--> `DocumentsController`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/documents/documents.controller.ts

## Import Cycles
- None detected.

## Communities (100 total, 35 thin omitted)

### Community 0 - "DocumentContextInput"
Cohesion: 0.25
Nodes (4): DocumentWorkspace, DocumentContextInput, countWordingChanges(), StudioDocument

### Community 1 - "WorkspaceStore"
Cohesion: 0.06
Nodes (3): WorkspaceStore, isActive(), JobSummary

### Community 3 - ".run"
Cohesion: 0.07
Nodes (5): classroomView(), lessonView(), PostgresClassrooms, now(), PostgresSourceStorage

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (47): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, eslint@10.14.0, nx@24.0.5 (+39 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 8 - "retrieval.ts"
Cohesion: 0.25
Nodes (12): closeText(), cosine(), DemoIndex, formatId(), isReferenceBoilerplate(), isTaskOnlyPassage(), keywordRank(), retrieve() (+4 more)

### Community 9 - "DocumentsController"
Cohesion: 0.08
Nodes (18): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassroomsController, DocumentsController (+10 more)

### Community 10 - "dependencies Configuration"
Cohesion: 0.05
Nodes (37): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+29 more)

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "StudioController"
Cohesion: 0.12
Nodes (5): geminiSetup, sampleSchema, StudioController, StudioGemini, StudioModels

### Community 13 - "studio-telemetry.ts"
Cohesion: 0.11
Nodes (18): generationObserver, generationTracer, logger, logger, retryDelays, createLogger(), severity, requestLogger (+10 more)

### Community 14 - "Job"
Cohesion: 0.15
Nodes (5): GenerationJob, GenerationJobs, GenerationObserver, GenerationService, Job

### Community 15 - "compiler Options"
Cohesion: 0.15
Nodes (12): compilerOptions, emitDecoratorMetadata, experimentalDecorators, module, moduleResolution, noEmitOnError, outDir, rootDir (+4 more)

### Community 16 - "verify Configuration"
Cohesion: 0.09
Nodes (21): NX_DAEMON, POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, jobs, verify, name, on (+13 more)

### Community 18 - "web/tsconfig.json Configuration"
Cohesion: 0.14
Nodes (13): angularCompilerOptions, strictInjectionParameters, strictTemplates, compilerOptions, allowSyntheticDefaultImports, lib, module, moduleResolution (+5 more)

### Community 19 - "nx.json Configuration"
Cohesion: 0.17
Nodes (11): analytics, cache, defaultBase, cache, neverConnectToCloud, $schema, targetDefaults, build (+3 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.23
Nodes (14): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), printContent() (+6 more)

### Community 25 - "ClassLibraryPanel"
Cohesion: 0.16
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 26 - "app.module.ts"
Cohesion: 0.12
Nodes (16): AuditModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule, GenerationModule (+8 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "generation.service.ts"
Cohesion: 0.13
Nodes (17): ModelAssessment, modelAssessmentSchema, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization, demoWording() (+9 more)

### Community 31 - "api/src/main.ts"
Cohesion: 0.19
Nodes (10): AppModule, localOnly(), bootstrap(), logger, logger, watchParentProcess(), express@^5.1.0, reflect-metadata@0.2.2 (+2 more)

### Community 32 - "StudioStore"
Cohesion: 0.15
Nodes (8): logger, migrationDirectory, migrationFiles(), Chunk, SourceRow, StudioStore, 0. Establish the baseline, Review findings

### Community 33 - "AssessmentEditor"
Cohesion: 0.08
Nodes (4): AssessmentEditor, Question, ReadinessIssue, RubricRow

### Community 34 - "GenerationWorker"
Cohesion: 0.08
Nodes (9): GenerationController, GenerationWorker, BackgroundQueue, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters, 5. Finish composition and enforce dependencies (+1 more)

### Community 38 - "Responsibilities and dependencies"
Cohesion: 0.22
Nodes (3): Responsibilities and dependencies, DocumentChanges, DocumentsService

### Community 40 - "Classroom Studio engineering guide"
Cohesion: 0.14
Nodes (12): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+4 more)

### Community 43 - "sources.service.ts"
Cohesion: 0.17
Nodes (16): uploadSchema, extractText(), MAX_TEXT, readEntry(), readZip(), wordText(), run(), MAX_UPLOAD (+8 more)

### Community 45 - "ollama-generator.ts"
Cohesion: 0.13
Nodes (21): ProviderError, removeCopiedInstructions(), pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), wordingInput(), defaultSampling, FactPassage (+13 more)

### Community 46 - "ClassMaterialInput"
Cohesion: 0.21
Nodes (6): ClassLibrary, LibraryClassrooms, Upload, PendingFile, ClassLibrary, ClassMaterialInput

### Community 47 - "@angular/core"
Cohesion: 0.17
Nodes (13): numberFormat, emptyClass, example, Form, HlmButton, HlmSheet, TeacherDialog, StudioToaster (+5 more)

### Community 49 - "documents.controller.ts"
Cohesion: 0.15
Nodes (12): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, searchSchema (+4 more)

### Community 50 - "studio-backup.mjs"
Cohesion: 0.19
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 51 - "ui"
Cohesion: 0.18
Nodes (13): labels, ui(), ClassDocuments, compare(), fields, locate(), Located, orderAmongShared() (+5 more)

### Community 52 - "qdrant-index.ts"
Cohesion: 0.23
Nodes (6): countResponse, embeddingResponse, hitsResponse, QdrantIndex, Hit, Passage

### Community 53 - "ref_node_path"
Cohesion: 0.18
Nodes (9): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+1 more)

### Community 55 - "Settings"
Cohesion: 0.17
Nodes (5): ApplicationError, DocumentChangeStore, onlyOneQuestionChanged(), selectSources(), Working

### Community 57 - "src/index.ts"
Cohesion: 0.11
Nodes (22): assessmentDraftInstructions, simplerWordingInstructions, simplerWordingSchema, simplifyWording(), enqueueSchema, generationParameters(), generationPromptVersion(), PROMPT_VERSION (+14 more)

### Community 58 - "gemini-client.ts"
Cohesion: 0.28
Nodes (6): canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, reviewOutputSchema

### Community 60 - ".export"
Cohesion: 0.15
Nodes (3): ExportDocument, ExportDocumentReader, ExportsController

### Community 61 - "document-types.controller.ts"
Cohesion: 0.15
Nodes (3): DocumentTypesController, updateSchema, documentTypeInputSchema

### Community 62 - "postgres-document-types.ts"
Cohesion: 0.26
Nodes (5): DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view()

### Community 63 - "assessment-draft-request.ts"
Cohesion: 0.17
Nodes (21): assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount() (+13 more)

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - "@angular/core"
Cohesion: 0.09
Nodes (12): ApiError, RequestOptions, StudioApi, DocumentTypesStore, generationAuditTitle, DocumentTabs, DocumentWorkspace, Copy (+4 more)

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "audit-page.ts"
Cohesion: 0.13
Nodes (20): initializeLocale(), interfaceLocale, requested, durationFormat, numberFormat, RemoteTablePage, SortDirection, TableColumn (+12 more)

### Community 70 - "DocumentTypesService"
Cohesion: 0.26
Nodes (3): DocumentTypeRepository, DocumentTypesService, DocumentTypeInput

### Community 71 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 74 - "http/application-error.ts"
Cohesion: 0.29
Nodes (3): ApplicationErrorFilter, statusByKind, @nestjs/core

### Community 75 - "Settings"
Cohesion: 0.12
Nodes (11): ExportData, GenerationInput, JobClaim, DraftReview, jobFromRow(), JobRow, PostgresGenerationJobs, encode() (+3 more)

### Community 76 - "assessment-brief.ts"
Cohesion: 0.22
Nodes (14): Section, evidenceFor(), GenerationControls, HlmBadge, HlmCard, HlmCheckbox, HlmField, HlmInput (+6 more)

### Community 77 - "postgres-documents.ts"
Cohesion: 0.14
Nodes (7): ContextRow, contextView(), DocumentRow, RevisionRow, decode(), DocumentSummary, DocumentActivity

### Community 78 - "documents.service.ts"
Cohesion: 0.17
Nodes (9): abiturTaskExample, briefSchema, kinds, topicTextLimit, DocumentContext, DocumentPage, DocumentSearch, DocumentTypeSnapshot (+1 more)

### Community 80 - "ClassroomsService"
Cohesion: 0.09
Nodes (8): ClassroomRepository, ClassroomsService, ClassroomRow, LessonRow, Classroom, ClassroomInput, LessonInput, documentKind()

### Community 81 - "source-storage.ts"
Cohesion: 0.18
Nodes (8): extractFile(), LocalSourceFiles, ExtractedText, PendingSource, SourceFiles, SourceToCopy, LibraryMaterial, ClassMaterial

### Community 82 - "postgres-audit-records.ts"
Cohesion: 0.07
Nodes (17): AuditController, AuditRecords, AuditService, AuditResult, AuditRow, orderBy, PostgresAuditRecords, AuditApi (+9 more)

### Community 85 - "ref_node_crypto"
Cohesion: 0.17
Nodes (13): docx@9.15.3, docx, client, start(), terminalJob(), apiClient(), json(), send() (+5 more)

### Community 88 - "SourceProcessingStorage"
Cohesion: 0.23
Nodes (3): VectorIndex, SourceProcessor, SourceProcessingStorage

### Community 90 - "generation-sources.ts"
Cohesion: 0.25
Nodes (7): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), SourceRequest, RetrievalSource

### Community 92 - "Backend Clean Architecture execution plan"
Cohesion: 0.33
Nodes (4): Backend Clean Architecture execution plan, Baseline observed during the review, Target dependencies, readinessIssues()

### Community 96 - "exam-reference.ts"
Cohesion: 0.57
Nodes (7): examQuestionCheck(), mapDistances(), phrases(), questionSections(), referenceMapDistances(), segments(), terms()

### Community 100 - "documents.service.ts"
Cohesion: 0.26
Nodes (6): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, Brief, ClassDocumentSelection, initialSettings()

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 550 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **35 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `Source`, `DocumentContextInput`, `@angular/core`, `audit-page.ts`, `.publish`, `Responsibilities and dependencies`, `documents.service.ts`, `.change`, `.flush`, `Settings`, `assessment-brief.ts`, `Job`, `@angular/core`, `ui`, `Revision`, `Backend Clean Architecture execution plan`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.05641025641025641 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `DocumentsController` to `GenerationWorker`, `SourceWorker`, `SourceWorker`, `sources.service.ts`, `StudioController`, `documents.controller.ts`, `postgres-audit-records.ts`, `assessment-export.ts`, `src/index.ts`, `.export`, `document-types.controller.ts`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `SourceWorker` be split into smaller, more focused modules?**
  _Cohesion score 0.13450292397660818 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `@angular/core` to `@angular/core`, `audit-page.ts`, `package.json`, `dependencies Configuration`, `hlm.ts`, `assessment-brief.ts`, `ui`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `.run` be split into smaller, more focused modules?**
  _Cohesion score 0.0653061224489796 - nodes in this community are weakly interconnected._