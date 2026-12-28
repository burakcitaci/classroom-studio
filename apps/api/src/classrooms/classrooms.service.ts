import { randomUUID } from 'node:crypto';
import {
  documentKind,
  uuid,
  type Student,
  type Classroom,
  type ClassroomDetail,
  type ClassroomInput,
  type ClassroomSummary,
  type ClassTopic,
  type DocumentContextInput,
  type DocumentSummary,
  type Lesson,
  type LessonInput,
  type Settings,
} from '../../../../libs/contracts/src/index';
import { ApplicationError } from '../application-error';

interface PositionedTopic extends ClassTopic {
  position: number;
}

export interface ClassroomRepository {
  transaction<T>(work: () => Promise<T>): Promise<T>;
  list(): Promise<ClassroomSummary[]>;
  students(classId: string): Promise<Student[]>;
  removeClass(id: string): Promise<boolean>;
  removeStudent(classId: string, id: string, name: string): Promise<boolean>;
  saveStudent(classId: string, id: string, name: string, create: boolean): Promise<boolean>;
  find(id: string, lock?: boolean): Promise<Classroom | undefined>;
  lessons(id: string): Promise<Lesson[]>;
  documents(id: string): Promise<DocumentSummary[]>;
  insert(id: string, input: ClassroomInput): Promise<void>;
  update(id: string, input: ClassroomInput): Promise<void>;
  archive(id: string, archived: boolean): Promise<void>;
  topics(id: string): Promise<ClassTopic[]>;
  hasDuplicateTopic(classId: string, title: string, id: string): Promise<boolean>;
  updateTopic(classId: string, id: string, title: string): Promise<boolean>;
  insertTopic(classId: string, id: string, title: string): Promise<void>;
  orderedTopics(classId: string): Promise<PositionedTopic[]>;
  swapTopics(current: PositionedTopic, other: PositionedTopic): Promise<void>;
  findLesson(classId: string, id: string): Promise<Lesson | undefined>;
  insertLesson(classId: string, id: string, input: LessonInput): Promise<void>;
  updateLesson(classId: string, id: string, input: LessonInput): Promise<void>;
}

export class ClassroomsService {
  constructor(private readonly store: ClassroomRepository) {}

  list() {
    return this.store.list();
  }

  removeClass(id: string, expected: Pick<Classroom, 'title' | 'archived'>) {
    return this.store.transaction(async () => {
      const current = await this.get(id, true);
      if (current.title !== expected.title || current.archived !== expected.archived)
        throw new ApplicationError('conflict', 'Class changed. Refresh the list and select it again.');
      if (!(await this.store.removeClass(id)))
        throw new ApplicationError('conflict', 'This class has lessons, students, documents, topics or materials. Move its documents or archive the class to keep its contents.');
    });
  }

  removeStudent(classId: string, id: string, name: string) {
    return this.store.transaction(async () => {
      await this.lockOpenClass(classId);
      if (!(await this.store.removeStudent(classId, id, name)))
        throw new ApplicationError('conflict', 'The student changed or has linked papers. Refresh the roster and check the paper links before deleting.');
    });
  }

  async students(classId: string) {
    await this.get(classId);
    return this.store.students(classId);
  }

  saveStudent(classId: string, name: string, id?: string) {
    return this.store.transaction(async () => {
      await this.lockOpenClass(classId);
      const saved = await this.store.saveStudent(classId, id ?? randomUUID(), name, !id);
      if (!saved) throw new ApplicationError('missing', 'Student not found.');
      return this.store.students(classId);
    });
  }

  async detail(id: string): Promise<ClassroomDetail> {
    return {
      classroom: await this.get(id),
      lessons: await this.store.lessons(id),
      documents: await this.store.documents(id),
    };
  }

  async create(input: ClassroomInput) {
    const id = randomUUID();
    await this.store.insert(id, input);
    return this.get(id);
  }

  async update(id: string, input: ClassroomInput) {
    await this.get(id);
    await this.store.update(id, input);
    return this.get(id);
  }

  async archive(id: string, archived: boolean) {
    await this.get(id);
    await this.store.archive(id, archived);
    return this.get(id);
  }

  topics(classId: string) {
    return this.store.topics(classId);
  }

  saveTopic(classId: string, title: string, topicId?: string): Promise<ClassTopic> {
    return this.store.transaction(async () => {
      await this.lockOpenClass(classId);
      const id = topicId ?? randomUUID();
      if (!uuid.safeParse(id).success) throw new ApplicationError('missing', 'Topic was not found in this class.');
      if (await this.store.hasDuplicateTopic(classId, title, id)) {
        throw new ApplicationError('invalid', 'A topic with this title already exists.');
      }
      if (topicId) {
        if (!(await this.store.updateTopic(classId, id, title))) {
          throw new ApplicationError('missing', 'Topic was not found in this class.');
        }
      } else {
        await this.store.insertTopic(classId, id, title);
      }
      return { id, title };
    });
  }

  moveTopic(classId: string, topicId: string, direction: 'up' | 'down') {
    return this.store.transaction(async () => {
      await this.lockOpenClass(classId);
      const items = await this.store.orderedTopics(classId);
      const index = items.findIndex((item) => item.id === topicId);
      if (index === -1) throw new ApplicationError('missing', 'Topic was not found in this class.');
      const other = items[index + (direction === 'up' ? -1 : 1)];
      if (other) await this.store.swapTopics(items[index], other);
      return this.topics(classId);
    });
  }

  private async lockOpenClass(id: string) {
    const classroom = await this.get(id, true);
    if (classroom.archived) throw new ApplicationError('invalid', 'Reopen this class before making changes.');
  }

  async createLesson(classId: string, input: LessonInput) {
    const classroom = await this.get(classId);
    if (classroom.archived) throw new ApplicationError('invalid', 'Reopen this class before adding a lesson.');
    const id = randomUUID();
    await this.store.insertLesson(classId, id, input);
    return this.getLesson(classId, id);
  }

  async updateLesson(classId: string, id: string, input: LessonInput) {
    await this.getLesson(classId, id);
    await this.store.updateLesson(classId, id, input);
    return this.getLesson(classId, id);
  }

  async validateContext(context: DocumentContextInput, allowArchived = false) {
    if (!context.classId) return { classroom: null, lesson: null };
    const classroom = await this.get(context.classId);
    if (classroom.archived && !allowArchived) {
      throw new ApplicationError('invalid', 'Reopen this class before filing new work here.');
    }
    const lesson = context.lessonId ? await this.getLesson(classroom.id, context.lessonId) : null;
    return { classroom, lesson };
  }

  async prefill(settings: Settings, context: DocumentContextInput) {
    const { classroom, lesson } = await this.validateContext(context);
    if (!classroom) return settings;
    const brief = {
      ...settings.brief,
      subject: classroom.subject,
      grade: classroom.grade,
      language: classroom.language,
    };
    if (lesson) {
      const german = classroom.language === 'de';
      const article = brief.kind === 'Exam' ? 'an' : 'a';
      const intro = german
        ? 'Erstelle Unterrichtsmaterial zur Stunde „' + lesson.title + '“.'
        : 'Create ' + article + ' ' + documentKind(brief).toLowerCase() + ' for the lesson “' + lesson.title + '”.';
      brief.topics = brief.topics || lesson.title;
      brief.brief =
        brief.brief ||
        [intro, lesson.description, lesson.goals ? (german ? 'Lernziele:\n' : 'Learning goals:\n') + lesson.goals : '']
          .filter(Boolean)
          .join('\n\n')
          .slice(0, 3500);
    }
    return { ...settings, brief };
  }

  private async get(id: string, lock = false): Promise<Classroom> {
    const classroom = uuid.safeParse(id).success ? await this.store.find(id, lock) : undefined;
    if (!classroom) throw new ApplicationError('missing', 'Class was not found.');
    return classroom;
  }

  private async getLesson(classId: string, id: string): Promise<Lesson> {
    const lesson =
      uuid.safeParse(classId).success && uuid.safeParse(id).success
        ? await this.store.findLesson(classId, id)
        : undefined;
    if (!lesson) throw new ApplicationError('missing', 'Lesson was not found in this class.');
    return lesson;
  }
}
