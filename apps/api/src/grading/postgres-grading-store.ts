import { randomUUID } from 'node:crypto';
import type { PaperIdentity, NewPaper, PaperReview } from '../../../../libs/contracts/src';
import { ApplicationError } from '../application-error';
import { encode, decode, type StudioStore } from '../persistence/studio-store';
import type { ListRecord, GradingStore, Scope, RecordData } from './grading-store';
const summary = `s.id,paper_code AS "paperCode",student_name AS "studentName",exam_date::text AS "examDate",
  student_id AS "studentId", (SELECT name FROM class_students WHERE id=s.student_id) AS "linkedName",
  (SELECT class_id FROM class_students WHERE id=s.student_id) AS "linkedClassId",state,edit,final_score::jsonb AS "finalScore",finalized,updated,
  (SELECT count(DISTINCT split_part(item->>'criterionId','/',1))::int FROM json_array_elements(review->'suggestions') item)
  + json_array_length(review->'issues') AS progress`;
const scoped = ' FROM grading_submissions s JOIN revisions r ON r.id=s.revision_id WHERE r.doc_id=$1 AND r.id=$2';
export class PostgresGradingStore implements GradingStore {
  constructor(private db: StudioStore) {}
  transaction<T>(work: () => Promise<T>) {
    return this.db.transaction(work);
  }
  async revision({ doc, version }: Scope, lock = false) {
    if (lock) await this.db.one('SELECT id FROM revisions WHERE doc_id=$1 AND id=$2 FOR UPDATE', doc, version);
    return this.db.documents.snapshot(doc, version);
  }
  async profile({ doc, version }: Scope) {
    const row = await this.db.one<{ scale: string | null }>(
      'SELECT scale FROM grading_profiles JOIN revisions ON revision_id=id WHERE doc_id=$1 AND id=$2',
      doc,
      version,
    );
    if (!row) return undefined;
    return row.scale === null ? null : decode<NewPaper['scale']>(row.scale);
  }
  async create(scope: Scope, key: string, digest: string, input: NewPaper, review: PaperReview) {
    const existing = await this.db.one<{ id: string; digest: string }>(
      'SELECT s.id,create_digest AS digest' + scoped + ' AND create_key=$3',
      scope.doc,
      scope.version,
      key,
    );
    if (existing) {
      if (existing.digest !== digest) throw new ApplicationError('conflict', 'Upload changed.');
      return { id: existing.id, created: false };
    }
    const scale = await this.profile(scope);
    if (scale === undefined)
      await this.db.run(
        'INSERT INTO grading_profiles(revision_id,scale) VALUES($1,$2)',
        scope.version,
        input.scale === null ? null : encode(input.scale),
      );
    else if (encode(scale) !== encode(input.scale))
      throw new ApplicationError('conflict', 'Refresh the grading scale.');
    const id = randomUUID();
    const result = await this.db.run(
      `INSERT INTO grading_submissions(id,revision_id,paper_code,create_key,create_digest,state,run_key,run_base_edit,claim_id,started,extracted_text,answers,review,student_name,exam_date) VALUES($1,$2,$3,$4,$5,'grading',$4,0,$4,now(),$6,$7,$8,$9,$10) ON CONFLICT DO NOTHING`,
      id,
      scope.version,
      input.paperCode,
      key,
      digest,
      input.extractedText,
      encode(input.answers),
      encode(review),
      input.header?.studentName ?? '',
      input.header?.examDate ?? null,
    );
    if (!result.changes) throw new ApplicationError('conflict', 'Choose another paper code.');
    return { id, created: true };
  }
  list({ doc, version }: Scope) {
    return this.db.all<ListRecord>(
      'SELECT ' +
        summary +
        `,(SELECT coalesce(json_agg(json_build_object('criterionId',a->>'criterionId','points',a->'points')), '[]')::jsonb
            FROM json_array_elements(review->'suggestions') a) AS proposals,
          (SELECT coalesce(json_agg(json_build_object('criterionId',d->>'criterionId','points',d->'points')), '[]')::jsonb
            FROM json_array_elements(review->'decisions') d) AS awards` +
        scoped +
        ' ORDER BY updated DESC,s.id',
      doc,
      version,
    );
  }
  async read({ doc, version }: Scope, id: string, lock = false) {
    const row = await this.db.one<RecordData>(
      'SELECT ' +
        summary +
        `,extracted_text AS "extractedText",answers::jsonb,review::jsonb,run_key AS "runKey",run_base_edit AS base,claim_id AS claim,create_digest AS digest` +
        scoped +
        ' AND s.id=$3' +
        (lock ? ' FOR UPDATE OF s' : ''),
      doc,
      version,
      id,
    );
    if (!row) throw new ApplicationError('missing', 'Paper not found.');
    return row;
  }
  async identify(scope: Scope, id: string, input: PaperIdentity) {
    const { link, studentName, examDate } = input;
    let studentId: string | null = null;
    if (link.action !== 'clear') {
      const doc = await this.db.one<{ class_id: string | null }>(
        'SELECT class_id FROM documents WHERE id=$1 FOR SHARE',
        scope.doc,
      );
      if (!doc || (doc.class_id && doc.class_id !== link.classId))
        throw new ApplicationError('conflict', 'Check the class assigned to this exam.');
      const room = await this.db.one<{ archived: number }>(
        'SELECT archived FROM classrooms WHERE id=$1 FOR UPDATE',
        link.classId,
      );
      if (!room || room.archived) throw new ApplicationError('invalid', 'Select an active class.');
      if (link.action === 'link') {
        const student = await this.db.one(
          'SELECT id FROM class_students WHERE id=$1 AND class_id=$2',
          link.studentId,
          link.classId,
        );
        if (!student) throw new ApplicationError('invalid', 'Choose a student from this class.');
        studentId = link.studentId;
      } else {
        const duplicate = await this.db.one(
          'SELECT id FROM class_students WHERE class_id=$1 AND lower(name)=lower($2)',
          link.classId,
          studentName,
        );
        if (duplicate) throw new ApplicationError('conflict', 'Choose an existing student with this name.');
        studentId = randomUUID();
        await this.db.run(
          'INSERT INTO class_students(id,class_id,name) VALUES($1,$2,$3)',
          studentId,
          link.classId,
          studentName,
        );
      }
    }
    await this.db.run(
      'UPDATE grading_submissions SET student_name=$1,exam_date=$2,student_id=$3,edit=edit+1,updated=now() WHERE id=$4',
      studentName,
      examDate,
      studentId,
      id,
    );
  }
  async save(r: RecordData) {
    const result = await this.db.run(
      `UPDATE grading_submissions SET state=$1,review=$2,run_key=$3,run_base_edit=$4,final_score=$5,finalized=$6,edit=edit+1,updated=now(),claim_id=CASE WHEN $1='grading' THEN $3::uuid END,started=CASE WHEN $1='grading' AND claim_id IS NULL THEN now() ELSE started END WHERE id=$7 AND edit=$8 AND claim_id IS NOT DISTINCT FROM $9::uuid AND ($9::uuid IS NULL OR (state='grading' AND run_key=$3))`,
      r.state,
      encode(r.review),
      r.runKey,
      r.base,
      r.finalScore ? encode(r.finalScore) : null,
      r.finalized,
      r.id,
      r.edit,
      r.claim,
    );
    return !!result.changes;
  }
  async remove({ doc, version }: Scope, id: string) {
    await this.db.run(
      'DELETE FROM grading_submissions USING revisions r WHERE r.doc_id=$1 AND r.id=$2 AND revision_id=r.id AND grading_submissions.id=$3',
      doc,
      version,
      id,
    );
    await this.db.run(
      'DELETE FROM grading_profiles WHERE revision_id=$1 AND NOT EXISTS(SELECT 1 FROM grading_submissions WHERE revision_id=$1)',
      version,
    );
  }
  async recover() {
    await this.db.run(
      "UPDATE grading_submissions SET state='failed',claim_id=NULL,edit=edit+1,updated=now() WHERE state IN ('grading','queued')",
    );
  }
}
