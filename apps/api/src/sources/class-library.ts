import type { ClassLibrary as Library, ClassMaterialInput, ClassTopic, DocumentContextInput } from '../../../../libs/contracts/src/index';
import type { Upload } from './source-storage';
import type { SourcesService } from './sources.service';

interface LibraryClassrooms {
  validateContext(context: DocumentContextInput, allowArchived?: boolean): Promise<unknown>;
  topics(id: string): Promise<ClassTopic[]>;
}

export class ClassLibrary {
  constructor(
    private readonly classrooms: LibraryClassrooms,
    private readonly sources: Pick<SourcesService, 'libraryMaterials' | 'addClassFile' | 'updateClassMaterial'>,
  ) {}

  async read(id: string): Promise<Library> {
    await this.classrooms.validateContext({ classId: id, lessonId: null }, true);
    const [topics, materials] = await Promise.all([this.classrooms.topics(id), this.sources.libraryMaterials(id)]);
    return { topics, materials };
  }

  async addFile(id: string, input: ClassMaterialInput, upload: Upload | undefined) {
    await this.classrooms.validateContext({ classId: id, lessonId: null });
    return this.sources.addClassFile(id, input, upload);
  }

  async update(id: string, materialId: string, input: ClassMaterialInput) {
    await this.classrooms.validateContext({ classId: id, lessonId: null });
    return this.sources.updateClassMaterial(id, materialId, input);
  }
}
