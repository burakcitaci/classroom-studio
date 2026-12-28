import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmField, HlmNativeSelect, HlmCheckbox } from '../../shared/helm/hlm-field';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  initialSettings,
  isExamPlan,
  sourceLimit,
  type ClassDocumentSelection,
  type ClassroomSummary,
  type DocumentContextInput,
  type Lesson,
} from '../../../../../../libs/contracts/src';
import { ui } from '../../core/i18n/ui-messages';
import { designCopy } from '../../shared/studio-ui';
import { TeacherDialog } from '../../shared/teacher-dialog/teacher-dialog';
import { ClassroomsApi } from '../classrooms/classrooms-api';
import { WorkspaceStore } from '../workspace/workspace-store';

@Component({
  selector: 'studio-create-document',
  imports: [HlmCheckbox, HlmButton, HlmField, HlmNativeSelect, FormsModule, TeacherDialog],
  templateUrl: './create-document.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreateDocument {
  readonly destination = input<{ context: DocumentContextInput; label: string }>();
  readonly closed = output<void>();
  private readonly workspace = inject(WorkspaceStore);
  private readonly api = inject(ClassroomsApi);
  protected readonly ui = ui;
  protected readonly copy = designCopy;
  protected get vm() {
    return this.workspace.view;
  }
  readonly preferExam = input(false);
  protected readonly kind = linkedSignal(() => {
    const types = this.vm.documentTypes.items();
    const exam = this.preferExam() && types.find(documentType => isExamPlan({ ...initialSettings().brief, documentType }));
    return (exam || types[0])?.id ?? '';
  });
  protected readonly classId = signal('');
  protected lessonId = '';
  protected readonly classes = signal<ClassroomSummary[]>([]);
  protected readonly lessons = signal<Lesson[]>([]);
  protected readonly loading = signal(false);
  protected readonly loadingClasses = signal(false);
  protected readonly error = signal('');
  protected readonly locationError = signal('');
  protected readonly library = this.api.watchLibrary(
    computed(() => (this.destination()?.context.classId ?? this.classId()) || undefined),
  );
  protected readonly topics = computed(() => (this.library.hasValue() ? this.library.value().topics : []));
  private readonly materials = computed(() => (this.library.hasValue() ? this.library.value().materials : []));
  protected readonly allTopics = signal(false);
  protected readonly topicIds = signal<string[]>([]);
  protected readonly scopeIds = computed(() =>
    this.allTopics() ? this.topics().map((topic) => topic.id) : this.topicIds(),
  );
  protected readonly formatId = signal('');
  protected readonly formats = computed(() =>
    this.materials().filter((item) => item.type === 'file' && item.status === 'ready'),
  );
  private readonly preferences = signal<Record<string, boolean>>({});
  protected readonly sourceLimit = sourceLimit;
  protected readonly candidates = computed(() => {
    const scope = this.allTopics() ? [] : this.topicIds();
    return this.materials().filter(
      (item) => item.id !== this.formatId() && (!scope.length || item.topicIds.some((id) => scope.includes(id))),
    );
  });
  protected readonly chooseManually = computed(
    () =>
      !!this.scopeIds().length &&
      this.candidates().filter((item) => item.status !== 'error').length > sourceLimit - Number(!!this.formatId()),
  );
  protected readonly selectedSources = computed(() =>
    this.candidates().filter(
      (item) =>
        item.status === 'ready' &&
        (this.preferences()[item.id] ?? (!!this.scopeIds().length && !this.chooseManually())),
    ),
  );
  protected readonly selectedCount = computed(() => this.selectedSources().length + Number(!!this.formatId()));

  protected async openLocations(event: Event) {
    if (!(event.target as HTMLDetailsElement).open || this.classes().length || this.loadingClasses()) return;
    this.loadingClasses.set(true);
    this.locationError.set('');
    try {
      this.classes.set((await this.api.list()).filter((item) => !item.archived));
    } catch (error) {
      this.showLocationError(error);
    } finally {
      this.loadingClasses.set(false);
    }
  }

  protected async chooseClass(id: string) {
    this.classId.set(id);
    this.lessonId = '';
    this.allTopics.set(false);
    this.topicIds.set([]);
    this.preferences.set({});
    this.formatId.set('');
    this.lessons.set([]);
    this.locationError.set('');
    this.loading.set(!!id);
    if (!id) return;
    try {
      const detail = await this.api.detail(id);
      if (id === this.classId()) this.lessons.set(detail.lessons);
    } catch (error) {
      if (id === this.classId()) this.showLocationError(error);
    } finally {
      if (id === this.classId()) this.loading.set(false);
    }
  }

  protected toggleTopic(id: string, checked: boolean) {
    const scope = this.scopeIds();
    this.topicIds.set(checked ? [...scope, id] : scope.filter((topic) => topic !== id));
    this.allTopics.set(false);
  }

  protected chooseAllTopics(checked: boolean) {
    this.allTopics.set(checked);
    this.topicIds.set([]);
  }

  protected toggleSource(id: string, checked: boolean) {
    this.preferences.update((choices) => ({ ...choices, [id]: checked }));
  }

  protected selectedSource(id: string) {
    return this.selectedSources().some((item) => item.id === id);
  }

  protected manageTypes() {
    this.closed.emit();
    void this.vm.openTypes(true);
  }

  protected async submit() {
    if (this.vm.busy || this.loading() || !this.kind() || this.selectedCount() > sourceLimit) return;
    this.error.set('');
    const context =
      this.destination()?.context ??
      (this.classId() ? { classId: this.classId(), lessonId: this.lessonId || null } : undefined);
    const materials: ClassDocumentSelection['materials'] = this.selectedSources().map((item) => ({
      id: item.id,
      role: 'content',
    }));
    if (this.formatId()) materials.push({ id: this.formatId(), role: 'format' });
    const selection: ClassDocumentSelection = { topics: this.allTopics() ? 'all' : this.topicIds(), materials };
    const includeSelection = selection.topics.length || materials.length;
    if (await this.vm.create(this.kind(), false, context, includeSelection ? selection : undefined)) this.closed.emit();
    else this.error.set(this.vm.error || $localize`:@@ui_0f40473ce3e0:Could not create the document.`);
  }

  private showLocationError(error: unknown) {
    this.locationError.set(
      error instanceof Error ? error.message : $localize`:@@ui_c3965316d97f:Could not load classes.`,
    );
  }
}
