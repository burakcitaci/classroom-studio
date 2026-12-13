# Graph Report - classroom-studio  (2026-12-13)

## Corpus Check
- 150 files · ~85,567 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 6, .css 4, .example 1)

## Summary
- 1357 nodes · 3456 edges · 62 communities (43 shown, 19 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 173 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `86be6050`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StudioStore
- assessment-validation.ts
- GenerationControls
- WorkspaceStore
- package.json Configuration
- api.test.mjs
- Documented Teacher Workflow
- api/src/main.ts
- assessment-editor.ts
- check
- dependencies Configuration
- hlm.ts
- App
- retrieval.ts
- ollama-generator.ts
- compiler Options
- verify Configuration
- DocumentFiling
- web/tsconfig.json Configuration
- nx.json Configuration
- @playwright/test
- generation-quality.test.mjs
- SourcesController
- postgres
- exports.controller.ts
- app.ts
- index.ts
- scripts Configuration
- compiler Options
- ollama-generator.ts
- documents-page.ts
- StudioController
- sources.service.ts
- AssessmentEditor
- .enqueue
- ollama-adapters.test.mjs
- ClassLibraryPanel
- Notifications
- DocumentsPage
- Job
- document-types.service.ts
- background-queues.test.mjs
- ProviderError
- .run
- studio-store.ts
- classrooms-page.ts
- Classroom Studio engineering guide
- .upload
- studio-backup.mjs
- assessment-draft-request.ts
- .run
- ref_node_path
- CreateDocument
- QdrantIndex
- SourceMaterials
- @typescript-eslint/parser
- package.json
- .prettierrc.json
- Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?
- BackgroundQueue
- DocumentWorkspace

## God Nodes (most connected - your core abstractions)
1. `WorkspaceStore` - 104 edges
2. `StudioStore` - 53 edges
3. `check()` - 35 edges
4. `@angular/core` - 33 edges
5. `SourcesService` - 32 edges
6. `ui()` - 32 edges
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

## Communities (62 total, 19 thin omitted)

### Community 0 - "StudioStore"
Cohesion: 0.14
Nodes (3): Responsibilities and dependencies, contextView(), StudioStore

### Community 1 - "assessment-validation.ts"
Cohesion: 0.29
Nodes (14): copiesTeacherGuidance(), draftIssue(), subjectGroup(), subjectLabels, validateAssessment(), comparable(), examQuestionCheck(), mapDistances() (+6 more)

### Community 3 - "WorkspaceStore"
Cohesion: 0.05
Nodes (6): VersionHistory, WorkspaceAutosave, WorkspaceStore, Tab, Revision, Source

### Community 4 - "package.json Configuration"
Cohesion: 0.07
Nodes (29): devDependencies, @angular/build@22.2.6, @angular-devkit/core@22.2.6, @angular-devkit/schematics@22.2.6, concurrently@10.0.7, eslint@10.14.0, nx@24.0.5, @nx/angular@24.0.5 (+21 more)

### Community 5 - "api.test.mjs"
Cohesion: 0.16
Nodes (14): client, port, server, client, start(), terminalJob(), apiClient(), json() (+6 more)

### Community 6 - "Documented Teacher Workflow"
Cohesion: 0.09
Nodes (25): Workspace Shell, Assessment Brief, Retrieval Mode Selection, Assessment Editor, Question Regeneration Preview, Documents Page, Try a Sample Exam, Generation Audit (+17 more)

### Community 7 - "api/src/main.ts"
Cohesion: 0.19
Nodes (10): AppModule, localOnly(), bootstrap(), watchParentProcess(), express@^5.1.0, @nestjs/core@12.4.2, reflect-metadata@0.2.2, express (+2 more)

### Community 8 - "assessment-editor.ts"
Cohesion: 0.27
Nodes (14): labels, ui(), Section, evidenceFor(), HlmBadge, HlmButton, HlmField, HlmInput (+6 more)

### Community 9 - "check"
Cohesion: 0.05
Nodes (16): archiveSchema, ClassroomsController, ClassroomRow, ClassroomsService, classroomView(), LessonRow, lessonView(), DocumentsController (+8 more)

### Community 10 - "dependencies Configuration"
Cohesion: 0.06
Nodes (31): dependencies, @angular/cdk@22.2.6, @angular/common@22.2.5, @angular/compiler@22.2.5, @angular/core@22.2.5, @angular/forms@22.2.5, @angular/localize@22.2.5, @angular/platform-browser@22.2.5 (+23 more)

### Community 11 - "hlm.ts"
Cohesion: 0.12
Nodes (22): classes(), updateClasses(), ClassesOptions, classListCache, cleanupManager(), ElementClassManager, elementClassManagers, hlm() (+14 more)

### Community 13 - "retrieval.ts"
Cohesion: 0.14
Nodes (19): Chunk, countResponse, embeddingResponse, hitsResponse, closeText(), cosine(), DemoIndex, formatId() (+11 more)

### Community 14 - "ollama-generator.ts"
Cohesion: 0.17
Nodes (10): assessmentDraftInstructions, assessmentRevisionInstructions, removeCopiedInstructions(), pastExamFactInstructions, pastExamFactSchema, quotedExamEvidence(), generationParameters(), FactPassage (+2 more)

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

### Community 23 - "postgres"
Cohesion: 0.08
Nodes (24): POSTGRES_DB, POSTGRES_PASSWORD, POSTGRES_USER, QDRANT__TELEMETRY_DISABLED, interval, retries, test, timeout (+16 more)

### Community 24 - "exports.controller.ts"
Cohesion: 0.07
Nodes (24): Copy, escape(), exportDocx(), exportPrint(), lines(), paragraph(), presentation(), rule (+16 more)

### Community 25 - "app.ts"
Cohesion: 0.14
Nodes (17): initializeLocale(), interfaceLocale, requested, workspaceTabs, formatTimestamp(), HlmTableImports, Icon, IconName (+9 more)

### Community 26 - "index.ts"
Cohesion: 0.09
Nodes (25): AssessmentBrief, Copy, ReviewMode, Brief, briefSchema, kinds, topicTextLimit, DocumentPage (+17 more)

### Community 27 - "scripts Configuration"
Cohesion: 0.18
Nodes (11): scripts, backup, build, dev, i18n:check, i18n:extract, lint, start (+3 more)

### Community 28 - "compiler Options"
Cohesion: 0.29
Nodes (6): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, skipLibCheck, strict, target

### Community 29 - "ollama-generator.ts"
Cohesion: 0.12
Nodes (23): ModelAssessment, modelAssessmentSchema, ModelQuestion, DemoGenerator, ecosystem, localization, GenerationContext, Generator (+15 more)

### Community 30 - "documents-page.ts"
Cohesion: 0.11
Nodes (6): ApiError, RequestOptions, StudioApi, DocumentTypesManager, DocumentTypesStore, DocumentType

### Community 32 - "sources.service.ts"
Cohesion: 0.05
Nodes (52): ClassroomsModule, StudioConfigModule, StudioConfig, updateSchema, DocumentTypesModule, commitSchema, createSchema, duplicateSchema (+44 more)

### Community 33 - "AssessmentEditor"
Cohesion: 0.06
Nodes (4): AssessmentEditor, GenerationAudit, JobSummary, ReadinessIssue

### Community 36 - "ClassLibraryPanel"
Cohesion: 0.09
Nodes (5): ClassLibraryPanel, PendingFile, ClassroomsApi, ClassMaterialInput, ClassTopic

### Community 39 - "Job"
Cohesion: 0.27
Nodes (4): GenerationService, decode(), encode(), JobRow

### Community 40 - "document-types.service.ts"
Cohesion: 0.29
Nodes (4): DocumentTypesService, Row, view(), DocumentTypeInput

### Community 41 - "background-queues.test.mjs"
Cohesion: 0.12
Nodes (6): api, directory, withStore(), teardown(), dropTestSchema(), postgresFixture()

### Community 43 - "ProviderError"
Cohesion: 0.14
Nodes (20): factPassages(), isExamReference(), defaultSampling, PROMPT_VERSION, briefLimits(), prepareGenerationSources(), SourceRequest, canReviewWithGemini() (+12 more)

### Community 45 - "studio-store.ts"
Cohesion: 0.22
Nodes (7): ContextRow, DocumentRow, migrationDirectory, migrationFiles(), RevisionRow, StudioDocument, Working

### Community 46 - "classrooms-page.ts"
Cohesion: 0.15
Nodes (18): CreateDocumentInput, ClassDocuments, emptyClass, example, Form, ClassDocumentSelection, ClassLibrary, ClassroomDetail (+10 more)

### Community 47 - "Classroom Studio engineering guide"
Cohesion: 0.14
Nodes (12): Classroom Studio engineering guide, Code and refactoring, Definition of done and continuous improvement, Reliability and security, Testing and quality gates, Working in this repository, Classroom Studio design system, Foundation (+4 more)

### Community 49 - ".upload"
Cohesion: 0.13
Nodes (3): DocumentsService, ClassLibraryController, DocumentContextInput

### Community 50 - "studio-backup.mjs"
Cohesion: 0.18
Nodes (11): config, create(), inspect(), optionalTables, originals(), positioned, restore(), restoreRecords() (+3 more)

### Community 51 - "assessment-draft-request.ts"
Cohesion: 0.30
Nodes (12): assessmentDraftRequest(), formatPatterns, taskInstruction(), afbAreas, assessmentRequirements(), atlasPlaceholder(), requestedTaskCount(), abiturTaskSlots() (+4 more)

### Community 53 - "ref_node_path"
Cohesion: 0.18
Nodes (9): config, configPath, diagnostics, nodeImports(), runtimePath(), visit(), parsed, program (+1 more)

### Community 64 - "package.json"
Cohesion: 0.10
Nodes (19): luxon@3.7.2, rxjs@7.8.2, @angular/compiler-cli@22.2.5, @schematics/angular@22.2.6, @types/express@5.0.6, @types/pg@^8.23.1, engines, node (+11 more)

### Community 65 - ".prettierrc.json"
Cohesion: 0.29
Nodes (6): bracketSameLine, htmlWhitespaceSensitivity, objectWrap, overrides, printWidth, singleQuote

### Community 67 - "Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?"
Cohesion: 0.40
Nodes (4): Answer, Outcome, Q: please analyze my repo backend and frontend: what could you improve? usability, new features, simplicity, consistency?, Source Nodes

## Knowledge Gaps
- **12 isolated node(s):** `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview`, `Source Materials`, `Demo Mode` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 420 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `WorkspaceStore` connect `WorkspaceStore` to `StudioStore`, `AssessmentEditor`, `assessment-editor.ts`, `studio-store.ts`, `classrooms-page.ts`, `exports.controller.ts`, `app.ts`, `index.ts`, `ollama-generator.ts`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **What connects `../../tsconfig.base.json`, `../../tsconfig.base.json`, `Question Regeneration Preview` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `StudioStore` be split into smaller, more focused modules?**
  _Cohesion score 0.13768115942028986 - nodes in this community are weakly interconnected._
- **Why does `check()` connect `check` to `sources.service.ts`, `.enqueue`, `.upload`, `generation-quality.test.mjs`, `SourcesController`, `exports.controller.ts`, `StudioController`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `WorkspaceStore` be split into smaller, more focused modules?**
  _Cohesion score 0.053019145802650956 - nodes in this community are weakly interconnected._
- **Why does `StudioStore` connect `StudioStore` to `sources.service.ts`, `Job`, `document-types.service.ts`, `check`, `ProviderError`, `.run`, `studio-store.ts`, `.upload`, `.run`, `exports.controller.ts`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `package.json Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._