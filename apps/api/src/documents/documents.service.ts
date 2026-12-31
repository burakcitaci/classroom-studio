import {
  initialSettings,
  countWordingChanges,
  topicTextLimit,
  type Brief,
  type Job,
  type ClassDocumentSelection,
  type ClassLibrary,
  type ClassTopic,
  type DocumentActivity,
  type DocumentPage,
  type DocumentSearch,
  type DocumentSummary,
  type Revision,
  type StudioDocument,
  type DocumentContextInput,
  type Settings,
} from '../../../../libs/contracts/src/index';
import { ApplicationError } from '../application-error';
import type { DocumentChanges } from './document-changes';

interface DocumentWorkspace {
  deletionLinks(id: string): Promise<{ approved: boolean; papers: boolean; runs: boolean } | undefined>;
  sourceIds(id: string): Promise<string[]>;
  sourceFilesToDelete(id: string): Promise<string[]>;
  deleteDocument(id: string): Promise<void>;
  list(): Promise<DocumentSummary[]>;
  searchDocuments(search: DocumentSearch): Promise<DocumentPage>;
  activity(id: string): Promise<DocumentActivity>;
  document(id: string, lock?: boolean): Promise<StudioDocument>;
  snapshots(id: string): Promise<Revision[]>;
  transaction<T>(work: () => Promise<T>): Promise<T>;
  create(settings: Settings, context?: DocumentContextInput): Promise<StudioDocument>;
  moveDocument(id: string, context: DocumentContextInput): Promise<void>;
  snapshot(id: string, version: string): Promise<Revision>;
  copyDocumentSource(from: string, sourceId: string, to: string, archived: boolean): Promise<string>;
  initializeWorking(id: string, draft: StudioDocument['draft'], settings: Settings): Promise<void>;
  adaptationJob(id: string, jobId: string): Promise<Job>;
  recordAdaptedDocument(id: string, jobId: string, copyId: string): Promise<void>;
}

interface DocumentClassrooms {
  prefill(settings: Settings, context: DocumentContextInput): Promise<Settings>;
  topics(classId: string): Promise<ClassTopic[]>;
  validateContext(context: DocumentContextInput, allowArchived?: boolean): Promise<unknown>;
}

interface DocumentMaterials {
  libraryMaterials(classId: string): Promise<ClassLibrary['materials']>;
  attachMaterial(id: string, materialId: string): Promise<{ id: string }>;
  removeFiles(ids: readonly string[]): Promise<void>;
  removeDocumentIndex(id: string, sourceIds: readonly string[]): Promise<void>;
}

interface DocumentTypes {
  currentSnapshot(id: string): Promise<NonNullable<Brief['documentType']>>;
}

interface CreateDocumentInput {
  kind: Brief['kind'];
  settings?: Settings;
  context?: DocumentContextInput;
  selection?: ClassDocumentSelection;
}

export class DocumentsService {
  constructor(
    private readonly store: DocumentWorkspace,
    private readonly changes: DocumentChanges,
    private readonly classrooms: DocumentClassrooms,
    private readonly sources: DocumentMaterials,
    private readonly types: DocumentTypes,
  ) {}

  list() {
    return this.store.list();
  }

  search(search: DocumentSearch) {
    return this.store.searchDocuments(search);
  }

  remove(id: string, updated: string) {
    return this.store.transaction(async () => {
      const current = await this.store.document(id, true);
      if (current.updated !== updated)
        throw new ApplicationError('conflict', 'This document changed. Refresh the list and select it again.');
      const links = await this.store.deletionLinks(id);
      if (links?.papers)
        throw new ApplicationError('conflict', 'This exam has submissions. Keep it with the original papers and grades.');
      if (current.ready || links?.approved)
        throw new ApplicationError('conflict', 'An approved exam is protected. Keep it with its approved versions.');
      if (links?.runs)
        throw new ApplicationError('conflict', 'This document has generation history. Check AI activity for active or linked runs before deleting.');
      if (current.sources.some(source => source.status !== 'error'))
        throw new ApplicationError('conflict', 'This document retains source evidence. Remove unreadable files or keep the document with its materials.');
      const sourceIds = await this.store.sourceIds(id);
      const sourceFiles = await this.store.sourceFilesToDelete(id);
      await this.sources.removeDocumentIndex(id, sourceIds);
      await this.sources.removeFiles(sourceFiles);
      await this.store.deleteDocument(id);
    });
  }

  document(id: string) {
    return this.store.document(id);
  }

  activity(id: string) {
    return this.store.activity(id);
  }

  versions(id: string) {
    return this.store.snapshots(id);
  }

  async create(input: CreateDocumentInput) {
    if (input.settings?.sources.length)
      throw new ApplicationError('invalid', 'Upload sources after creating the document.');
    const settings = input.settings ?? initialSettings(input.kind);
    if (settings.brief.documentType) {
      settings.brief.documentType = await this.types.currentSnapshot(settings.brief.documentType.id);
    }
    const { context, selection } = input;
    const plannedSettings = context ? await this.classrooms.prefill(settings, context) : settings;
    if (!selection) return this.store.create(plannedSettings, context);
    const classId = context?.classId;
    if (!classId) throw new ApplicationError('invalid', 'Choose a class before selecting its topics and materials.');

    return this.store.transaction(async () => {
      const topics = await this.classrooms.topics(classId);
      const selectedTopicIds = new Set(selection.topics === 'all' ? topics.map((topic) => topic.id) : selection.topics);
      const selectedTopics = topics.filter((topic) => selectedTopicIds.has(topic.id));
      if (selectedTopics.length !== selectedTopicIds.size)
        throw new ApplicationError('invalid', 'Choose topics from this class.');
      if (selectedTopics.length) {
        const topicNames = selectedTopics.map((topic) => topic.title).join(', ');
        if (topicNames.length > topicTextLimit)
          throw new ApplicationError('invalid', 'Choose fewer topics for this document.');
        plannedSettings.brief.topics = topicNames;
        plannedSettings.brief.brief =
          settings.brief.brief ||
          (plannedSettings.brief.language === 'de'
            ? 'Erstelle ein Dokument zu den ausgewählten Themen.'
            : 'Create a document covering the selected topics.');
      }
      const materialsById = new Map(
        (await this.sources.libraryMaterials(classId)).map((material) => [material.id, material]),
      );
      for (const choice of selection.materials) {
        const material = materialsById.get(choice.id);
        if (material?.status !== 'ready')
          throw new ApplicationError('invalid', 'Choose materials that are ready in this class.');
        if (
          selection.topics !== 'all' &&
          selectedTopicIds.size &&
          choice.role !== 'format' &&
          !material.topicIds.some((id) => selectedTopicIds.has(id))
        ) {
          throw new ApplicationError('invalid', 'Choose content materials that match the selected topics.');
        }
      }
      const doc = await this.store.create(plannedSettings, context);
      if (!selection.materials.length) return doc;
      for (const choice of selection.materials) {
        const source = await this.sources.attachMaterial(doc.id, choice.id);
        plannedSettings.sources.push({ id: source.id, role: choice.role });
      }
      if (
        plannedSettings.automatic &&
        selection.materials.some((choice) => choice.role !== 'format' && materialsById.get(choice.id)?.type === 'file')
      ) {
        plannedSettings.rag = 'Basic';
      }
      return this.changes.save(doc.id, { edit: doc.edit, settings: plannedSettings, draft: null });
    });
  }

  async updateLocation(id: string, edit: number, context: DocumentContextInput) {
    const current = await this.store.document(id);
    await this.classrooms.validateContext(context, current.context?.classId === context.classId);
    return this.store.transaction(async () => {
      const locked = await this.store.document(id, true);
      if (locked.edit !== edit)
        throw new ApplicationError('conflict', 'This document changed. Reload it before filing.');
      if (
        (locked.context?.classId ?? null) === context.classId &&
        (locked.context?.lessonId ?? null) === context.lessonId
      ) {
        return locked;
      }
      await this.store.moveDocument(id, context);
      return this.store.document(id);
    });
  }

  async duplicate(id: string, edit: number, context: DocumentContextInput, version?: string) {
    await this.classrooms.validateContext(context);
    return this.store.transaction(async () => {
      const current = await this.store.document(id, true);
      if (current.edit !== edit)
        throw new ApplicationError('conflict', 'This document changed. Reload it before duplicating.');
      const data = version ? await this.store.snapshot(id, version) : current;
      return this.copyDocument(current, data, context);
    });
  }

  async saveAdaptation(id: string, jobId: string, edit: number) {
    return this.store.transaction(async () => {
      const current = await this.store.document(id, true);
      const job = await this.store.adaptationJob(id, jobId);
      if (job.adaptedDocumentId) return this.store.document(job.adaptedDocumentId);
      const preview = job.adaptationPreview;
      if (job.stage !== 'succeeded' || !job.settings.adaptation || !preview) {
        throw new ApplicationError('invalid', 'Generate a simpler wording preview before saving a copy.');
      }
      if (current.edit !== edit || current.edit !== preview.baseEdit) {
        throw new ApplicationError('conflict', 'The original changed. Generate a new simpler wording preview.');
      }
      const context = { classId: current.context?.classId ?? null, lessonId: current.context?.lessonId ?? null };
      if (!countWordingChanges(preview.original, preview.draft)) {
        throw new ApplicationError('invalid', 'This preview has no wording changes to save.');
      }
      await this.classrooms.validateContext(context, true);
      const suffix = preview.settings.brief.language === 'de' ? ' – einfacher formuliert' : ' – simpler wording';
      const draft = { ...preview.draft, title: preview.draft.title.slice(0, 180 - suffix.length) + suffix };
      const copy = await this.copyDocument(current, { settings: preview.settings, draft }, context);
      await this.store.recordAdaptedDocument(id, jobId, copy.id);
      return copy;
    });
  }

  private async copyDocument(
    current: StudioDocument,
    data: Pick<StudioDocument, 'settings' | 'draft'>,
    context: DocumentContextInput,
  ) {
    const settings: Settings = { ...data.settings, sources: [] };
    const copy = await this.store.create(settings, context);
    const sourceIds = new Map<string, string>();
    const selected = new Map(data.settings.sources.map((source) => [source.id, source.role]));
    const referenced = new Set(data.draft?.evidence.map((evidence) => evidence.sourceId));
    for (const source of current.sources) {
      if (source.status !== 'ready' || (!selected.has(source.id) && !referenced.has(source.id))) continue;
      const role = selected.get(source.id);
      const active = Boolean(role && !source.archived);
      const copied = await this.store.copyDocumentSource(current.id, source.id, copy.id, !active);
      sourceIds.set(source.id, copied);
      if (role && active) settings.sources.push({ id: copied, role });
    }
    const draft = data.draft && {
      ...data.draft,
      evidence: data.draft.evidence.map((item) => ({
        ...item,
        sourceId: sourceIds.get(item.sourceId) ?? item.sourceId,
      })),
    };
    await this.store.initializeWorking(copy.id, draft, settings);
    return this.store.document(copy.id);
  }
}
