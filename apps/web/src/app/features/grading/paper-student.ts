import { FormsModule } from '@angular/forms';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmField, HlmInput, HlmNativeSelect } from '../../shared/helm/hlm-field';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  resource,
  signal,
} from '@angular/core';
import type { SubmissionRow, Student, DocumentContext } from '../../../../../../libs/contracts/src';
import { TeacherDialog } from '../../shared/teacher-dialog/teacher-dialog';
import { ClassroomsApi } from '../classrooms/classrooms-api';
import { studentCopy } from '../classrooms/student-copy';
import { GradingStore } from './grading-store';

@Component({
  selector: 'studio-paper-student',
  imports: [TeacherDialog, FormsModule, HlmButton, HlmInput, HlmNativeSelect, HlmField],
  templateUrl: './paper-student.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaperStudent {
  readonly paper = input.required<SubmissionRow>();
  readonly context = input<DocumentContext | null>(null);
  readonly closed = output();
  private readonly api = inject(ClassroomsApi);
  protected readonly store = inject(GradingStore);
  protected readonly t = studentCopy;
  protected readonly name = linkedSignal(() => this.paper().studentName);
  protected readonly date = linkedSignal(() => this.paper().examDate ?? '');
  protected readonly classId = linkedSignal(() => this.context()?.classId ?? this.paper().linkedClassId ?? '');
  protected readonly classes = resource({
    params: () => (this.context() ? undefined : true),
    loader: () => this.api.list().then((rows) => rows.filter((r) => !r.archived)),
  });
  protected readonly students = resource({
    params: () => this.classId() || undefined,
    loader: ({ params }) => this.api.students(params),
  });
  protected readonly matches = computed(() => {
    const people = this.students.hasValue() ? this.students.value() : [];
    const name = this.name().trim().toLowerCase();
    return people.filter((person) => person.name.toLowerCase() === name);
  });
  protected readonly others = computed(() => {
    const matches = new Set(this.matches().map((student) => student.id));
    return (this.students.hasValue() ? this.students.value() : []).filter((person) => !matches.has(person.id));
  });
  protected readonly choice = linkedSignal(() => {
    const p = this.paper();
    const classId = this.classId();
    if (!classId || !this.students.hasValue()) return '';
    if (p.studentId && p.linkedClassId === classId) return p.studentId;
    const matches = this.matches();
    if (matches.length === 1) return matches[0].id;
    return matches.length > 1 ? 'choose' : this.name().trim() ? 'new' : '';
  });
  protected readonly error = signal('');
  protected studentLabel(person: Student) {
    return person.name + ' · ' + person.id.slice(0, 8);
  }
  protected async save() {
    const paper = this.paper();
    const classId = this.classId();
    const selected = this.choice();
    if (this.store.busy() || selected === 'choose') return;
    const success = await this.store.identify(paper.id, {
      studentName: this.name().trim(),
      examDate: this.date() || null,
      edit: paper.edit,
      link:
        !classId || !selected
          ? { action: 'clear' }
          : selected === 'new'
            ? { action: 'add', classId }
            : { action: 'link', classId, studentId: selected },
    });
    if (success) this.closed.emit();
    else {
      this.error.set(this.store.error());
      this.students.reload();
    }
  }
}
