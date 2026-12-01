import { BadRequestException, Injectable } from '@nestjs/common';
import {
  initialSettings,
  topicTextLimit,
  type Brief,
  type ClassDocumentSelection,
  type DocumentContextInput,
  type Settings,
} from '../../../../libs/contracts/src/index.ts';
import { ClassroomsService } from '../classrooms/classrooms.service.ts';
import { StudioStore } from '../persistence/studio-store.ts';
import { SourcesService } from '../sources/sources.service.ts';

interface CreateDocumentInput {
  kind: Brief['kind'];
  settings?: Settings;
  context?: DocumentContextInput;
  selection?: ClassDocumentSelection;
}

@Injectable()
export class DocumentsService {
  constructor(
    private readonly store: StudioStore,
    private readonly classrooms: ClassroomsService,
    private readonly sources: SourcesService,
  ) {}

  async create(input: CreateDocumentInput) {
    if (input.settings?.sources.length) throw new BadRequestException('Upload sources after creating the document.');
    const settings = input.settings ?? initialSettings(input.kind);
    const { context, selection } = input;
    const plannedSettings = context ? await this.classrooms.prefill(settings, context) : settings;
    if (!selection) return this.store.create(plannedSettings, context);
    const classId = context?.classId;
    if (!classId) throw new BadRequestException('Choose a class before selecting its topics and materials.');

    return this.store.transaction(async () => {
      const topics = await this.classrooms.topics(classId);
      const selectedTopicIds = new Set(selection.topics === 'all' ? topics.map((topic) => topic.id) : selection.topics);
      const selectedTopics = topics.filter((topic) => selectedTopicIds.has(topic.id));
      if (selectedTopics.length !== selectedTopicIds.size)
        throw new BadRequestException('Choose topics from this class.');
      if (selectedTopics.length) {
        const topicNames = selectedTopics.map((topic) => topic.title).join(', ');
        if (topicNames.length > topicTextLimit) throw new BadRequestException('Choose fewer topics for this document.');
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
          throw new BadRequestException('Choose materials that are ready in this class.');
        if (
          selectedTopicIds.size &&
          choice.role !== 'format' &&
          !material.topicIds.some((id) => selectedTopicIds.has(id))
        ) {
          throw new BadRequestException('Choose content materials that match the selected topics.');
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
      return this.store.save(doc.id, { edit: doc.edit, settings: plannedSettings, draft: null });
    });
  }

  async updateLocation(id: string, edit: number, context: DocumentContextInput) {
    const current = await this.store.document(id);
    await this.classrooms.validateContext(context, current.context?.classId === context.classId);
    return this.store.fileDocument(id, edit, context);
  }

  async duplicate(id: string, edit: number, context: DocumentContextInput, version?: string) {
    await this.classrooms.validateContext(context);
    return this.store.duplicate(id, edit, context, version);
  }
}
