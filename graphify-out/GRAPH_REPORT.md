# Graph Report - classroom-studio  (2026-12-23)

## Corpus Check
- 201 files · ~122,182 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 9, (none) 6, .example 1)

## Summary
- 1978 nodes · 5125 edges · 107 communities (63 shown, 44 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 320 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dd37a5a6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- DocumentContextInput
- WorkspaceStore
- class-library.controller.ts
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
- api/src/main.ts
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
- reflect-metadata
- StudioStore
- AssessmentEditor
- GenerationWorker
- ollama-adapters.test.mjs
- .publish
- AuditPage
- PostgresClassrooms
- ClassroomsApi
- Classroom Studio engineering guide
- .flush
- sources.service.ts
- SourcesService
- ollama-generator.ts
- package.json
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
- ClassroomInput
- postgres-classrooms.ts
- assessment-draft-request.ts
- Source
- .prettierrc.json
- @angular/core
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- audit-page.ts
- AssessmentBrief
- classrooms.service.ts
- smoke-ollama.mjs
- .change
- http/application-error.ts
- Settings
- assessment-brief.ts
- postgres-documents.ts
- documents.service.ts
- GenerationAudit
- ClassroomRepository
- source-storage.ts
- postgres-audit-records.ts
- App
- VersionComparison
- ref_node_crypto
- DocumentHeader
- SourceProcessingStorage
- Revision
- generation-sources.ts
- SourceMaterials
- saxes
- Notifications
- totalPoints
- tw-animate-css@1.4.0
- exam-reference.ts
- yauzl
- @angular/compiler-cli@22.2.5
- examQualityCheck
- documents.service.ts
- examStudentInstructions
- @angular-devkit/core@22.2.6
- concurrently@10.0.7
- @nx/angular@24.0.5
- @types/express@5.0.6
- typescript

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
- `Responsibilities and dependencies` --references--> `DocumentChanges`  [INFERRED]
  AGENTS.md → apps/api/src/documents/document-changes.ts

## Import Cycles
- None detected.

## Communities (107 total, 44 thin omitted)

### Community 0 - "DocumentContextInput"
Cohesion: 0.18
Nodes (4): DocumentsService, DocumentWorkspace, DocumentContextInput, StudioDocument

### Community 1 - "WorkspaceStore"
Cohesion: 0.06
Nodes (3): WorkspaceStore, isActive(), JobSummary

### Community 2 - "class-library.controller.ts"
Cohesion: 0.11
Nodes (8): ClassLibrary, ClassLibraryController, uploadSchema, LibraryClassrooms, ClassLibrary, classMaterialSchema, @nestjs/platform-express@12.4.2, @nestjs/platform-express

### Community 4 - "package.json"
Cohesion: 0.07
Nodes (26): devDependencies, @angular/build@22.2.6, @angular-devkit/schematics@22.2.6, eslint@10.14.0, nx@24.0.5, @playwright/test@1.65.0, @schematics/angular@22.2.6, tailwindcss@4.3.5 (+18 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 8 - "retrieval.ts"
Cohesion: 0.21
Nodes (13): closeText(), cosine(), DemoIndex, formatId(), isReferenceBoilerplate(), isTaskOnlyPassage(), keywordRank(), retrieve() (+5 more)

### Community 9 - "DocumentsController"
Cohesion: 0.08
Nodes (18): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassroomsController, DocumentsController (+10 more)

### Community 10 - "dependencies Configuration"
Cohesion: 0.07
Nodes (28): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/platform-browser@22.2.5, clsx@2.1.1 (+20 more)

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (23): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+15 more)

### Community 12 - "StudioController"
Cohesion: 0.09
Nodes (7): CloudReview, ConfiguredGemini, geminiSetup, sampleSchema, StudioController, StudioGemini, StudioModels

### Community 13 - "api/src/main.ts"
Cohesion: 0.08
Nodes (22): AppModule, generationObserver, generationTracer, logger, localOnly(), bootstrap(), logger, logger (+14 more)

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

### Community 21 - "DocumentTypesManager"
Cohesion: 0.06
Nodes (13): DocumentTypesController, updateSchema, DocumentTypeRepository, DocumentTypesService, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row (+5 more)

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
Cohesion: 0.15
Nodes (14): AuditModule, ClassroomsModule, StudioConfigModule, StudioConfig, DocumentTypesModule, DocumentsModule, ExportsModule, GenerationModule (+6 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "generation.service.ts"
Cohesion: 0.13
Nodes (17): ModelAssessment, modelAssessmentSchema, ModelQuestion, replacementQuestionSchema, DemoGenerator, ecosystem, localization, demoWording() (+9 more)

### Community 32 - "StudioStore"
Cohesion: 0.15
Nodes (8): logger, migrationDirectory, migrationFiles(), Chunk, SourceRow, StudioStore, 0. Establish the baseline, Review findings

### Community 33 - "AssessmentEditor"
Cohesion: 0.08
Nodes (4): AssessmentEditor, Question, ReadinessIssue, RubricRow

### Community 34 - "GenerationWorker"
Cohesion: 0.06
Nodes (13): GenerationController, GenerationWorker, BackgroundQueue, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters, 5. Finish composition and enforce dependencies (+5 more)

### Community 38 - "PostgresClassrooms"
Cohesion: 0.13
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 39 - "ClassroomsApi"
Cohesion: 0.15
Nodes (3): PendingFile, ClassroomsApi, ClassMaterialInput

### Community 40 - "Classroom Studio engineering guide"
Cohesion: 0.14
Nodes (12): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+4 more)

### Community 43 - "sources.service.ts"
Cohesion: 0.23
Nodes (12): extractText(), MAX_TEXT, readEntry(), readZip(), wordText(), run(), MAX_UPLOAD, normalize() (+4 more)

### Community 44 - "SourcesService"
Cohesion: 0.12
Nodes (4): ApplicationError, SourceCommandStorage, Upload, SourcesService

### Community 45 - "ollama-generator.ts"
Cohesion: 0.13
Nodes (21): ProviderError, removeCopiedInstructions(), pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), wordingInput(), defaultSampling, FactPassage (+13 more)

### Community 46 - "package.json"
Cohesion: 0.11
Nodes (17): @angular/localize@22.2.5, @opentelemetry/api-logs@0.222.0, pg@^8.23.1, rxjs@7.8.2, postcss@^8.5.0, engines, node, name (+9 more)

### Community 47 - "@angular/core"
Cohesion: 0.17
Nodes (13): numberFormat, emptyClass, example, Form, HlmButton, HlmSheet, TeacherDialog, StudioToaster (+5 more)

### Community 49 - "documents.controller.ts"
Cohesion: 0.15
Nodes (12): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, saveWorkingSchema (+4 more)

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
Cohesion: 0.15
Nodes (4): DocumentChanges, DocumentChangeStore, selectSources(), Working

### Community 57 - "src/index.ts"
Cohesion: 0.11
Nodes (22): assessmentDraftInstructions, simplerWordingInstructions, simplerWordingSchema, simplifyWording(), enqueueSchema, generationParameters(), generationPromptVersion(), PROMPT_VERSION (+14 more)

### Community 58 - "gemini-client.ts"
Cohesion: 0.28
Nodes (6): canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, reviewOutputSchema

### Community 60 - ".export"
Cohesion: 0.15
Nodes (3): ExportDocument, ExportDocumentReader, ExportsController

### Community 62 - "postgres-classrooms.ts"
Cohesion: 0.24
Nodes (3): ClassroomRow, LessonRow, LessonInput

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
Cohesion: 0.18
Nodes (6): ContextRow, DocumentRow, RevisionRow, decode(), DocumentActivity, settingsSchema

### Community 78 - "documents.service.ts"
Cohesion: 0.14
Nodes (15): CreateDocumentInput, contextView(), abiturTaskExample, Brief, briefSchema, kinds, topicTextLimit, ClassDocumentSelection (+7 more)

### Community 81 - "source-storage.ts"
Cohesion: 0.17
Nodes (9): Responsibilities and dependencies, extractFile(), LocalSourceFiles, ExtractedText, PendingSource, SourceFiles, SourceToCopy, LibraryMaterial (+1 more)

### Community 82 - "postgres-audit-records.ts"
Cohesion: 0.07
Nodes (17): AuditController, AuditRecords, AuditService, AuditResult, AuditRow, orderBy, PostgresAuditRecords, AuditApi (+9 more)

### Community 85 - "ref_node_crypto"
Cohesion: 0.17
Nodes (13): docx@9.15.3, docx, client, start(), terminalJob(), apiClient(), json(), send() (+5 more)

### Community 88 - "SourceProcessingStorage"
Cohesion: 0.21
Nodes (3): SourceProcessor, SourceProcessingStorage, SourceTransactions

### Community 90 - "generation-sources.ts"
Cohesion: 0.25
Nodes (7): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), SourceRequest, RetrievalSource

### Community 96 - "exam-reference.ts"
Cohesion: 0.57
Nodes (7): examQuestionCheck(), mapDistances(), phrases(), questionSections(), referenceMapDistances(), segments(), terms()

### Community 100 - "documents.service.ts"
Cohesion: 0.32
Nodes (3): DocumentClassrooms, DocumentMaterials, initialSettings()

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 551 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **44 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `Source`, `DocumentContextInput`, `@angular/core`, `GenerationWorker`, `audit-page.ts`, `.publish`, `.change`, `.flush`, `Settings`, `assessment-brief.ts`, `documents.service.ts`, `@angular/core`, `Job`, `source-storage.ts`, `ui`, `Revision`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.05641025641025641 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `DocumentsController` to `GenerationWorker`, `class-library.controller.ts`, `SourceWorker`, `sources.service.ts`, `StudioController`, `documents.controller.ts`, `postgres-audit-records.ts`, `DocumentTypesManager`, `assessment-export.ts`, `src/index.ts`, `.export`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `class-library.controller.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10582010582010581 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `@angular/core` to `@angular/core`, `audit-page.ts`, `dependencies Configuration`, `hlm.ts`, `assessment-brief.ts`, `package.json`, `ui`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `.run` be split into smaller, more focused modules?**
  _Cohesion score 0.11965811965811966 - nodes in this community are weakly interconnected._