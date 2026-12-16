import { DataTable, type TableColumn, type TableMenuAction } from '../../shared/data-table/data-table';
import { downloadJson } from '../../shared/data-table/download-json';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmField, HlmInput, HlmNativeSelect, HlmTextarea } from '../../shared/helm/hlm-field';
import { HlmBadge } from '../../shared/helm/hlm-badge';
import { ChangeDetectionStrategy, Component, computed, inject, input, output, signal, viewChild, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  documentTypeInputSchema,
  type DocumentType,
  type DocumentTypeInput,
} from '../../../../../../libs/contracts/src';
import { TeacherDialog } from '../../shared/teacher-dialog/teacher-dialog';
import { HlmSheet } from '../../shared/helm/hlm-sheet';
import { Icon } from '../../shared/icon/icon';
import { Notifications } from '../../core/notifications';
import { DocumentTypesStore } from './document-types.store';
import { NgTemplateOutlet } from '@angular/common';
import { ui } from '../../core/i18n/ui-messages';
import { designCopy } from '../../shared/studio-ui';
import { interfaceLocale } from '../../core/i18n/locale';

@Component({
  selector: 'studio-document-types-manager',
  imports: [
    DataTable,
    HlmButton,
    HlmBadge,
    HlmField,
    HlmInput,
    HlmNativeSelect,
    HlmTextarea,
    FormsModule,
    TeacherDialog,
    HlmSheet,
    Icon,
    NgTemplateOutlet,
  ],
  templateUrl: './document-types-manager.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentTypesManager implements OnInit {
  readonly closed = output<void>();
  readonly embedded = input(false);
  protected readonly ui = ui;
  protected readonly deleteTargets = signal<readonly DocumentType[]>([]);
  protected readonly deleteSelectedLabel = $localize`:@@typeDeleteSelected:Delete selected types`;
  protected closeSheet() {
    if (!this.busy()) this.resetSheet();
  }
  protected readonly copy = designCopy;
  protected readonly types = inject(DocumentTypesStore);
  private readonly notifications = inject(Notifications);
  protected current?: DocumentType;
  protected readonly form = signal<DocumentTypeInput | null>(null);
  protected readonly busy = signal(false);
  protected readonly error = signal('');
  protected readonly query = signal('');
  protected readonly audience = signal<'all' | DocumentType['audience']>('all');
  private readonly table = viewChild(DataTable);
  protected readonly heading = $localize`:@@documentTypes:Document types`;
  protected readonly searchLabel = $localize`:@@typeSearch:Search type names`;
  protected readonly rowActionsLabel = $localize`:@@typeRowActions:Type actions`;
  protected readonly bulkActionsLabel = $localize`:@@typeBulkActions:Selected document type actions`;
  protected readonly pagesLabel = $localize`:@@typePages:Document type pages`;
  protected readonly viewActions = computed<readonly TableMenuAction[]>(() => [
    { label: $localize`:@@typeExample:Start with Erwartungshorizont`, run: () => this.example() },
    { label: $localize`:@@typesRefresh:Refresh types`, disabled: this.types.loading(), run: () => void this.types.load() },
  ]);
  protected readonly rowActions = (type: DocumentType): readonly TableMenuAction[] => [
    { label: $localize`:@@typeEdit:Edit type`, icon: 'edit', run: () => this.edit(type) },
    { label: this.copy.deleteType, icon: 'trash', destructive: true, run: () => this.askToDelete(type) },
  ];
  protected readonly columns: readonly TableColumn<DocumentType>[] = [
    { id: 'title', label: $localize`:@@typeName:Type name`, sortLabel: $localize`:@@typeSortName:Type name (A–Z)`, value: (type) => type.title },
    { id: 'audience', label: $localize`:@@typeAudience:Output`, width: '12.5rem', cellClass: 'type-output-cell', value: (type) => this.outputLabel(type) },
    { id: 'guidance', label: $localize`:@@typeGuidance:Reusable guidance`, optional: true },
    { id: 'updated', label: ui('Updated'), sortLabel: $localize`:@@typeSortUpdated:Recently updated`, width: '116px', optional: true, sortDirection: 'descending', value: (type) => Date.parse(type.updated) },
  ];
  private readonly dateFormat = new Intl.DateTimeFormat(interfaceLocale, { dateStyle: 'medium' });
  protected readonly filtered = computed(() => {
    const query = this.query().trim().toLocaleLowerCase(interfaceLocale);
    const audience = this.audience();
    return this.types.items().filter((type) =>
      (!query || type.title.toLocaleLowerCase(interfaceLocale).includes(query)) &&
      (audience === 'all' || type.audience === audience),
    );
  });

  protected outputLabel(type: DocumentType) {
    return ui(type.audience === 'teacher' ? 'Teacher copy' : 'Student copy');
  }

  protected formatDate(value: string) {
    return this.dateFormat.format(new Date(value));
  }

  ngOnInit() {
    void this.types.load();
  }
  protected edit(type?: DocumentType) {
    this.deleteTargets.set([]);
    this.current = type;
    this.error.set('');
    this.form.set(
      type
        ? { title: type.title, guidance: type.guidance, audience: type.audience }
        : { title: '', guidance: '', audience: 'student' },
    );
  }
  protected example() {
    this.current = undefined;
    this.error.set('');
    this.form.set({
      title: 'Erwartungshorizont',
      audience: 'teacher',
      guidance:
        'Erstelle einen Erwartungshorizont mit Musterlösungen und transparenter Punkteverteilung für jede Teilaufgabe. Nutze die ausgewählten Aufgaben als Grundlage. Nenne wesentliche Bewertungskriterien und zulässige Lösungsalternativen. Fehlen wichtige Angaben, kennzeichne sie als Prüfhinweis.',
    });
  }
  protected askToDelete(type: DocumentType) {
    this.current = type;
    this.error.set('');
    this.deleteTargets.set([type]);
  }
  protected askToDeleteSelection(types: readonly DocumentType[]) {
    this.current = undefined;
    this.error.set('');
    this.deleteTargets.set(types);
  }
  protected exportSelection(types: readonly DocumentType[]) {
    const templates = types.map(({ title, guidance, audience }) => ({ title, guidance, audience }));
    downloadJson('classroom-studio-document-types.json', templates);
  }
  protected cancelDelete() {
    if (!this.form()) this.resetSheet();
    else {
      this.error.set('');
      this.deleteTargets.set([]);
    }
  }
  protected async save() {
    if (this.busy()) return;
    const parsed = documentTypeInputSchema.safeParse(this.form());
    if (!parsed.success) {
      this.error.set($localize`:@@typeFieldsRequired:Enter a name and reusable guidance for this type.`);
      return;
    }
    this.busy.set(true);
    this.error.set('');
    try {
      await this.types.save(parsed.data, this.current);
      this.notifications.success($localize`:@@typeSaved:Document type saved.`);
      this.resetSheet();
    } catch (error) {
      this.error.set(
        error instanceof Error ? error.message : $localize`:@@typeSaveError:Could not save the document type.`,
      );
    } finally {
      this.busy.set(false);
    }
  }
  private resetSheet() {
    this.form.set(null);
    this.current = undefined;
    this.deleteTargets.set([]);
    this.error.set('');
  }
  protected async archive() {
    const targets = this.deleteTargets();
    if (this.busy() || !targets.length) return;
    this.busy.set(true);
    this.error.set('');
    const failures: DocumentType[] = [];
    let firstError: unknown;
    try {
      for (const type of targets) {
        try {
          await this.types.archive(type);
          this.table()?.deselect(type.id);
        } catch (error) {
          firstError ??= error;
          failures.push(type);
        }
      }
      const deleted = targets.length - failures.length;
      if (failures.length) {
        this.deleteTargets.set(failures);
        const detail = firstError instanceof Error ? firstError.message : '';
        const message = this.current
          ? detail || $localize`:@@typeDeleteError:Could not delete the document type.`
          : $localize`:@@typeDeletePartial:Deleted ${deleted}:deleted: of ${targets.length}:total:. The remaining types are still selected.`;
        this.error.set(!this.current && detail ? message + ' ' + detail : message);
        return;
      }
      this.notifications.success(this.current
        ? this.copy.typeDeleted
        : $localize`:@@typesDeleted:Deleted ${deleted}:deleted: from the document type picker.`);
      this.resetSheet();
    } finally {
      this.busy.set(false);
    }
  }
}
