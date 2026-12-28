import { BulkDelete } from '../../shared/data-table/bulk-delete';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmField, HlmInput } from '../../shared/helm/hlm-field';
import { DataTable, type TableColumn, type TableMenuAction } from '../../shared/data-table/data-table';
import { interfaceLocale } from '../../core/i18n/locale';
import { TeacherDialog } from '../../shared/teacher-dialog/teacher-dialog';
import { ClassroomsApi } from './classrooms-api';
import { viewChild, ChangeDetectionStrategy, Component, computed, inject, input, resource, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { Classroom, Student } from '../../../../../../libs/contracts/src';
import { PageHeader } from '../../shared/studio-ui';
import { studentCopy } from './student-copy';

type StudentRow = Student & { title: string };

@Component({
  selector: 'studio-class-students',
  imports: [BulkDelete, DataTable, FormsModule, PageHeader, TeacherDialog, HlmButton, HlmField, HlmInput],
  templateUrl: './class-students.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassStudents {
  private readonly table = viewChild(DataTable);
  protected readonly deleteLabel = $localize`:@@deleteStudents:Delete selected students`;
  protected readonly deleteItem = (item: StudentRow) => this.api.removeStudent(this.classroom().id, item);
  protected readonly studentLabel = (item: StudentRow) => item.title + ' · ' + item.id.slice(0, 8);
  protected itemsRemoved(deleted: readonly StudentRow[]) {
    for (const item of deleted) this.table()?.deselect(item.id);
    const ids = new Set(deleted.map(item => item.id));
    this.roster.update(rows => rows?.filter(item => !ids.has(item.id)));
  }

  readonly classroom = input.required<Classroom>();
  private readonly api = inject(ClassroomsApi);
  protected readonly t = studentCopy;
  protected readonly query = signal('');
  protected readonly roster = resource({
    params: () => this.classroom().id,
    loader: ({ params }) => this.api.students(params),
  });
  protected readonly rows = computed(() =>
    (this.roster.hasValue() ? this.roster.value() : []).map((s) => ({ ...s, title: s.name })),
  );
  protected readonly results = computed(() => {
    const term = this.query().trim().toLowerCase();
    return this.rows().filter((s) => s.name.toLowerCase().includes(term) || s.id.slice(0, 8).includes(term));
  });
  protected readonly columns: TableColumn<StudentRow>[] = [
    { id: 'title', label: this.t.studentName, value: (s) => s.name },
    { id: 'code', label: this.t.studentCode, optional: true, width: '9rem', value: (s) => s.id.slice(0, 8) },
    { id: 'count', label: this.t.paperCount, alignEnd: true, width: '8rem', value: (s) => s.paperCount },
    { id: 'date', label: this.t.lastExam, alignEnd: true, width: '12rem', value: (s) => s.lastExamDate ?? '' },
  ];
  protected readonly actions = (row: StudentRow): TableMenuAction[] => [
    { label: this.t.renameStudent, disabled: this.classroom().archived, run: () => this.open(row) },
  ];
  protected readonly form = signal<{ id?: string; name: string } | null>(null);
  protected readonly saving = signal(false);
  protected readonly failed = signal(false);
  protected readonly date = new Intl.DateTimeFormat(interfaceLocale, { timeZone: 'UTC' });
  protected readonly parseDate = Date.parse;
  protected open(student?: Student) {
    if (this.classroom().archived) return;
    this.failed.set(false);
    this.form.set({ id: student?.id, name: student?.name ?? '' });
  }
  protected async save() {
    const entry = this.form();
    if (!entry?.name.trim() || this.saving()) return;
    this.saving.set(true);
    try {
      const students = await this.api.saveStudent(this.classroom().id, entry.name.trim(), entry.id);
      this.roster.set(students);
      this.query.set('');
      this.form.set(null);
    } catch {
      this.failed.set(true);
    } finally {
      this.saving.set(false);
    }
  }
}
