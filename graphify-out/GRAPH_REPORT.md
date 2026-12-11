# Graph Report - classroom-studio  (2026-12-11)

## Corpus Check
- 144 files · ~82,955 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 5, .example 1, .css 1)

## Summary
- 1308 nodes · 3258 edges · 64 communities (50 shown, 14 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 172 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9b43b98a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StudioStore
- assessment-validation.ts
- classrooms-page.ts
- WorkspaceStore
- package.json Configuration
- api.test.mjs
- Documented Teacher Workflow
- api/src/main.ts
- assessment-editor.ts
- check
- dependencies Configuration
- sources.service.ts
- Assessment Configuration
- retrieval.ts
- extract-text.ts
- compiler Options
- verify Configuration
- DocumentFiling
- web/tsconfig.json Configuration
- nx.json Configuration
- @playwright/test
- generation-quality.test.mjs
- ClassroomsPage
- postgres
- exports.controller.ts
- document-workspace.ts
- index.ts
- scripts Configuration
- compiler Options
- ollama-generator.ts
- documents-page.ts
- generation.service.ts
- @nestjs/common
- AssessmentEditor
- .enqueue
- ollama-adapters.test.mjs
- ClassLibraryPanel
- Notifications
- DocumentsPage
- exports.controller.ts
- SourcesController
- background-queues.test.mjs
- ClassroomsService
- ProviderError
- .run
- studio-store.ts
- ollama-generator.ts
- Classroom Studio engineering guide
- .run
- GenerationControls
- studio-backup.mjs
- assessment-draft-request.ts
- StudioToaster
- ref_node_path
- CreateDocument
- documents.controller.ts
- QdrantIndex
- SourceMaterials
- GenerationAudit
- gemini-client.ts
- .prettierrc.json
- DocumentWorkspace
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- smoke-ollama.mjs

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 104 edges
2. `StudioStore` - 53 edges
3. `check()` - 35 edges
4. `SourcesService` - 32 edges
5. `ui()` - 32 edges
6. `@angular/core` - 28 edges
7. `@nestjs/common` - 27 edges
8. `ClassroomsService` - 25 edges
9. `AssessmentEditor` - 24 edges
10. `Job` - 24 edges

## Surprising Connections (you probably didn't know these)
- `Responsibilities and dependencies` --references--> `GenerationService`  [INFERRED]
  AGENTS.md → apps/api/src/generation/generation.service.ts
- `Responsibilities and dependencies` --references--> `WorkspaceAutosave`  [INFERRED]
  AGENTS.md → apps/web/src/app/features/workspace/workspace-autosave.ts
- `Responsibilities and dependencies` --references--> `WorkspaceStore`  [INFERRED]
  AGENTS.md → apps/web/src/app/features/workspace/workspace-store.ts
- `Responsibilities and dependencies` --references--> `StudioStore`  [INFERRED]
  AGENTS.md → apps/api/src/persistence/studio-store.ts
- `RevisionRow` --references--> `Revision`  [EXTRACTED]
  apps/api/src/persistence/studio-store.ts → libs/contracts/src/index.ts

## Import Cycles
- None detected.

## Communities (64 total, 14 thin omitted)

### Community 0 - "StudioStore"
Cohesion: 0.11
Nodes (5): Responsibilities and dependencies, contextView(), decode(), migrationFiles(), StudioStore

### Community 1 - "assessment-validation.ts"
Cohesion: 0.27
Nodes (15): copiesTeacherGuidance(), draftIssue(), removeCopiedInstructions(), subjectGroup(), subjectLabels, validateAssessment(), comparable(), examQuestionCheck() (+7 more)

### Community 2 - "classrooms-page.ts"
Cohesion: 0.19
Nodes (14): ClassDocuments, emptyClass, example, Form, Icon, TeacherDialog, Brief, ClassroomDetail (+6 more)

### Community 3 - "WorkspaceStore"
Cohesion: 0.05
Nodes (6): VersionHistory, WorkspaceAutosave, WorkspaceStore, Tab, Revision, Source

### Community 4 - "package.json Configuration"
Cohesion: 0.06
Nodes (48): pg@^8.23.1, devDependencies, @angular/build@22.2.6, @angular/compiler-cli@22.2.5, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, eslint@10.14.0 (+40 more)

### Community 5 - "api.test.mjs"
Cohesion: 0.21
Nodes (11): client, start(), terminalJob(), apiClient(), json(), send(), pdf(), readZip() (+3 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "api/src/main.ts"
Cohesion: 0.39
Nodes (4): AppModule, localOnly(), bootstrap(), watchParentProcess()

### Community 8 - "assessment-editor.ts"
Cohesion: 0.36
Nodes (6): DraftReview, Section, evidenceFor(), Assessment, readinessIssues(), totalPoints()

### Community 9 - "check"
Cohesion: 0.09
Nodes (4): ClassroomsController, DocumentsController, check(), StudioController

### Community 10 - "dependencies Configuration"
Cohesion: 0.07
Nodes (30): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+22 more)

### Community 11 - "sources.service.ts"
Cohesion: 0.13
Nodes (19): archiveSchema, updateSchema, Row, enqueueSchema, editSchema, uploadSchema, MAX_UPLOAD, noteSchema (+11 more)

### Community 12 - "Assessment Configuration"
Cohesion: 0.13
Nodes (10): App, labels, ui(), compare(), fields, locate(), Located, orderAmongShared() (+2 more)

### Community 13 - "retrieval.ts"
Cohesion: 0.13
Nodes (23): factPassages(), isExamReference(), prepareGenerationSources(), SourceRequest, Chunk, countResponse, embeddingResponse, hitsResponse (+15 more)

### Community 14 - "extract-text.ts"
Cohesion: 0.16
Nodes (15): extractText(), MAX_CHUNKS, MAX_TEXT, normalize(), readEntry(), readZip(), splitText(), wordText() (+7 more)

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
Cohesion: 0.14
Nodes (3): @playwright/test@1.65.0, @playwright/test, ensureDocumentTypes()

### Community 21 - "generation-quality.test.mjs"
Cohesion: 0.14
Nodes (4): DocumentTypesController, DocumentTypesService, view(), DocumentTypeInput

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "exports.controller.ts"
Cohesion: 0.15
Nodes (12): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), rule (+4 more)

### Community 25 - "document-workspace.ts"
Cohesion: 0.18
Nodes (15): initializeLocale(), interfaceLocale, rememberLocale(), requested, workspaceTabs, formatTimestamp(), IconName, icons (+7 more)

### Community 26 - "index.ts"
Cohesion: 0.07
Nodes (33): AssessmentBrief, Copy, ReviewMode, StudioButton, briefSchema, kinds, topicTextLimit, ClassDocumentSelection (+25 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "ollama-generator.ts"
Cohesion: 0.14
Nodes (19): ModelAssessment, modelAssessmentSchema, ModelQuestion, DemoGenerator, ecosystem, localization, GenerationContext, Generator (+11 more)

### Community 30 - "documents-page.ts"
Cohesion: 0.12
Nodes (6): ApiError, RequestOptions, StudioApi, DocumentTypesManager, DocumentTypesStore, DocumentType

### Community 31 - "generation.service.ts"
Cohesion: 0.17
Nodes (10): StudioConfigModule, StudioConfig, GenerationModule, briefLimits(), retryDelays, GENERATOR, ProvidersModule, VECTOR_INDEX (+2 more)

### Community 32 - "@nestjs/common"
Cohesion: 0.22
Nodes (6): ClassroomsModule, DocumentTypesModule, DocumentsModule, ExportsModule, PersistenceModule, SourcesModule

### Community 33 - "AssessmentEditor"
Cohesion: 0.09
Nodes (4): Input, AssessmentEditor, Question, ReadinessIssue

### Community 36 - "ClassLibraryPanel"
Cohesion: 0.09
Nodes (5): ClassLibraryPanel, PendingFile, ClassroomsApi, ClassMaterialInput, ClassTopic

### Community 39 - "exports.controller.ts"
Cohesion: 0.25
Nodes (5): copySchema, ExportsController, formatSchema, express@^5.1.0, express

### Community 41 - "background-queues.test.mjs"
Cohesion: 0.13
Nodes (4): withStore(), teardown(), dropTestSchema(), postgresFixture()

### Community 42 - "ClassroomsService"
Cohesion: 0.10
Nodes (6): ClassroomsService, classroomView(), lessonView(), ClassLibraryController, Classroom, ClassroomInput

### Community 43 - "ProviderError"
Cohesion: 0.14
Nodes (13): defaultSampling, generationParameters(), PROMPT_VERSION, ChatRequest, chatResponse, installedModels, isRepetitionAbort(), modelInfo (+5 more)

### Community 44 - ".run"
Cohesion: 0.11
Nodes (4): BackgroundQueue, SourceRow, extractFile(), SourcesService

### Community 45 - "studio-store.ts"
Cohesion: 0.15
Nodes (12): ClassroomRow, LessonRow, CreateDocumentInput, DocumentsService, ContextRow, DocumentRow, migrationDirectory, RevisionRow (+4 more)

### Community 46 - "ollama-generator.ts"
Cohesion: 0.39
Nodes (6): assessmentDraftInstructions, assessmentRevisionInstructions, pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), FactPassage

### Community 47 - "Classroom Studio engineering guide"
Cohesion: 0.15
Nodes (11): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+3 more)

### Community 48 - ".run"
Cohesion: 0.25
Nodes (6): GenerationService, encode(), JobRow, now(), StudioDocument, Working

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 51 - "assessment-draft-request.ts"
Cohesion: 0.30
Nodes (12): assessmentDraftRequest(), formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount(), abiturTaskSlots() (+4 more)

### Community 53 - "ref_node_path"
Cohesion: 0.20
Nodes (9): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+1 more)

### Community 55 - "documents.controller.ts"
Cohesion: 0.17
Nodes (11): commitSchema, createSchema, duplicateSchema, fileSchema, renameSchema, restoreSchema, searchSchema, documentContextInputSchema (+3 more)

### Community 63 - "gemini-client.ts"
Cohesion: 0.38
Nodes (6): canReviewWithGemini(), modelEndpoint(), responseSchema, reviewWithGemini(), { $schema: _dialect, ...geminiResponseSchema }, reviewOutputSchema

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

### Community 68 - "smoke-ollama.mjs"
Cohesion: 0.16
Nodes (5): api, directory, client, port, server

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 413 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `StudioStore`, `classrooms-page.ts`, `assessment-editor.ts`, `Assessment Configuration`, `studio-store.ts`, `.run`, `document-workspace.ts`, `index.ts`, `ollama-generator.ts`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `StudioStore` be split into smaller, more focused modules?**
  _Cohesion score 0.10795454545454546 - nodes in this community are weakly interconnected._
- **Why does `StudioStore` connect `StudioStore` to `@nestjs/common`, `exports.controller.ts`, `ClassroomsService`, `sources.service.ts`, `.run`, `studio-store.ts`, `retrieval.ts`, `.run`, `generation-quality.test.mjs`, `documents.controller.ts`, `generation.service.ts`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.053019145802650956 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `.enqueue`, `exports.controller.ts`, `SourcesController`, `ClassroomsService`, `sources.service.ts`, `generation-quality.test.mjs`, `documents.controller.ts`, `exports.controller.ts`, `generation.service.ts`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `package.json Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.05551020408163265 - nodes in this community are weakly interconnected._