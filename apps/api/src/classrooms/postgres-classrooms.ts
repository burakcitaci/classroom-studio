import type {
  Student,
  Classroom,
  ClassroomInput,
  ClassroomSummary,
  ClassTopic,
  Lesson,
  LessonInput,
} from '../../../../libs/contracts/src/index';
import { now, type StudioStore } from '../persistence/studio-store';
import type { ClassroomRepository } from './classrooms.service';

interface ClassroomRow extends Omit<Classroom, 'archived' | 'schoolYear'> {
  archived: number;
  school_year: string;
  lesson_count?: number;
  document_count?: number;
}

interface LessonRow extends LessonInput {
  id: string;
  class_id: string;
  lesson_date: string | null;
  document_count: number;
}

const classroomView = (row: ClassroomRow): Classroom => ({
  id: row.id,
  title: row.title,
  subject: row.subject,
  grade: row.grade,
  schoolYear: row.school_year,
  description: row.description,
  language: row.language,
  archived: Boolean(row.archived),
});
const lessonView = (row: LessonRow): Lesson => ({
  id: row.id,
  classId: row.class_id,
  title: row.title,
  description: row.description,
  goals: row.goals,
  date: row.lesson_date,
  documentCount: row.document_count,
});
const lessonQuery = `SELECT l.*, (SELECT COUNT(*) FROM documents d WHERE d.lesson_id = l.id) AS document_count FROM lessons l`;

export class PostgresClassrooms implements ClassroomRepository {
  constructor(private readonly store: StudioStore) {}

  students(classId: string) {
    return this.store.all<Student>(
      `SELECT st.id, st.name, count(s.id)::int AS "paperCount", max(s.exam_date)::text AS "lastExamDate"
       FROM class_students st LEFT JOIN grading_submissions s ON s.student_id=st.id
       WHERE st.class_id=$1 GROUP BY st.id ORDER BY lower(st.name), st.id`,
      classId,
    );
  }

  async removeClass(id: string) {
    const result = await this.store.run(
      `DELETE FROM classrooms WHERE id = $1
       AND NOT EXISTS (SELECT 1 FROM documents WHERE class_id = $1)
       AND NOT EXISTS (SELECT 1 FROM lessons WHERE class_id = $1)
       AND NOT EXISTS (SELECT 1 FROM class_students WHERE class_id = $1)
       AND NOT EXISTS (SELECT 1 FROM class_topics WHERE class_id = $1)
       AND NOT EXISTS (SELECT 1 FROM class_materials WHERE class_id = $1)`,
      id,
    );
    return result.changes === 1;
  }

  async removeStudent(classId: string, id: string, name: string) {
    const student = await this.store.one(
      'SELECT id FROM class_students WHERE class_id = $1 AND id = $2 AND name = $3 FOR UPDATE',
      classId, id, name,
    );
    if (!student) return false;
    const result = await this.store.run(
      `DELETE FROM class_students WHERE class_id = $1 AND id = $2
       AND NOT EXISTS (SELECT 1 FROM grading_submissions WHERE student_id = $2)`,
      classId, id,
    );
    return result.changes === 1;
  }

  async saveStudent(classId: string, id: string, name: string, create: boolean) {
    const sql = create
      ? 'INSERT INTO class_students(class_id,id,name) VALUES($1,$2,$3)'
      : 'UPDATE class_students SET name=$3 WHERE class_id=$1 AND id=$2';
    return !!(await this.store.run(sql, classId, id, name)).changes;
  }

  async list(): Promise<ClassroomSummary[]> {
    return (
      await this.store.all<ClassroomRow>(`SELECT c.*,
      (SELECT COUNT(*) FROM lessons l WHERE l.class_id = c.id) AS lesson_count,
      (SELECT COUNT(*) FROM documents d WHERE d.class_id = c.id) AS document_count
      FROM classrooms c ORDER BY c.archived, c.updated DESC, c.title`)
    ).map((row) => ({
      ...classroomView(row),
      lessonCount: row.lesson_count ?? 0,
      documentCount: row.document_count ?? 0,
    }));
  }

  async lessons(id: string) {
    return (
      await this.store.all<LessonRow>(
        lessonQuery + ' WHERE l.class_id = $1 ORDER BY l.lesson_date IS NULL, l.lesson_date, l.position',
        id,
      )
    ).map(lessonView);
  }

  documents(id: string) {
    return this.store.documents.list(id);
  }

  transaction<T>(work: () => Promise<T>) {
    return this.store.transaction(work);
  }

  async insert(id: string, input: ClassroomInput) {
    await this.store.run(
      `INSERT INTO classrooms (id, title, subject, grade, school_year, description, language, updated)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      id,
      input.title,
      input.subject,
      input.grade,
      input.schoolYear,
      input.description,
      input.language,
      now(),
    );
  }

  async update(id: string, input: ClassroomInput) {
    await this.store.run(
      `UPDATE classrooms SET title = $1, subject = $2, grade = $3, school_year = $4, description = $5,
      language = $6, updated = $7 WHERE id = $8`,
      input.title,
      input.subject,
      input.grade,
      input.schoolYear,
      input.description,
      input.language,
      now(),
      id,
    );
  }

  async archive(id: string, archived: boolean) {
    await this.store.run(
      'UPDATE classrooms SET archived = $1, updated = $2 WHERE id = $3',
      Number(archived),
      now(),
      id,
    );
  }

  topics(classId: string) {
    return this.store.all<ClassTopic>(
      'SELECT id, title FROM class_topics WHERE class_id = $1 ORDER BY position, id',
      classId,
    );
  }

  async hasDuplicateTopic(classId: string, title: string, id: string) {
    return Boolean(
      await this.store.one(
        'SELECT id FROM class_topics WHERE class_id = $1 AND lower(title) = lower($2) AND id <> $3',
        classId,
        title,
        id,
      ),
    );
  }

  async updateTopic(classId: string, id: string, title: string) {
    const { changes } = await this.store.run(
      'UPDATE class_topics SET title = $1 WHERE class_id = $2 AND id = $3',
      title,
      classId,
      id,
    );
    return changes > 0;
  }

  async insertTopic(classId: string, id: string, title: string) {
    await this.store.run('INSERT INTO class_topics (id, class_id, title) VALUES ($1, $2, $3)', id, classId, title);
  }

  orderedTopics(classId: string) {
    return this.store.all<ClassTopic & { position: number }>(
      'SELECT id, title, position FROM class_topics WHERE class_id = $1 ORDER BY position, id',
      classId,
    );
  }

  async swapTopics(current: { id: string; position: number }, other: { id: string; position: number }) {
    await this.store.run(
      'UPDATE class_topics SET position = CASE WHEN id = $1 THEN $3::bigint ELSE $4::bigint END WHERE id IN ($1, $2)',
      current.id,
      other.id,
      other.position,
      current.position,
    );
  }

  async insertLesson(classId: string, id: string, input: LessonInput) {
    await this.store.run(
      `INSERT INTO lessons (id, class_id, title, description, goals, lesson_date)
      VALUES ($1, $2, $3, $4, $5, $6)`,
      id,
      classId,
      input.title,
      input.description,
      input.goals,
      input.date,
    );
  }

  async updateLesson(classId: string, id: string, input: LessonInput) {
    await this.store.run(
      `UPDATE lessons SET title = $1, description = $2, goals = $3, lesson_date = $4 WHERE id = $5 AND class_id = $6`,
      input.title,
      input.description,
      input.goals,
      input.date,
      id,
      classId,
    );
  }

  async find(id: string, lock = false) {
    const row = await this.store.one<ClassroomRow>(
      'SELECT * FROM classrooms WHERE id = $1' + (lock ? ' FOR UPDATE' : ''),
      id,
    );
    return row && classroomView(row);
  }

  async findLesson(classId: string, id: string) {
    const row = await this.store.one<LessonRow>(lessonQuery + ' WHERE l.class_id = $1 AND l.id = $2', classId, id);
    return row && lessonView(row);
  }
}
