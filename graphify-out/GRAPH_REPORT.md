# Graph Report - classroom-studio  (2026-12-15)

## Corpus Check
- 182 files · ~93,875 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 9, (none) 6, .example 1)

## Summary
- 1725 nodes · 4388 edges · 89 communities (59 shown, 30 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 300 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `33b45bb7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StudioStore
- assessment-validation.ts
- postgres-documents.ts
- package.json
- api.test.mjs
- Documented Teacher Workflow
- api/src/main.ts
- assessment-editor.ts
- DocumentsController
- dependencies Configuration
- hlm.ts
- ui
- retrieval.ts
- ollama-generator.ts
- compiler Options
- verify Configuration
- DocumentFiling
- web/tsconfig.json Configuration
- nx.json Configuration
- @playwright/test
- postgres-document-types.ts
- documents.controller.ts
- postgres
- assessment-export.ts
- app.ts
- classrooms.ts
- scripts Configuration
- compiler Options
- ollama-generator.ts
- workspace-store.ts
- configured-gemini.ts
- generation.module.ts
- AssessmentEditor
- generation-requests.ts
- ollama-adapters.test.mjs
- ClassLibraryPanel
- Notifications
- DocumentsPage
- Job
- documents-page.ts
- Settings
- generation.service.ts
- SourcesService
- WorkspaceStore
- ClassMaterialInput
- Classroom Studio engineering guide
- PostgresGenerationJobs
- Source
- studio-backup.mjs
- classrooms.ts
- .run
- ref_node_path
- CreateDocument
- StudioDocument
- ClassroomsPage
- SourceWorker
- QdrantIndex
- documents.service.ts
- sources.service.ts
- ClassroomRepository
- SourcesController
- sources.module.ts
- DocumentType
- .prettierrc.json
- studio-telemetry.ts
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- smoke-ollama.mjs
- GenerationWorker
- .open
- DocumentWorkspace
- PostgresClassrooms
- classrooms-page.ts
- Revision
- src/index.ts
- ClassroomInput
- AssessmentBrief
- WorkspaceAutosave
- ApplicationErrorFilter
- PostgresDatabase
- check
- assessment-validation.ts
- postgres-sources.ts
- classrooms.service.ts
- ui
- GenerationAudit
- StudioTelemetry

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 105 edges
2. `ApplicationError` - 54 edges
3. `Job` - 37 edges
4. `check()` - 35 edges
5. `Settings` - 35 edges
6. `@angular/core` - 35 edges
7. `ui()` - 32 edges
8. `StudioStore` - 31 edges
9. `PostgresDocuments` - 28 edges
10. `PostgresSourceStorage` - 28 edges

## Surprising Connections (you probably didn't know these)
- `Review findings` --references--> `ProviderError`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/application-error.ts
- `Review findings` --references--> `ClassroomsService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/classrooms/classrooms.service.ts
- `Review findings` --references--> `DocumentTypesService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/document-types/document-types.service.ts
- `Responsibilities and dependencies` --references--> `DocumentChanges`  [INFERRED]
  AGENTS.md → apps/api/src/documents/document-changes.ts
- `Review findings` --references--> `DocumentsController`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/documents/documents.controller.ts

## Import Cycles
- None detected.

## Communities (89 total, 30 thin omitted)

### Community 1 - "assessment-validation.ts"
Cohesion: 0.25
Nodes (14): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder() (+6 more)

### Community 2 - "postgres-documents.ts"
Cohesion: 0.13
Nodes (9): ContextRow, contextView(), DocumentRow, PostgresDocuments, RevisionRow, decode(), now(), DocumentPage (+1 more)

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (46): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, eslint@10.14.0, nx@24.0.5 (+38 more)

### Community 5 - "api.test.mjs"
Cohesion: 0.22
Nodes (11): client, start(), terminalJob(), apiClient(), json(), send(), pdf(), readZip() (+3 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "api/src/main.ts"
Cohesion: 0.13
Nodes (13): AppModule, localOnly(), bootstrap(), logger, logger, watchParentProcess(), logger, retryDelays (+5 more)

### Community 8 - "assessment-editor.ts"
Cohesion: 0.23
Nodes (12): labels, GenerationControls, HlmBadge, HlmCard, HlmCheckbox, HlmField, HlmInput, HlmNativeSelect (+4 more)

### Community 10 - "dependencies Configuration"
Cohesion: 0.06
Nodes (34): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+26 more)

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (22): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+14 more)

### Community 12 - "ui"
Cohesion: 0.17
Nodes (7): compare(), fields, locate(), Located, orderAmongShared(), VersionComparison, Question

### Community 13 - "retrieval.ts"
Cohesion: 0.14
Nodes (19): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), SourceRequest, closeText(), cosine() (+11 more)

### Community 14 - "ollama-generator.ts"
Cohesion: 0.17
Nodes (12): removeCopiedInstructions(), pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), generationParameters(), FactPassage, GenerationContext, OllamaClient (+4 more)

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

### Community 20 - "@playwright/test"
Cohesion: 0.13
Nodes (3): @playwright/test@1.65.0, @playwright/test, ensureDocumentTypes()

### Community 21 - "postgres-document-types.ts"
Cohesion: 0.10
Nodes (9): DocumentTypesController, DocumentTypeRepository, DocumentTypesService, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view() (+1 more)

### Community 22 - "documents.controller.ts"
Cohesion: 0.08
Nodes (13): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, searchSchema (+5 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.09
Nodes (17): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), rule (+9 more)

### Community 25 - "app.ts"
Cohesion: 0.22
Nodes (8): workspaceTabs, HlmButton, Icon, IconName, icons, StudioToaster, @angular/common, @spartan-ng/brain

### Community 26 - "classrooms.ts"
Cohesion: 0.15
Nodes (12): updateSchema, enqueueSchema, editSchema, uploadSchema, SourceWorker, noteSchema, geminiSetup, sampleSchema (+4 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "ollama-generator.ts"
Cohesion: 0.10
Nodes (20): ModelAssessment, modelAssessmentSchema, ModelQuestion, DemoGenerator, ecosystem, localization, addUsage(), DraftReview (+12 more)

### Community 30 - "workspace-store.ts"
Cohesion: 0.15
Nodes (9): ApiError, RequestOptions, StudioApi, DocumentTypesStore, Copy, ReviewMode, isActive(), summarizeJob() (+1 more)

### Community 31 - "configured-gemini.ts"
Cohesion: 0.14
Nodes (4): StudioController, StudioGemini, StudioModels, 5. Finish composition and enforce dependencies

### Community 32 - "generation.module.ts"
Cohesion: 0.26
Nodes (7): StudioConfigModule, StudioConfig, GenerationModule, ConfiguredGemini, GENERATOR, ProvidersModule, VECTOR_INDEX

### Community 39 - "Job"
Cohesion: 0.15
Nodes (4): GenerationJobs, briefLimits(), GenerationObserver, Job

### Community 40 - "documents-page.ts"
Cohesion: 0.17
Nodes (13): initializeLocale(), interfaceLocale, rememberLocale(), requested, formatTimestamp(), HlmTableImports, designCopy, EmptyState (+5 more)

### Community 42 - "Settings"
Cohesion: 0.24
Nodes (7): ExportData, GenerationInput, GenerationJob, encode(), Side, Assessment, Settings

### Community 43 - "generation.service.ts"
Cohesion: 0.26
Nodes (5): PROMPT_VERSION, Generator, CloudReview, VectorIndex, Target dependencies

### Community 44 - "SourcesService"
Cohesion: 0.15
Nodes (3): ApplicationError, SourceCommandStorage, SourcesService

### Community 46 - "ClassMaterialInput"
Cohesion: 0.24
Nodes (3): Upload, PendingFile, ClassMaterialInput

### Community 47 - "Classroom Studio engineering guide"
Cohesion: 0.14
Nodes (12): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+4 more)

### Community 48 - "PostgresGenerationJobs"
Cohesion: 0.19
Nodes (3): JobClaim, jobFromRow(), PostgresGenerationJobs

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 51 - "classrooms.ts"
Cohesion: 0.07
Nodes (18): archiveSchema, SourceProcessor, ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage, SourceToCopy, SourceTransactions (+10 more)

### Community 53 - "ref_node_path"
Cohesion: 0.20
Nodes (9): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+1 more)

### Community 55 - "StudioDocument"
Cohesion: 0.17
Nodes (5): DocumentChanges, DocumentChangeStore, selectSources(), StudioDocument, Working

### Community 57 - "SourceWorker"
Cohesion: 0.13
Nodes (3): ClassLibrary, ClassLibraryController, LibraryClassrooms

### Community 58 - "QdrantIndex"
Cohesion: 0.13
Nodes (15): ProviderError, defaultSampling, ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo, localRequest() (+7 more)

### Community 59 - "documents.service.ts"
Cohesion: 0.16
Nodes (9): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, DocumentSearch, DocumentWorkspace, ClassDocumentSelection, ClassLibrary, DocumentContextInput (+1 more)

### Community 60 - "sources.service.ts"
Cohesion: 0.26
Nodes (11): extractText(), MAX_TEXT, readEntry(), readZip(), wordText(), run(), MAX_UPLOAD, normalize() (+3 more)

### Community 63 - "sources.module.ts"
Cohesion: 0.19
Nodes (6): ClassroomsModule, DocumentTypesModule, DocumentsModule, ExportsModule, PersistenceModule, SourcesModule

### Community 64 - "DocumentType"
Cohesion: 0.12
Nodes (9): DocumentTypesManager, briefSchema, kinds, topicTextLimit, DocumentContext, DocumentType, documentTypeInputSchema, DocumentTypeSnapshot (+1 more)

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - "studio-telemetry.ts"
Cohesion: 0.12
Nodes (16): generationObserver, generationTracer, logger, severity, requestLogger, requestTracer, sdkLogger, createTracer() (+8 more)

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "smoke-ollama.mjs"
Cohesion: 0.10
Nodes (14): logger, migrationDirectory, extractFile(), pg@^8.23.1, pg, api, directory, client (+6 more)

### Community 69 - "GenerationWorker"
Cohesion: 0.13
Nodes (6): Responsibilities and dependencies, GenerationService, GenerationWorker, BackgroundQueue, LocalSourceFiles, 3. Separate classroom, source, and retrieval responsibilities

### Community 73 - "PostgresClassrooms"
Cohesion: 0.13
Nodes (6): ClassroomRow, classroomView(), LessonRow, lessonView(), PostgresClassrooms, LessonInput

### Community 74 - "classrooms-page.ts"
Cohesion: 0.14
Nodes (11): ClassDocuments, ClassroomsApi, emptyClass, example, Form, TeacherDialog, Brief, ClassroomDetail (+3 more)

### Community 76 - "src/index.ts"
Cohesion: 0.15
Nodes (12): Section, evidenceFor(), HlmSheet, evidenceSchema, GenerationReview, JobStage, JobSummary, modes (+4 more)

### Community 80 - "ApplicationErrorFilter"
Cohesion: 0.29
Nodes (3): ApplicationErrorFilter, statusByKind, @nestjs/core

### Community 83 - "assessment-validation.ts"
Cohesion: 0.27
Nodes (15): copiesTeacherGuidance(), draftIssue(), InvalidAssessmentError, subjectGroup(), subjectLabels, validateAssessment(), comparable(), examQuestionCheck() (+7 more)

### Community 84 - "postgres-sources.ts"
Cohesion: 0.15
Nodes (12): JobRow, migrationFiles(), Chunk, SourceRow, 0. Establish the baseline, 1. Pilot with document types, 2. Establish the document and export boundary, 4. Separate the generation workflow from its worker and adapters (+4 more)

### Community 85 - "classrooms.service.ts"
Cohesion: 0.25
Nodes (5): PositionedTopic, Classroom, ClassTopic, documentKind(), uuid

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 489 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `.publish`, `GenerationWorker`, `.open`, `Job`, `assessment-editor.ts`, `documents-page.ts`, `classrooms-page.ts`, `Revision`, `src/index.ts`, `Settings`, `WorkspaceAutosave`, `Source`, `StudioDocument`, `app.ts`, `workspace-store.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `postgres-documents.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1310344827586207 - nodes in this community are weakly interconnected._
- **Why does `ApplicationError` connect `SourcesService` to `postgres-documents.ts`, `Settings`, `generation.service.ts`, `ollama-generator.ts`, `ClassMaterialInput`, `ApplicationErrorFilter`, `PostgresDatabase`, `postgres-sources.ts`, `postgres-document-types.ts`, `classrooms.service.ts`, `StudioDocument`, `documents.service.ts`, `sources.service.ts`, `ClassroomRepository`, `configured-gemini.ts`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05851063829787234 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `generation-requests.ts`, `DocumentsController`, `classrooms.ts`, `postgres-document-types.ts`, `documents.controller.ts`, `assessment-export.ts`, `SourceWorker`, `classrooms.ts`, `SourcesController`, `configured-gemini.ts`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `Documented Teacher Workflow` be split into smaller, more focused modules?**
  _Cohesion score 0.09247311827956989 - nodes in this community are weakly interconnected._