# Graph Report - classroom-studio  (2026-12-21)

## Corpus Check
- 188 files · ~104,529 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 9, (none) 6, .example 1)

## Summary
- 1812 nodes · 4673 edges · 95 communities (61 shown, 34 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 312 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6e44fc09`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StudioStore
- assessment-validation.ts
- PostgresDocuments
- documents.service.ts
- package.json
- DataTable
- Documented Teacher Workflow
- api/src/main.ts
- assessment-editor.ts
- StudioController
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
- Settings
- postgres
- assessment-export.ts
- app.ts
- documents.controller.ts
- scripts Configuration
- compiler Options
- ollama-generator.ts
- Notifications
- sources.service.ts
- app.module.ts
- AssessmentEditor
- generation-requests.ts
- ollama-adapters.test.mjs
- SourcesController
- classrooms.ts
- PostgresClassrooms
- Job
- workspace-store.ts
- SourceWorker
- http/application-error.ts
- SourcesService
- WorkspaceStore
- classrooms-page.ts
- Classroom Studio engineering guide
- Settings
- SourceMaterials
- studio-backup.mjs
- classrooms.ts
- .run
- ref_node_path
- CreateDocument
- DocumentContextInput
- ClassroomsPage
- postgres-database.ts
- ProviderError
- SimplerWording
- sources.service.ts
- ClassLibraryPanel
- DocumentsController
- postgres-documents.ts
- .prettierrc.json
- studio-telemetry.ts
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- ref_node_crypto
- src/index.ts
- ClassroomRepository
- document-types-manager.ts
- SourceCommandStorage
- check
- .change
- smoke-ollama.mjs
- ClassroomsService
- Revision
- Source
- .open
- PostgresDatabase
- Responsibilities and dependencies
- assessment-validation.ts
- ClassroomInput
- GenerationAudit
- StudioTelemetry
- AssessmentBrief
- Review findings
- engines

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 107 edges
2. `ApplicationError` - 59 edges
3. `Job` - 43 edges
4. `check()` - 37 edges
5. `@angular/core` - 37 edges
6. `Settings` - 36 edges
7. `ui()` - 35 edges
8. `StudioStore` - 31 edges
9. `Assessment` - 31 edges
10. `PostgresDocuments` - 30 edges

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

## Communities (95 total, 34 thin omitted)

### Community 0 - "StudioStore"
Cohesion: 0.24
Nodes (3): migrationFiles(), StudioStore, 0. Establish the baseline

### Community 1 - "assessment-validation.ts"
Cohesion: 0.24
Nodes (15): assessmentDraftInstructions, assessmentDraftRequest(), assessmentRevisionInstructions, formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder() (+7 more)

### Community 2 - "PostgresDocuments"
Cohesion: 0.20
Nodes (4): contextView(), PostgresDocuments, decode(), DocumentActivity

### Community 3 - "documents.service.ts"
Cohesion: 0.19
Nodes (7): CreateDocumentInput, DocumentClassrooms, DocumentMaterials, ClassDocumentSelection, DocumentPage, DocumentSearch, initialSettings()

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (44): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, eslint@10.14.0, nx@24.0.5 (+36 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "api/src/main.ts"
Cohesion: 0.13
Nodes (13): AppModule, localOnly(), bootstrap(), logger, logger, watchParentProcess(), logger, retryDelays (+5 more)

### Community 8 - "assessment-editor.ts"
Cohesion: 0.24
Nodes (11): GenerationControls, HlmBadge, HlmCard, HlmCheckbox, HlmField, HlmInput, HlmNativeSelect, HlmRadio (+3 more)

### Community 10 - "dependencies Configuration"
Cohesion: 0.07
Nodes (29): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+21 more)

### Community 11 - "hlm.ts"
Cohesion: 0.10
Nodes (27): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+19 more)

### Community 12 - "ui"
Cohesion: 0.09
Nodes (12): App, labels, ui(), ApiError, RequestOptions, StudioApi, compare(), fields (+4 more)

### Community 13 - "retrieval.ts"
Cohesion: 0.13
Nodes (20): factPassages(), isExamReference(), GenerationSource, GenerationSourceReader, prepareGenerationSources(), SourceRequest, closeText(), cosine() (+12 more)

### Community 14 - "ollama-generator.ts"
Cohesion: 0.13
Nodes (18): removeCopiedInstructions(), pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), simplerWordingInstructions, simplerWordingSchema, simplifyWording(), wordingInput() (+10 more)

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
Cohesion: 0.05
Nodes (17): DocumentTypesController, DocumentTypeRepository, DocumentTypesService, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view() (+9 more)

### Community 22 - "Settings"
Cohesion: 0.15
Nodes (8): DocumentChangeStore, ExportData, Side, Assessment, readinessIssues(), Settings, StudioDocument, Working

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.09
Nodes (17): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), rule (+9 more)

### Community 25 - "app.ts"
Cohesion: 0.11
Nodes (15): initializeLocale(), interfaceLocale, rememberLocale(), requested, ClassDocuments, DocumentWorkspace, formatTimestamp(), designCopy (+7 more)

### Community 26 - "documents.controller.ts"
Cohesion: 0.10
Nodes (25): updateSchema, commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema (+17 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "ollama-generator.ts"
Cohesion: 0.13
Nodes (16): ModelAssessment, modelAssessmentSchema, ModelQuestion, DemoGenerator, ecosystem, localization, demoWording(), Generator (+8 more)

### Community 31 - "sources.service.ts"
Cohesion: 0.13
Nodes (5): ClassLibrary, ClassLibraryController, LibraryClassrooms, Upload, ClassLibrary

### Community 32 - "app.module.ts"
Cohesion: 0.16
Nodes (10): StudioConfigModule, StudioConfig, GenerationModule, CloudReview, ConfiguredGemini, GENERATOR, ProvidersModule, VECTOR_INDEX (+2 more)

### Community 33 - "AssessmentEditor"
Cohesion: 0.09
Nodes (3): AssessmentEditor, Question, ReadinessIssue

### Community 34 - "generation-requests.ts"
Cohesion: 0.06
Nodes (13): GenerationController, GenerationWorker, JobRow, BackgroundQueue, 1. Pilot with document types, 2. Establish the document and export boundary, 3. Separate classroom, source, and retrieval responsibilities, 4. Separate the generation workflow from its worker and adapters (+5 more)

### Community 37 - "classrooms.ts"
Cohesion: 0.15
Nodes (14): classChanges, ClassChat, demoChanges(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest, classChatSchema (+6 more)

### Community 38 - "PostgresClassrooms"
Cohesion: 0.12
Nodes (6): ClassroomRow, classroomView(), LessonRow, lessonView(), PostgresClassrooms, now()

### Community 39 - "Job"
Cohesion: 0.15
Nodes (5): GenerationJob, GenerationJobs, GenerationObserver, GenerationService, Job

### Community 40 - "workspace-store.ts"
Cohesion: 0.29
Nodes (4): DocumentTypesStore, Copy, ReviewMode, workspaceTabs

### Community 43 - "http/application-error.ts"
Cohesion: 0.29
Nodes (3): ApplicationErrorFilter, statusByKind, @nestjs/core

### Community 45 - "WorkspaceStore"
Cohesion: 0.07
Nodes (3): WorkspaceStore, isActive(), JobSummary

### Community 46 - "classrooms-page.ts"
Cohesion: 0.10
Nodes (17): ClassroomsApi, emptyClass, example, Form, RemoteTablePage, SortDirection, TableColumn, TableMenuAction (+9 more)

### Community 47 - "Classroom Studio engineering guide"
Cohesion: 0.14
Nodes (12): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+4 more)

### Community 48 - "Settings"
Cohesion: 0.17
Nodes (5): GenerationInput, JobClaim, jobFromRow(), PostgresGenerationJobs, encode()

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 51 - "classrooms.ts"
Cohesion: 0.14
Nodes (8): SourceProcessor, ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage, SourceToCopy, SourceTransactions, LibraryMaterial

### Community 53 - "ref_node_path"
Cohesion: 0.18
Nodes (9): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+1 more)

### Community 55 - "DocumentContextInput"
Cohesion: 0.14
Nodes (4): DocumentChanges, DocumentsService, DocumentWorkspace, DocumentContextInput

### Community 56 - "ClassroomsPage"
Cohesion: 0.07
Nodes (3): ClassroomsPage, DocumentsPage, DocumentSummary

### Community 57 - "postgres-database.ts"
Cohesion: 0.33
Nodes (4): logger, migrationDirectory, pg@^8.23.1, pg

### Community 58 - "ProviderError"
Cohesion: 0.11
Nodes (19): ProviderError, canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, ChatRequest, chatResponse (+11 more)

### Community 60 - "sources.service.ts"
Cohesion: 0.26
Nodes (11): extractText(), MAX_TEXT, readEntry(), readZip(), wordText(), run(), MAX_UPLOAD, normalize() (+3 more)

### Community 61 - "ClassLibraryPanel"
Cohesion: 0.13
Nodes (5): PositionedTopic, ClassLibraryPanel, PendingFile, ClassMaterialInput, ClassTopic

### Community 63 - "postgres-documents.ts"
Cohesion: 0.13
Nodes (11): ClassroomsModule, DocumentTypesModule, DocumentsModule, ExportsModule, PersistenceModule, ContextRow, DocumentRow, RevisionRow (+3 more)

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - "studio-telemetry.ts"
Cohesion: 0.13
Nodes (15): generationObserver, generationTracer, logger, severity, requestLogger, requestTracer, sdkLogger, createTracer() (+7 more)

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "ref_node_crypto"
Cohesion: 0.21
Nodes (11): client, start(), terminalJob(), apiClient(), json(), send(), pdf(), readZip() (+3 more)

### Community 69 - "src/index.ts"
Cohesion: 0.14
Nodes (12): defaultSampling, PROMPT_VERSION, GenerationRequests, selectSources(), evidenceSchema, GenerationReview, JobStage, modes (+4 more)

### Community 71 - "document-types-manager.ts"
Cohesion: 0.21
Nodes (12): Section, evidenceFor(), HlmButton, HlmSheet, Icon, icons, TeacherDialog, totalPoints() (+4 more)

### Community 76 - "smoke-ollama.mjs"
Cohesion: 0.17
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 79 - "Source"
Cohesion: 0.18
Nodes (3): RagMode, Source, SourceRole

### Community 82 - "Responsibilities and dependencies"
Cohesion: 0.29
Nodes (3): Responsibilities and dependencies, extractFile(), LocalSourceFiles

### Community 83 - "assessment-validation.ts"
Cohesion: 0.30
Nodes (14): copiesTeacherGuidance(), draftIssue(), InvalidAssessmentError, subjectGroup(), subjectLabels, validateAssessment(), comparable(), examQuestionCheck() (+6 more)

### Community 92 - "Review findings"
Cohesion: 0.67
Nodes (3): Chunk, SourceRow, Review findings

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 506 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **34 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `.publish`, `assessment-validation.ts`, `document-types-manager.ts`, `assessment-editor.ts`, `workspace-store.ts`, `Job`, `.change`, `classrooms-page.ts`, `Source`, `.open`, `Revision`, `Responsibilities and dependencies`, `Settings`, `app.ts`, `.restore`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06183574879227053 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `document-types-manager.ts` to `package.json`, `assessment-editor.ts`, `workspace-store.ts`, `dependencies Configuration`, `hlm.ts`, `ui`, `classrooms-page.ts`, `app.ts`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `Documented Teacher Workflow` be split into smaller, more focused modules?**
  _Cohesion score 0.09247311827956989 - nodes in this community are weakly interconnected._
- **Why does `ApplicationError` connect `SourcesService` to `app.module.ts`, `PostgresDocuments`, `documents.service.ts`, `classrooms.ts`, `ClassroomRepository`, `src/index.ts`, `SourceCommandStorage`, `StudioController`, `http/application-error.ts`, `ClassroomsService`, `Settings`, `PostgresDatabase`, `postgres-document-types.ts`, `Settings`, `DocumentContextInput`, `sources.service.ts`, `postgres-documents.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `api/src/main.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13450292397660818 - nodes in this community are weakly interconnected._