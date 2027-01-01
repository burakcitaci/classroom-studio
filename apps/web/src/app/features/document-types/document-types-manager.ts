import { DataTable, type TableColumn, type TableMenuAction } from '../../shared/data-table/data-table';
import { downloadJson } from '../../shared/data-table/download-json';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmField, HlmInput, HlmNativeSelect, HlmTextarea } from '../../shared/helm/hlm-field';
import { HlmBadge } from '../../shared/helm/hlm-badge';
import { ChangeDetectionStrategy, Component, computed, inject, input, output, signal, viewChild, type OnDestroy, type OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  documentTypeInputSchema,
  type DocumentTypeGuidanceResponse,
  emptyCurriculum,
  type DocumentType,
  type DocumentTypeInput,
  type AuditRecord,
} from '../../../../../../libs/contracts/src';
import { TeacherDialog } from '../../shared/teacher-dialog/teacher-dialog';
import { AuditApi } from '../audit/audit-api';
import { AuditDetailSheet } from '../audit/audit-detail-sheet';
import { HlmSheet } from '../../shared/helm/hlm-sheet';
import { Icon } from '../../shared/icon/icon';
import { Notifications } from '../../core/notifications';
import { DocumentTypesStore } from './document-types.store';
import { NgTemplateOutlet } from '@angular/common';
import { ui } from '../../core/i18n/ui-messages';
import { designCopy } from '../../shared/studio-ui';
import { interfaceLocale } from '../../core/i18n/locale';
import { StudioApi } from '../../core/studio-api';
import type { TeacherSource } from '../sources/teacher-library-page';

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
    AuditDetailSheet,
  ],
  templateUrl: './document-types-manager.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentTypesManager implements OnInit, OnDestroy {
  readonly closed = output<void>();
  readonly embedded = input(false);
  protected readonly ui = ui;
  protected readonly deleteTargets = signal<readonly DocumentType[]>([]);
  protected readonly deleteSelectedLabel = $localize`:@@typeDeleteSelected:Delete selected types`;
  protected closeSheet() {
    if (!this.busy() && !this.guidancePicker()) this.resetSheet();
  }
  protected readonly copy = designCopy;
  protected readonly types = inject(DocumentTypesStore);
  private readonly notifications = inject(Notifications);
  private readonly api = inject(StudioApi);
  private readonly auditApi = inject(AuditApi);
  private readonly viewActivityLabel = ui('View audit');
  protected current?: DocumentType;
  protected readonly form = signal<DocumentTypeInput | null>(null);
  protected readonly sheetVisible = signal(true);
  protected readonly busy = signal(false);
  protected readonly error = signal('');
  protected readonly guidancePicker = signal(false);
  protected readonly guidanceSources = signal<TeacherSource[]>([]);
  protected readonly guidanceProvider = signal<'demo' | 'ollama' | null>(null);
  protected readonly guidanceModels = signal<string[]>([]);
  protected readonly guidanceModelError = signal('');
  protected guidanceModel = '';
  protected readonly sourceNeedsAttention = $localize`:@@teacherLibraryError:Needs attention`;
  protected readonly sourceProcessing = $localize`:@@teacherLibraryProcessing:Processing file…`;
  protected readonly guidanceError = signal('');
  protected readonly guidanceBusy = signal(false);
  protected readonly guidanceProposal = signal<string | null>(null);
  protected readonly activityRecord = signal<AuditRecord | undefined>(undefined);
  protected readonly activityListOpen = signal(false);
  protected readonly activityItems = signal<AuditRecord[]>([]);
  protected readonly activityLoading = signal(false);
  protected readonly activityError = signal('');
  protected readonly activityHasMore = signal(false);
  private activityPage = 0;
  private activityFromList = false;
  protected readonly activityTitle = $localize`:@@typeGuidanceAuditTitle:Document type AI protocols`;
  protected readonly guidancePickerDescription = $localize`:@@typeGuidanceSourceHelp:Choose a source, then generate a proposal. Review it before replacing the current guidance and saving the type.`;
  protected sourceId = '';
  private guidanceSession = 0;
  private guidanceStartedAt = 0;
  private guidanceRequest?: AbortController;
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
  ngOnDestroy() {
    this.cancelGuidance();
  }
  protected edit(type?: DocumentType) {
    this.cancelGuidance();
    this.sheetVisible.set(true);
    this.deleteTargets.set([]);
    this.current = type;
    this.error.set('');
    this.form.set(
      type
        ? { title: type.title, guidance: type.guidance, audience: type.audience,
            curriculum: structuredClone(type.curriculum ?? emptyCurriculum()) }
        : { title: '', guidance: '', audience: 'student', curriculum: emptyCurriculum() },
    );
  }
  protected example() {
    this.cancelGuidance();
    this.sheetVisible.set(true);
    this.current = undefined;
    this.error.set('');
    this.form.set({
      title: 'Erwartungshorizont',
      audience: 'teacher',
      guidance:
        'Erstelle einen Erwartungshorizont mit Musterlösungen und transparenter Punkteverteilung für jede Teilaufgabe. Nutze die ausgewählten Aufgaben als Grundlage. Nenne wesentliche Bewertungskriterien und zulässige Lösungsalternativen. Fehlen wichtige Angaben, kennzeichne sie als Prüfhinweis.',
      curriculum: emptyCurriculum(),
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
    const templates = types.map(({ title, guidance, audience, curriculum }) => ({ title, guidance, audience, curriculum }));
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
    if (this.busy() || this.guidanceBusy() || this.guidancePicker()) return;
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
    this.cancelGuidance();
    this.sheetVisible.set(true);
    this.form.set(null);
    this.current = undefined;
    this.deleteTargets.set([]);
    this.error.set('');
  }

  protected async openGuidancePicker() {
    const session = ++this.guidanceSession;
    this.guidancePicker.set(true);
    this.guidanceError.set('');
    this.guidanceProposal.set(null);
    this.sourceId = '';
    this.guidanceProvider.set(null);
    this.guidanceModels.set([]);
    this.guidanceModelError.set('');
    this.guidanceModel = '';
    this.guidanceBusy.set(true);
    try {
      const [sources, status] = await Promise.all([
        this.api.request<TeacherSource[]>('/library'),
        this.api.request<{ provider: 'demo' | 'ollama'; model: string }>('/status'),
      ]);
      if (session === this.guidanceSession) {
        this.guidanceSources.set(sources.filter((source) => !source.archived && !source.material_id));
        this.guidanceProvider.set(status.provider);
        if (status.provider === 'ollama') await this.loadGuidanceModels(status.model);
      }
    } catch (error) {
      if (session === this.guidanceSession)
        this.guidanceError.set(error instanceof Error ? error.message : String(error));
    } finally {
      if (session === this.guidanceSession) this.guidanceBusy.set(false);
    }
  }

  protected async loadGuidanceModels(preferred = '') {
    const session = this.guidanceSession;
    this.guidanceBusy.set(true);
    this.guidanceModelError.set('');
    try {
      const models = await this.api.request<string[]>('/models');
      if (session !== this.guidanceSession) return;
      this.guidanceModels.set(models);
      this.guidanceModel = models.includes(this.guidanceModel)
        ? this.guidanceModel
        : models.includes(preferred) ? preferred : models[0] ?? '';
      if (!models.length)
        this.guidanceModelError.set($localize`:@@typeGuidanceNoModels:No local text generation models found in Ollama.`);
    } catch (error) {
      if (session === this.guidanceSession)
        this.guidanceModelError.set(error instanceof Error ? error.message : String(error));
    } finally {
      if (session === this.guidanceSession) this.guidanceBusy.set(false);
    }
  }

  protected chooseGuidanceSource(id: string) {
    this.sourceId = id;
    this.guidanceProposal.set(null);
    this.guidanceError.set('');
  }

  protected async generateGuidance() {
    const id = this.sourceId;
    const entry = this.form();
    if (!id || !entry || this.guidanceBusy() || !this.guidanceProvider() ||
      (this.guidanceProvider() === 'ollama' && !this.guidanceModels().includes(this.guidanceModel))) return;
    const title = entry.title;
    const currentGuidance = entry.guidance;
    const session = this.guidanceSession;
    const request = new AbortController();
    this.guidanceRequest = request;
    this.guidanceStartedAt = Date.now();
    this.guidanceBusy.set(true);
    this.guidanceError.set('');
    this.guidancePicker.set(false);
    this.sheetVisible.set(false);
    this.notifications.loading($localize`:@@typeGuidanceGenerating:Generating reusable guidance from the selected source…`, {
      id: 'document-type-guidance',
      action: { label: this.viewActivityLabel, onClick: () => void this.openGuidanceActivity(title) },
      cancel: { label: ui('Cancel'), onClick: () => this.cancelGuidance() },
    });
    try {
      const response = await this.api.request<DocumentTypeGuidanceResponse>('/document-types/guidance/suggest', {
        method: 'POST',
        body: { sourceId: id, title, currentGuidance,
          ...(this.guidanceProvider() === 'ollama' ? { model: this.guidanceModel } : {}) },
        signal: request.signal,
      });
      if (session === this.guidanceSession && this.form() === entry) {
        if (entry.title !== title || entry.guidance !== currentGuidance) {
          this.notifications.error($localize`:@@typeGuidanceDraftChanged:The type changed during generation. Generate a new proposal.`, {
            id: 'document-type-guidance',
          });
        } else {
          this.guidanceProposal.set(response.guidance);
          this.notifications.success($localize`:@@typeGuidanceReady:Guidance proposal ready to review.`, {
            id: 'document-type-guidance',
            duration: Infinity,
            action: {
              label: $localize`:@@typeGuidanceReviewAction:Review`,
              onClick: () => this.sheetVisible.set(true),
            },
            cancel: { label: this.viewActivityLabel, onClick: () => void this.openGuidanceActivity(title) },
          });
        }
      }
    } catch (error) {
      if (session === this.guidanceSession && !request.signal.aborted) {
        this.notifications.error($localize`:@@typeGuidanceFailed:Could not generate guidance from this source.`, {
          id: 'document-type-guidance',
          description: error instanceof Error ? error.message : String(error),
          action: {
            label: $localize`:@@typeGuidanceReturn:Return to type`,
            onClick: () => this.sheetVisible.set(true),
          },
          cancel: { label: this.viewActivityLabel, onClick: () => void this.openGuidanceActivity(title) },
        });
      }
    } finally {
      if (session === this.guidanceSession) {
        this.guidanceRequest = undefined;
        this.guidanceBusy.set(false);
      }
    }
  }

  private async openGuidanceActivity(title: string) {
    try {
      let record: AuditRecord | undefined;
      for (let attempt = 0; attempt < 8 && !record; attempt++) {
        const page = await this.auditApi.search({ query: title, page: 1, pageSize: 10,
          sort: 'created', direction: 'descending' });
        record = page.items.find((item) => item.activityKind === 'documentTypeGuidance' && item.title === title &&
          Date.parse(item.created) >= this.guidanceStartedAt - 1000);
        if (!record) await new Promise((resolve) => setTimeout(resolve, 200));
      }
      if (!record) {
        this.notifications.error($localize`:@@typeGuidanceAuditMissing:The generation protocol is not available yet. Try again shortly.`);
        return;
      }
      this.sheetVisible.set(false);
      this.activityRecord.set(record);
    } catch (error) {
      this.notifications.error(error instanceof Error ? error.message : String(error));
    }
  }

  protected closeGuidanceActivity() {
    this.activityRecord.set(undefined);
    if (this.activityFromList) {
      this.activityFromList = false;
      this.activityListOpen.set(true);
      return;
    }
    if (this.guidanceBusy()) {
      this.notifications.loading($localize`:@@typeGuidanceGenerating:Generating reusable guidance from the selected source…`, {
        id: 'document-type-guidance',
        action: { label: this.viewActivityLabel, onClick: () => void this.openGuidanceActivity(this.form()?.title ?? '') },
        cancel: { label: ui('Cancel'), onClick: () => this.cancelGuidance() },
      });
    } else {
      this.sheetVisible.set(true);
    }
  }

  protected openActivityList() {
    this.activityListOpen.set(true);
    this.activityItems.set([]);
    this.activityPage = 0;
    void this.loadActivityPage();
  }

  protected closeActivityList() {
    this.activityListOpen.set(false);
  }

  protected showActivity(record: AuditRecord) {
    this.activityFromList = true;
    this.activityListOpen.set(false);
    this.activityRecord.set(record);
  }

  protected async loadActivityPage() {
    if (this.activityLoading()) return;
    this.activityLoading.set(true);
    this.activityError.set('');
    try {
      const page = await this.auditApi.search({ query: '', activityKind: 'documentTypeGuidance',
        page: this.activityPage + 1, pageSize: 10, sort: 'created', direction: 'descending' });
      this.activityPage = page.page;
      this.activityItems.update((items) => [...items, ...page.items]);
      this.activityHasMore.set(page.hasMore);
    } catch (error) {
      this.activityError.set(error instanceof Error ? error.message : String(error));
    } finally {
      this.activityLoading.set(false);
    }
  }

  protected applyGuidance() {
    const entry = this.form();
    const proposal = this.guidanceProposal();
    if (!entry || !proposal || this.guidanceBusy()) return;
    this.form.set({ ...entry, guidance: proposal });
    this.cancelGuidance();
  }

  protected cancelGuidance() {
    ++this.guidanceSession;
    this.guidanceRequest?.abort();
    this.notifications.dismiss('document-type-guidance');
    this.guidanceRequest = undefined;
    this.guidanceBusy.set(false);
    this.guidanceProposal.set(null);
    this.guidancePicker.set(false);
    this.sheetVisible.set(true);
  }

  protected guidanceSourceLabel(source: TeacherSource) {
    const status = source.status === 'error'
      ? this.sourceNeedsAttention
      : source.status === 'extracting' || source.status === 'indexing'
        ? this.sourceProcessing
        : '';
    return status ? source.name + ' · ' + status : source.name;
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
