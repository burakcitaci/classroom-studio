import { Injectable, effect, inject, resource, type Signal } from '@angular/core';
import type {
  Student,
  Classroom,
  ClassChatRequest,
  ClassChatReply,
  ClassroomDetail,
  ClassroomInput,
  ClassroomSummary,
  ClassLibrary,
  ClassMaterialInput,
  ClassTopic,
  Lesson,
  LessonInput,
  LibraryMaterial,
} from '../../../../../../libs/contracts/src';
import { StudioApi } from '../../core/studio-api';
import type { TeacherSource } from '../sources/teacher-library-page';

@Injectable({ providedIn: 'root' })
export class ClassroomsApi {
  private readonly api = inject(StudioApi);

  teacherSources() { return this.api.request<TeacherSource[]>('/library'); }
  linkSource(classId: string, sourceId: string) {
    return this.api.request('/classes/' + classId + '/materials', { method: 'POST', body: { source_id: sourceId } });
  }
  unlinkSource(classId: string, sourceId: string) {
    return this.api.request('/classes/' + classId + '/materials/' + sourceId, { method: 'DELETE' });
  }

  chat(input: ClassChatRequest) {
    return this.api.request<ClassChatReply>('/classes/chat', { method: 'POST', body: input });
  }

  removeClass({ id, title, archived }: ClassroomSummary) {
    return this.api.request<void>('/classes/' + id, { method: 'DELETE', body: { title, archived } });
  }

  removeStudent(classId: string, student: Student) {
    return this.api.request<void>('/classes/' + classId + '/students/' + student.id, {
      method: 'DELETE', body: { name: student.name },
    });
  }

  list() {
    return this.api.request<ClassroomSummary[]>('/classes');
  }

  students(classId: string) {
    return this.api.request<Student[]>('/classes/' + classId + '/students');
  }

  saveStudent(classId: string, name: string, id?: string) {
    return this.api.request<Student[]>('/classes/' + classId + '/students' + (id ? '/' + id : ''), {
      method: id ? 'PATCH' : 'POST',
      body: { name },
    });
  }

  detail(id: string) {
    return this.api.request<ClassroomDetail>('/classes/' + encodeURIComponent(id));
  }

  watchLibrary(classId: Signal<string | undefined>) {
    const library = resource({
      params: classId,
      loader: ({ params }) => this.api.request<ClassLibrary>('/classes/' + params + '/library'),
    });
    effect((onCleanup) => {
      if (
        library.isLoading() ||
        !library.hasValue() ||
        !library.value().materials.some((item) => item.status === 'extracting' || item.status === 'indexing')
      )
        return;
      const timer = setTimeout(() => library.reload(), 1500);
      onCleanup(() => clearTimeout(timer));
    });
    return library;
  }

  saveTopic(classId: string, title: string, id?: string) {
    return this.api.request<ClassTopic>('/classes/' + classId + '/topics' + (id ? '/' + id : ''), {
      method: id ? 'PATCH' : 'POST',
      body: { title },
    });
  }

  moveTopic(classId: string, id: string, direction: 'up' | 'down') {
    return this.api.request<ClassTopic[]>('/classes/' + classId + '/topics/' + id + '/move', {
      method: 'POST',
      body: { direction },
    });
  }

  uploadMaterial(classId: string, file: File, input: ClassMaterialInput) {
    const form = new FormData();
    form.set('file', file);
    form.set('name', input.name);
    form.set('topicIds', input.topicIds.join(','));
    return this.api.request<LibraryMaterial>('/classes/' + classId + '/library/files', { method: 'POST', body: form });
  }

  saveMaterial(classId: string, id: string, input: ClassMaterialInput) {
    return this.api.request<LibraryMaterial>('/classes/' + classId + '/library/materials/' + id, {
      method: 'PATCH',
      body: input,
    });
  }

  saveClass(input: ClassroomInput, id?: string) {
    return this.api.request<Classroom>(id ? '/classes/' + id : '/classes', {
      method: id ? 'PATCH' : 'POST',
      body: input,
    });
  }

  setArchived(id: string, archived: boolean) {
    return this.api.request<Classroom>('/classes/' + id + '/status', { method: 'PATCH', body: { archived } });
  }

  saveLesson(classId: string, input: LessonInput, id?: string) {
    const collection = '/classes/' + classId + '/lessons';
    return this.api.request<Lesson>(id ? collection + '/' + id : collection, {
      method: id ? 'PATCH' : 'POST',
      body: input,
    });
  }
}
