# Graph Report - classroom-studio  (2026-12-22)

## Corpus Check
- 199 files · ~118,120 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 9, (none) 6, .example 1)

## Summary
- 1938 nodes · 5020 edges · 94 communities (53 shown, 41 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 318 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4c952422`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Execution sequence
- GenerationWorker
- PostgresClassrooms
- devDependencies
- DataTable
- Documented Teacher Workflow
- sources.service.ts
- source-storage.ts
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
- postgres-documents.ts
- postgres
- assessment-export.ts
- classrooms.ts
- app.module.ts
- scripts Configuration
- compiler Options
- Generator
- PostgresDatabase
- workspace-store.ts
- @nestjs/common
- AssessmentEditor
- .enqueue
- ollama-adapters.test.mjs
- SourcesController
- AuditPage
- check
- .fail
- documents.controller.ts
- StudioStore
- src/index.ts
- SourcesService
- WorkspaceStore
- postgres-document-types.ts
- smoke-ollama.mjs
- brief.ts
- ClassMaterialInput
- studio-backup.mjs
- retrieval.ts
- .run
- ref_node_path
- CreateDocument
- DocumentContextInput
- ClassroomsPage
- DocumentTypesService
- documents.service.ts
- SimplerWording
- Source
- ClassLibraryPanel
- qdrant-index.ts
- assessment-draft-request.ts
- DocumentTypesController
- .prettierrc.json
- postgres-audit-records.ts
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- Revision
- LessonInput
- StudioModels
- DocumentWorkspace
- postgres-database.ts
- AssessmentBrief
- local-source-files.ts
- WorkspaceAutosave
- ClassroomsApi
- GenerationAudit
- ApplicationError
- DocumentPage
- .open
- now
- ref_node_crypto
- http/application-error.ts
- BackgroundQueue
- exports.controller.ts
- StudioTelemetry
- SourceMaterials
- DocumentTypesStore
- api/src/main.ts

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 109 edges
2. `ApplicationError` - 60 edges
3. `Job` - 43 edges
4. `ui()` - 42 edges
5. `@angular/core` - 40 edges
6. `check()` - 39 edges
7. `AssessmentEditor` - 38 edges
8. `Settings` - 36 edges
9. `StudioStore` - 35 edges
10. `ClassroomsPage` - 32 edges

## Surprising Connections (you probably didn't know these)
- `Review findings` --references--> `ProviderError`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/application-error.ts
- `Review findings` --references--> `ClassroomsService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/classrooms/classrooms.service.ts
- `Review findings` --references--> `DocumentTypesService`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/document-types/document-types.service.ts
- `Review findings` --references--> `DocumentsController`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/documents/documents.controller.ts
- `Review findings` --references--> `ExportsController`  [INFERRED]
  docs/backend-clean-architecture-plan.md → apps/api/src/exports/exports.controller.ts

## Import Cycles
- None detected.

## Communities (94 total, 41 thin omitted)

### Community 0 - "Execution sequence"
Cohesion: 0.18
Nodes (9): JobRow, 1. Pilot with document types, 2. Establish the document and export boundary, 4. Separate the generation workflow from its worker and adapters, Backend Clean Architecture execution plan, Baseline observed during the review, Execution sequence, Target dependencies (+1 more)

### Community 3 - "PostgresClassrooms"
Cohesion: 0.10
Nodes (3): classroomView(), lessonView(), PostgresClassrooms

### Community 4 - "devDependencies"
Cohesion: 0.06
Nodes (46): devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, eslint@10.14.0, nx@24.0.5 (+38 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "sources.service.ts"
Cohesion: 0.16
Nodes (14): uploadSchema, extractText(), MAX_TEXT, readEntry(), readZip(), wordText(), run(), MAX_UPLOAD (+6 more)

### Community 8 - "source-storage.ts"
Cohesion: 0.14
Nodes (8): SourceProcessor, ExtractedText, PendingSource, SourceFiles, SourceProcessingStorage, SourceTransactions, LibraryMaterial, ClassMaterial

### Community 10 - "dependencies Configuration"
Cohesion: 0.06
Nodes (31): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+23 more)

### Community 11 - "hlm.ts"
Cohesion: 0.10
Nodes (27): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+19 more)

### Community 13 - "studio-telemetry.ts"
Cohesion: 0.13
Nodes (15): generationObserver, generationTracer, logger, requestLogger, requestTracer, sdkLogger, createTracer(), express@^5.1.0 (+7 more)

### Community 14 - "Job"
Cohesion: 0.08
Nodes (11): GenerationInput, GenerationJob, GenerationJobs, JobClaim, briefLimits(), GenerationObserver, GenerationService, jobFromRow() (+3 more)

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

### Community 22 - "postgres-documents.ts"
Cohesion: 0.14
Nodes (10): ContextRow, contextView(), DocumentRow, PostgresDocuments, RevisionRow, decode(), encode(), documentKind() (+2 more)

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "assessment-export.ts"
Cohesion: 0.12
Nodes (14): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), rule (+6 more)

### Community 25 - "classrooms.ts"
Cohesion: 0.16
Nodes (15): classChanges, ClassChat, demoChanges(), isClassRequest(), missingFields(), archiveSchema, ClassChatReply, ClassChatRequest (+7 more)

### Community 26 - "app.module.ts"
Cohesion: 0.17
Nodes (11): ClassroomsModule, StudioConfigModule, StudioConfig, DocumentsModule, GenerationModule, PersistenceModule, ConfiguredGemini, GENERATOR (+3 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "Generator"
Cohesion: 0.09
Nodes (35): assessmentDraftInstructions, assessmentRevisionInstructions, ModelAssessment, modelAssessmentSchema, ModelQuestion, replacementQuestionSchema, copiesTeacherGuidance(), InvalidAssessmentError (+27 more)

### Community 31 - "workspace-store.ts"
Cohesion: 0.05
Nodes (72): App, initializeLocale(), interfaceLocale, rememberLocale(), requested, labels, ui(), Notifications (+64 more)

### Community 32 - "@nestjs/common"
Cohesion: 0.19
Nodes (9): updateSchema, DocumentTypesModule, enqueueSchema, editSchema, geminiSetup, sampleSchema, generationSchema, @nestjs/common (+1 more)

### Community 33 - "AssessmentEditor"
Cohesion: 0.07
Nodes (4): AssessmentEditor, Question, ReadinessIssue, RubricRow

### Community 37 - "AuditPage"
Cohesion: 0.09
Nodes (4): AuditRow, AuditDetailSheet, AuditPage, AuditRecord

### Community 40 - "documents.controller.ts"
Cohesion: 0.17
Nodes (11): commitSchema, createSchema, duplicateSchema, fileSchema, logger, renameSchema, restoreSchema, searchSchema (+3 more)

### Community 42 - "StudioStore"
Cohesion: 0.19
Nodes (6): ClassroomRow, migrationFiles(), StudioStore, 0. Establish the baseline, Classroom, uuid

### Community 43 - "src/index.ts"
Cohesion: 0.11
Nodes (16): generationPromptVersion(), GenerationRequests, statusByKind, selectSources(), defaultInclusions, evidenceSchema, GenerationReview, inclusionsSchema (+8 more)

### Community 44 - "SourcesService"
Cohesion: 0.12
Nodes (6): ApplicationError, SourceCommandStorage, Upload, SourcesService, PendingFile, ClassMaterialInput

### Community 45 - "WorkspaceStore"
Cohesion: 0.08
Nodes (3): WorkspaceStore, isActive(), JobSummary

### Community 46 - "postgres-document-types.ts"
Cohesion: 0.25
Nodes (7): DocumentTypeRepository, DocumentTypeUpdate, duplicateTitle(), PostgresDocumentTypes, Row, view(), DocumentTypeInput

### Community 47 - "smoke-ollama.mjs"
Cohesion: 0.18
Nodes (9): api, directory, client, port, server, withStore(), teardown(), dropTestSchema() (+1 more)

### Community 48 - "brief.ts"
Cohesion: 0.24
Nodes (7): briefSchema, kinds, topicTextLimit, DocumentContext, documentTypeInputSchema, DocumentTypeSnapshot, documentTypeSnapshotSchema

### Community 49 - "ClassMaterialInput"
Cohesion: 0.13
Nodes (4): ClassLibrary, ClassLibraryController, LibraryClassrooms, ClassLibrary

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 51 - "retrieval.ts"
Cohesion: 0.11
Nodes (28): comparable(), examQuestionCheck(), factPassages(), isExamReference(), mapDistances(), phrases(), questionSections(), referenceMapDistances() (+20 more)

### Community 53 - "ref_node_path"
Cohesion: 0.18
Nodes (9): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+1 more)

### Community 55 - "DocumentContextInput"
Cohesion: 0.05
Nodes (25): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Responsibilities and dependencies, Testing and quality gates, Working in this repository, DocumentChanges (+17 more)

### Community 56 - "ClassroomsPage"
Cohesion: 0.07
Nodes (3): ClassroomsPage, DocumentsPage, DocumentSummary

### Community 58 - "documents.service.ts"
Cohesion: 0.11
Nodes (21): ProviderError, CreateDocumentInput, canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, ChatRequest (+13 more)

### Community 60 - "Source"
Cohesion: 0.27
Nodes (7): Chunk, SourceRow, SourceToCopy, Review findings, roles, Source, SourceStatus

### Community 61 - "ClassLibraryPanel"
Cohesion: 0.16
Nodes (3): PositionedTopic, ClassLibraryPanel, ClassTopic

### Community 62 - "qdrant-index.ts"
Cohesion: 0.23
Nodes (6): countResponse, embeddingResponse, hitsResponse, QdrantIndex, Hit, Passage

### Community 63 - "assessment-draft-request.ts"
Cohesion: 0.19
Nodes (17): assessmentDraftRequest(), formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount(), abiturTaskSlots() (+9 more)

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 66 - "postgres-audit-records.ts"
Cohesion: 0.11
Nodes (14): AuditController, AuditModule, AuditRecords, AuditService, AuditResult, orderBy, PostgresAuditRecords, AuditPage (+6 more)

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 74 - "postgres-database.ts"
Cohesion: 0.33
Nodes (4): logger, migrationDirectory, pg@^8.23.1, pg

### Community 80 - "ApplicationError"
Cohesion: 0.12
Nodes (3): ClassroomRepository, ClassroomsService, ClassroomInput

### Community 85 - "ref_node_crypto"
Cohesion: 0.15
Nodes (13): docx, client, start(), terminalJob(), apiClient(), json(), send(), pdf() (+5 more)

### Community 88 - "exports.controller.ts"
Cohesion: 0.24
Nodes (5): ExportDocument, copySchema, ExportsController, formatSchema, ExportsModule

### Community 96 - "api/src/main.ts"
Cohesion: 0.12
Nodes (16): AppModule, localOnly(), bootstrap(), logger, logger, watchParentProcess(), logger, retryDelays (+8 more)

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 536 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **41 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `.publish`, `.flush`, `Revision`, `.fail`, `WorkspaceAutosave`, `Job`, `.open`, `postgres-documents.ts`, `DocumentContextInput`, `documents.service.ts`, `Source`, `workspace-store.ts`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `PostgresClassrooms` be split into smaller, more focused modules?**
  _Cohesion score 0.1038961038961039 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `@nestjs/common`, `DocumentTypesController`, `postgres-audit-records.ts`, `SourcesController`, `sources.service.ts`, `documents.controller.ts`, `DocumentsController`, `StudioController`, `ClassMaterialInput`, `.enqueue`, `exports.controller.ts`, `classrooms.ts`, `assessment-export.ts`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.05851063829787234 - nodes in this community are weakly interconnected._
- **Why does `@angular/core` connect `workspace-store.ts` to `dependencies Configuration`, `hlm.ts`, `devDependencies`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `Documented Teacher Workflow` be split into smaller, more focused modules?**
  _Cohesion score 0.09247311827956989 - nodes in this community are weakly interconnected._