import { DocumentTypesStore } from '../document-types/document-types.store';
import { WorkspaceAutosave } from './workspace-autosave';
import { designCopy } from '../../shared/studio-ui';
import { Notifications } from '../../core/notifications';
import { interfaceLocale } from '../../core/i18n/locale';
import { ui } from '../../core/i18n/ui-messages';
import { Injectable, inject, signal, type OnDestroy } from '@angular/core';
import {
  initialSettings,
  isActive,
  isExamPlan,
  briefSchema,
  kinds,
  readinessIssues,
  sourceLimit,
  summarizeJob,
  type ClassDocumentSelection,
  type ClassMaterial,
  type DocumentType,
  type Assessment,
  type Brief,
  type DocumentActivity,
  type DocumentContextInput,
  type Generation,
  type Job,
  type JobSummary,
  type Question,
  type RagMode,
  type Revision,
  type Settings,
  type Source,
  type SourceRole,
  type StudioDocument,
} from '../../../../../../libs/contracts/src';
import { ApiError, StudioApi } from '../../core/studio-api';
import { workspaceTabs, type Tab } from './workspace-tabs';

type Copy = 'student' | 'teacher';
type ReviewMode = 'standard' | 'local' | 'gemini';

@Injectable()
export class WorkspaceStore implements OnDestroy {
  private readonly api = inject(StudioApi);
  readonly documentTypes = inject(DocumentTypesStore);
  get typeTitle() {
    return this.settings.brief.documentType?.title ?? ui(this.settings.brief.kind);
  }

  get examPlan() {
    return isExamPlan(this.settings.brief);
  }

  get previewTitle() {
    return this.previewCopy === 'teacher'
      ? $localize`:@@teacherPreviewTitle:Preview the teacher copy`
      : $localize`:@@studentPreviewTitle:Preview the student copy`;
  }
  get selectedDocumentType() {
    return this.settings.brief.documentType?.id ?? this.settings.brief.kind;
  }
  chooseDocumentType(value: string) {
    if (!this.planEditing) return;
    const type = this.documentTypes.items().find((item) => item.id === value);
    const { documentType: previous, ...brief } = this.settings.brief;
    void previous;
    if (type) this.settings.brief = { ...brief, kind: 'Custom', documentType: this.typeSnapshot(type) };
    else if (kinds.some((kind) => kind === value)) this.settings.brief = { ...brief, kind: value as Brief['kind'] };
    else return;
    this.change();
  }
  private typeSnapshot(type: DocumentType) {
    const { id, edit, title, guidance, audience } = type;
    return { id, edit, title, guidance, audience };
  }
  private readonly notifications = inject(Notifications);
  private trackedJob?: { id: string; stage?: Job['stage']; reviewStep?: Job['reviewStep'] };
  private readonly viewRevision = signal(0);

  provider: 'demo' | 'ollama' | undefined;
  geminiReview = false;
  geminiModel = signal('');
  async connectGemini(model: string, key: string) {
    const status = await this.api.request<{ geminiModel?: string; geminiReview: boolean }>('/models/gemini', {
      method: 'POST',
      body: { model, key },
    });
    this.geminiReview = status.geminiReview;
    this.geminiModel.set(status.geminiModel ?? '');
    this.cloudReviewConfirmed.set(false);
    this.publish();
  }
  readonly reviewMode = signal<ReviewMode>('standard');
  readonly preferredReviewer = signal('');
  readonly cloudReviewConfirmed = signal(false);
  get reviewerModels() {
    return this.ollamaModels.filter((model) => model !== this.generationModel);
  }
  get reviewerModel() {
    const models = this.reviewerModels;
    return models.includes(this.preferredReviewer()) ? this.preferredReviewer() : (models[0] ?? '');
  }
  get reviewBlocked() {
    return (
      this.reviewMode() !== 'standard' &&
      (!this.reviewerModel || (this.reviewMode() === 'gemini' && (!this.geminiReview || !this.cloudReviewConfirmed())))
    );
  }
  chooseReview(value: string) {
    if (value !== 'standard' && value !== 'local' && value !== 'gemini') return;
    this.reviewMode.set(value);
    this.cloudReviewConfirmed.set(false);
  }
  ollamaModels: string[] = [];
  loadingModels = false;
  modelListError = '';
  section: 'classes' | 'documents' | 'types' | 'audit' = 'classes';
  classId?: string;
  lessonId?: string;
  tab: Tab = 'brief';
  auditJobId?: string;
  doc?: StudioDocument;
  settings: Settings = initialSettings();
  draft: Assessment | null = null;
  revisions: Revision[] = [];
  jobs: JobSummary[] = [];
  loading = true;
  busy = false;
  uploading = false;
  dirty = false;
  savingPlan = false;
  private planOriginal: Brief | null = null;
  get planEditing() {
    return this.planOriginal !== null;
  }
  conflict = false;
  private currentError = '';
  private currentNotice = '';
  get error() {
    return this.currentError;
  }
  set error(value: string) {
    this.currentError = value;
    if (!value) {
      this.notifications.dismiss('workspace-error');
      return;
    }
    this.notifications.error(value, {
      id: 'workspace-error',
      ...(this.conflict
        ? {
            dismissible: false,
            action: {
              label: ui('Keep my edits'),
              onClick: () => {
                void this.resolveConflict(true);
              },
            },
            cancel: {
              label: ui('Load latest draft'),
              onClick: () => {
                void this.resolveConflict(false);
              },
            },
          }
        : {}),
    });
  }
  private readonly examReview = signal<{ scope: string; accepted: boolean; dismissed: ReadonlySet<string> } | undefined>(undefined);
  readonly examPreflight = signal(0);

  private get examReviewScope() {
    return JSON.stringify([this.doc?.id, this.draft?.warnings ?? []]);
  }

  private get currentExamReview() {
    const current = this.examReview();
    return current?.scope === this.examReviewScope ? current : undefined;
  }

  get checksAcknowledged() {
    return this.currentExamReview?.accepted ?? false;
  }

  get undismissedChecks() {
    const dismissed = this.currentExamReview?.dismissed;
    return (this.draft?.warnings ?? []).filter((warning) => !dismissed?.has(warning)).length;
  }

  get openExamChecks() {
    return this.checksAcknowledged ? 0 : this.undismissedChecks;
  }

  isExamCheckDismissed(warning: string) {
    return this.currentExamReview?.dismissed.has(warning) ?? false;
  }

  dismissExamCheck(warning: string) {
    const review = this.currentExamReview;
    this.examReview.set({
      scope: this.examReviewScope,
      accepted: review?.accepted ?? false,
      dismissed: new Set([...(review?.dismissed ?? []), warning]),
    });
  }

  acknowledgeExamChecks(accepted: boolean) {
    this.examReview.set({
      scope: this.examReviewScope,
      accepted,
      dismissed: this.currentExamReview?.dismissed ?? new Set(),
    });
  }

  get examReadiness() {
    return this.draft ? readinessIssues(this.draft, this.settings.brief, this.settings.inclusions?.teacher) : [];
  }

  get examPointsMismatch() {
    return this.examReadiness.find((issue) => issue.code === 'pointsMismatch');
  }

  get examApprovalDisabled() {
    return !this.draft || this.busy || this.doc?.ready || (this.planEditing && this.dirty) || this.openExamChecks > 0 || !!this.examPointsMismatch;
  }

  approveExam() {
    if (this.examApprovalDisabled) return;
    if (this.examReadiness.length) {
      this.selectTab('editor');
      this.examPreflight.update((attempt) => attempt + 1);
      return;
    }
    void this.saveVersion('Ready', true);
  }

  get notice() {
    return this.currentNotice;
  }
  set notice(value: string) {
    this.currentNotice = value;
    if (value) this.notifications.success(value);
  }
  showExports = false;
  exportVersion?: Revision;
  get exportCopies(): Copy[] {
    return this.copiesFor(this.exportVersion?.settings ?? this.settings);
  }

  private get previewCopy() {
    return this.copiesFor(this.settings)[0];
  }

  private copiesFor(settings: Settings) {
    const copies: Copy[] = settings.brief.documentType?.audience === 'teacher' ? ['teacher', 'student'] : ['student', 'teacher'];
    return copies.filter((copy) => settings.inclusions?.[copy] !== false);
  }
  preview?: Revision;
  compareLeft = '';
  compareRight = 'working';
  readonly showTeacher = signal(true);
  readonly noteDraft = { open: false, title: $localize`:@@ui_894779e6804f:Teaching notes`, text: '' };
  private readonly autosave = new WorkspaceAutosave(
    () => this.dirty && this.doc !== undefined,
    () => this.saveWorkingCopy(),
  );
  private poller?: ReturnType<typeof setInterval>;
  private refreshing = false;
  private lastRefresh = 0;
  private generationEpoch = 0;
  private navigation = 0;
  private readonly pop = () => void this.loadLocation();
  private readonly unload = (event: BeforeUnloadEvent) => {
    if (this.dirty) event.preventDefault();
  };

  // Forms edit the working copy in place. Publish after each coordinated state change.
  get view(): this {
    this.viewRevision();
    return this;
  }

  private publish() {
    this.syncGenerationToast();
    this.viewRevision.update((revision) => revision + 1);
  }

  private syncGenerationToast() {
    const active = this.active;
    if (active) {
      if (
        this.trackedJob?.id === active.id &&
        this.trackedJob.stage === active.stage &&
        this.trackedJob.reviewStep === active.reviewStep
      )
        return;
      this.trackedJob = { id: active.id, stage: active.stage, reviewStep: active.reviewStep };
      const label =
        active.reviewStep === 'checkingSources'
          ? $localize`:@@reviewCheckingSources:Checking sources with Ollama`
          : active.reviewStep === 'askingGemini'
            ? $localize`:@@reviewAskingGemini:Getting a second opinion from Gemini`
            : active.reviewStep === 'revising'
              ? $localize`:@@reviewRevising:Revising the draft`
              : active.stage === 'queued'
                ? ui('Queued')
                : active.stage === 'retrieving'
                  ? ui('Finding source excerpts')
                  : active.stage === 'generating'
                    ? ui('Writing your draft')
                    : ui('Checking structure and points');
      this.notifications.loading(label, {
        id: 'generation-progress',
        description: ui('Progress is saved. You can leave or refresh this page.'),
        action: { label: ui('View audit'), onClick: () => this.selectTab('audit') },
      });
      return;
    }
    if (!this.trackedJob) return;
    const completed = this.jobs.find((job) => job.id === this.trackedJob?.id);
    this.trackedJob = undefined;
    if (completed?.stage === 'failed') {
      this.notifications.error(ui('Last attempt failed'), {
        id: 'generation-progress',
        description: ui(completed.error),
        action: { label: ui('View audit'), onClick: () => this.selectTab('audit') },
        cancel: { label: ui('Retry'), onClick: () => this.retryGeneration() },
      });
    } else if (completed?.stage === 'succeeded') {
      this.notifications.success(
        completed.settings.adaptation
          ? $localize`:@@simplerWordingReady:Your simpler wording preview is ready.`
          : completed.settings.questionId
            ? $localize`:@@replacementReady:Your replacement question is ready to review.`
            : ui('Your draft is ready to review.'),
        {
          id: 'generation-progress',
          action: { label: ui('Open editor'), onClick: () => this.selectTab('editor') },
          ...(completed.settings.review
            ? { cancel: { label: ui('View audit'), onClick: () => this.selectTab('audit') } }
            : {}),
        },
      );
    } else this.notifications.dismiss('generation-progress');
  }

  toggleExports(version?: Revision) {
    this.showExports = !this.showExports;
    this.exportVersion = this.showExports ? version : undefined;
    this.publish();
  }

  connect() {
    void this.documentTypes.load();
    window.addEventListener('popstate', this.pop);
    window.addEventListener('beforeunload', this.unload);
    void this.loadLocation();
    void this.api
      .request<{ provider: 'demo' | 'ollama'; geminiReview?: boolean; geminiModel?: string }>('/status')
      .then((status) => {
        this.provider = status.provider;
        this.geminiReview = status.geminiReview === true;
        this.geminiModel.set(status.geminiModel ?? '');
        if (status.provider === 'ollama') void this.loadModels();
        this.publish();
      })
      .catch(() =>
        this.fail(
          $localize`:@@ui_5047a9efcde3:The local API could not be reached. Check that Classroom Studio is running.`,
        ),
      );
    this.poller = setInterval(() => {
      const active =
        this.active ||
        this.activeSources.some((source) => source.status === 'extracting' || source.status === 'indexing');
      if (active || Date.now() - this.lastRefresh >= 3000) void this.refresh();
    }, 1050);
  }

  async loadModels() {
    if (this.loadingModels) return;
    this.loadingModels = true;
    this.modelListError = '';
    this.publish();
    try {
      this.ollamaModels = await this.api.request<string[]>('/models');
      if (!this.ollamaModels.length)
        this.modelListError = $localize`:@@ui_03e2d12523e3:No local text generation models found in Ollama.`;
    } catch (error) {
      this.ollamaModels = [];
      this.modelListError =
        error instanceof Error ? error.message : $localize`:@@ui_3539f1f093d2:Could not load Ollama models.`;
    } finally {
      this.loadingModels = false;
      this.publish();
    }
  }

  get generationModel() {
    const model = this.settings.generationModel;
    return model && this.ollamaModels.includes(model) ? model : '';
  }

  chooseGenerationModel(model: string) {
    if (!this.ollamaModels.includes(model)) return;
    this.settings = { ...this.settings, generationModel: model };
    this.change();
  }

  ngOnDestroy() {
    this.notifications.dismiss('generation-progress');
    this.autosave.cancelScheduled();
    clearInterval(this.poller);
    window.removeEventListener('popstate', this.pop);
    window.removeEventListener('beforeunload', this.unload);
  }

  private fail(error: unknown) {
    this.error = error instanceof Error ? error.message : String(error);
    this.publish();
  }

  private url(id?: string, tab: Tab = 'brief', replace = false) {
    const params = new URLSearchParams(id ? { document: id, view: tab } : { view: 'documents' });
    if (id && tab === 'audit' && this.auditJobId) params.set('run', this.auditJobId);
    params.set('lang', interfaceLocale);
    const query = '?' + params.toString();
    if (replace) history.replaceState(null, '', query);
    else history.pushState(null, '', query);
  }

  private async loadLocation() {
    const query = new URLSearchParams(location.search);
    const id = query.get('document');
    const view = query.get('view');
    if (view === 'types' && !id) {
      await this.openTypes();
    } else if (view === 'audit' && !id) {
      await this.openAudit();
    } else if (id || view === 'documents') {
      const tab = workspaceTabs.find((item) => item.id === view)?.id ?? 'brief';
      const auditJobId = query.get('run') ?? undefined;
      if (id && id === this.doc?.id && !this.loading) {
        if (tab !== this.tab && !this.canLeavePlan()) {
          this.url(id, this.tab, true);
          return;
        }
        this.applyTab(tab, auditJobId);
        return;
      }
      await this.open(id ?? undefined, tab, false, auditJobId);
    } else {
      await this.openClass(query.get('class') ?? undefined, query.get('lesson') ?? undefined);
    }
  }

  async openTypes(writeUrl = false) {
    if (!this.canLeavePlan()) return;
    if (this.dirty && !(await this.flush())) return;
    ++this.navigation;
    this.notifications.dismiss('generation-progress');
    this.trackedJob = undefined;
    this.section = 'types';
    this.classId = undefined;
    this.lessonId = undefined;
    this.doc = undefined;
    this.draft = null;
    this.jobs = [];
    this.preview = undefined;
    this.showExports = false;
    this.error = '';
    this.loading = false;
    if (writeUrl) history.pushState(null, '', '?view=types&lang=' + interfaceLocale);
    this.publish();
  }

  async openAudit(writeUrl = false) {
    if (!this.canLeavePlan()) return;
    if (this.dirty && !(await this.flush())) return;
    ++this.navigation;
    this.notifications.dismiss('generation-progress');
    this.trackedJob = undefined;
    this.section = 'audit';
    this.classId = undefined;
    this.lessonId = undefined;
    this.doc = undefined;
    this.draft = null;
    this.jobs = [];
    this.preview = undefined;
    this.showExports = false;
    this.error = '';
    this.loading = false;
    if (writeUrl) history.pushState(null, '', '?view=audit&lang=' + interfaceLocale);
    this.publish();
  }

  async openClass(classId?: string, lessonId?: string, writeUrl = false) {
    if (!this.canLeavePlan()) {
      this.url(this.doc?.id, this.tab, true);
      return;
    }
    if (this.dirty && !(await this.flush())) {
      this.url(this.doc?.id, this.tab, true);
      return;
    }
    ++this.navigation;
    this.notifications.dismiss('generation-progress');
    this.trackedJob = undefined;
    this.section = 'classes';
    this.classId = classId;
    this.lessonId = classId ? lessonId : undefined;
    this.doc = undefined;
    this.draft = null;
    this.jobs = [];
    this.preview = undefined;
    this.showExports = false;
    this.error = '';
    this.notice = '';
    this.loading = false;
    if (writeUrl) {
      const query = new URLSearchParams({ lang: interfaceLocale });
      if (this.classId) query.set('class', this.classId);
      if (this.lessonId) query.set('lesson', this.lessonId);
      history.pushState(null, '', query.size ? '?' + query.toString() : '/');
    }
    this.publish();
  }

  async open(id?: string, tab: Tab = 'brief', writeUrl = false, auditJobId?: string) {
    if (!this.canLeavePlan()) {
      this.url(this.doc?.id, this.tab, true);
      return;
    }
    if (this.dirty && !(await this.flush())) {
      this.url(this.doc?.id, this.tab, true);
      return;
    }
    const token = ++this.navigation;
    this.examReview.set(undefined);
    this.examPreflight.set(0);
    this.chooseReview('standard');
    this.preferredReviewer.set('');
    this.notifications.dismiss('generation-progress');
    this.trackedJob = undefined;
    this.jobs = [];
    this.auditJobId = undefined;
    this.section = 'documents';
    this.loading = true;
    this.error = '';
    this.notice = '';
    this.preview = undefined;
    this.showExports = false;
    this.noteDraft.open = false;
    this.publish();
    try {
      if (id) {
        const [doc, versions, activity] = await Promise.all([
          this.api.request<StudioDocument>('/documents/' + id),
          this.api.request<Revision[]>('/documents/' + id + '/versions'),
          this.api.request<DocumentActivity>('/documents/' + id + '/activity'),
        ]);
        if (token !== this.navigation) return;
        this.apply(doc);
        this.revisions = versions;
        this.jobs = activity.jobs;
        if (tab === 'audit' && this.jobs.some((job) => job.id === auditJobId)) this.auditJobId = auditJobId;
        this.tab = tab;
        if (tab === 'brief' && !doc.draft && !doc.settings.brief.brief.trim())
          this.planOriginal = structuredClone(this.settings.brief);
        this.compareLeft = versions[0]?.id ?? '';
        this.compareRight = 'working';
        this.syncMode();
      } else {
        this.doc = undefined;
      }
      if (writeUrl) this.url(id, tab);
    } catch (error) {
      if (token === this.navigation) this.fail(error);
    } finally {
      if (token === this.navigation) {
        this.loading = false;
        this.publish();
      }
    }
  }

  private apply(doc: StudioDocument) {
    this.doc = doc;
    this.settings = structuredClone(doc.settings);
    this.draft = structuredClone(doc.draft);
    this.dirty = false;
    this.conflict = false;
  }

  get selectedDocumentTab() {
    return this.tab === 'compare' ? 'history' : this.tab === 'audit' ? 'editor' : this.tab;
  }

  selectTab(tab: Tab) {
    if (!this.doc || (tab !== this.tab && !this.canLeavePlan())) return;
    this.applyTab(tab);
    this.url(this.doc.id, tab, true);
  }

  private applyTab(tab: Tab, auditJobId?: string) {
    if (tab === 'brief' && !this.draft && !this.settings.brief.brief.trim())
      this.planOriginal ??= structuredClone(this.settings.brief);
    this.tab = tab;
    this.auditJobId = tab === 'audit' && (!auditJobId || this.jobs.some((job) => job.id === auditJobId))
      ? auditJobId ?? this.auditJobId
      : undefined;
    this.preview = undefined;
    this.showExports = false;
    this.publish();
  }

  get heading() {
    const { topics, kind, subject } = this.settings.brief;
    return (
      this.draft?.title ??
      (topics
        ? topics + ' · ' + this.typeTitle
        : subject || $localize`:@@ui_53d5bfdb3865:Untitled ` + this.typeTitle.toLowerCase())
    );
  }

  get active() {
    return this.jobs.find(isActive);
  }
  get recent(): JobSummary | undefined {
    return this.jobs[0];
  }

  loadJob(id: string) {
    return this.api.request<Job>('/documents/' + this.doc?.id + '/jobs/' + id);
  }

  readonly sourceLimit = sourceLimit;
  get activeSources() {
    return this.doc?.sources.filter((source) => !source.archived) ?? [];
  }
  get activeSourceCount() {
    return this.activeSources.length;
  }
  get selectedSourceCount() {
    return this.settings.sources.length;
  }

  compareDraft() {
    this.compareLeft = this.revisions[0]?.id ?? '';
    this.compareRight = 'working';
    this.selectTab('compare');
  }

  async create(
    kind: string,
    sample = false,
    context?: DocumentContextInput,
    selection?: ClassDocumentSelection,
  ): Promise<boolean> {
    if (this.busy) return false;
    this.busy = true;
    this.error = '';
    try {
      const type = this.documentTypes.items().find((item) => item.id === kind);
      const builtin = kinds.find((value) => value === kind);
      if (!sample && !type && !builtin) {
        this.fail($localize`:@@typeUnavailable:This document type is unavailable. Refresh the type list.`);
        return false;
      }
      const settings = initialSettings(sample ? 'Exam' : type ? 'Custom' : builtin!);
      if (type && !sample) settings.brief.documentType = this.typeSnapshot(type);
      settings.brief.language = interfaceLocale;
      if (sample)
        Object.assign(settings.brief, {
          brief: $localize`:@@ui_92e28b36fde1:Create a Year 7 exam on ecosystems, food chains, decomposers and pollination.`,
          subject: $localize`:@@ui_ffa48e0bbc31:Biology`,
          grade: $localize`:@@ui_8d4ce3e592ee:Year 7`,
          topics: $localize`:@@ui_1f5cbd1c9bff:Ecosystems and food chains`,
          duration: 35,
          totalPoints: 20,
        });
      const doc = await this.api.request<StudioDocument>('/documents', {
        method: 'POST',
        body: { kind: settings.brief.kind, settings, context, selection },
      });
      await this.open(doc.id, 'brief', true);
      if (sample) {
        const [notes, exam] = await Promise.all([
          this.api.request<string>('/sample/notes'),
          this.api.request<string>('/sample/exam'),
        ]);
        const form = new FormData();
        form.set('file', new File([exam], $localize`:@@ui_44b0a67a4544:Sample exam.txt`, { type: 'text/plain' }));
        const material = new FormData();
        material.set(
          'file',
          new File([notes], $localize`:@@ui_0556751a3d1c:Ecosystems teaching materials.txt`, { type: 'text/plain' }),
        );
        const example = await this.api.request<Source>('/documents/' + doc.id + '/files', {
          method: 'POST',
          body: form,
        });
        const content = await this.api.request<Source>('/documents/' + doc.id + '/files', {
          method: 'POST',
          body: material,
        });
        if (this.doc?.id === doc.id) {
          this.addSelection(example, 'format');
          this.addSelection(content, 'content');
          await this.flush();
          this.notice = $localize`:@@ui_a5e4bf0d5df2:Sample materials added. When both are ready, generate your first draft.`;
        }
      }
      return true;
    } catch (error) {
      this.fail(error);
      return false;
    } finally {
      this.busy = false;
      this.publish();
    }
  }

  async duplicateDocument(context: DocumentContextInput, version?: Revision) {
    const id = this.doc?.id;
    if (!id || this.busy) return false;
    this.busy = true;
    this.error = '';
    this.publish();
    try {
      if (!(await this.flush()) || this.doc?.id !== id) return false;
      const copy = await this.api.request<StudioDocument>('/documents/' + id + '/duplicate', {
        method: 'POST',
        body: { edit: this.doc.edit, context, version: version?.id },
      });
      if (this.doc?.id === id) await this.open(copy.id, copy.draft ? 'editor' : 'brief', true);
      this.notice = $localize`:@@documentDuplicated:Document duplicated.`;
      return true;
    } catch (error) {
      this.fail(error);
      return false;
    } finally {
      this.busy = false;
      this.publish();
    }
  }

  async fileDocument(context: DocumentContextInput): Promise<boolean> {
    const id = this.doc?.id;
    if (!id || this.busy) return false;
    this.busy = true;
    this.error = '';
    try {
      if (!(await this.flush()) || this.doc?.id !== id) return false;
      const next = await this.api.request<StudioDocument>('/documents/' + id + '/location', {
        method: 'PATCH',
        body: { edit: this.doc.edit, context },
      });
      if (this.doc?.id !== id) return false;
      this.apply(next);
      this.notice = next.context
        ? $localize`:@@ui_e06fe39cd534:Document filed under ` +
          (next.context.lessonTitle ?? next.context.classTitle) +
          '.'
        : $localize`:@@ui_4f7b44ee23dd:Document is now unfiled.`;
      return true;
    } catch (error) {
      this.fail(error);
      return false;
    } finally {
      this.busy = false;
      this.publish();
    }
  }

  async saveAdaptation(job: Job): Promise<boolean> {
    const id = this.doc?.id;
    if (!id || this.busy) return false;
    this.busy = true;
    this.error = '';
    this.publish();
    try {
      if (!(await this.flush()) || this.doc?.id !== id) return false;
      const copy = await this.api.saveAdaptation(id, job.id, this.doc.edit);
      if (this.doc?.id === id) await this.open(copy.id, 'editor', true);
      this.notice = $localize`:@@simplerWordingSaved:Adapted worksheet saved as a separate document.`;
      return true;
    } catch (error) {
      this.fail(error);
      return false;
    } finally {
      this.busy = false;
      this.publish();
    }
  }

  async editPlan() {
    if (!this.doc || this.busy || this.planEditing) return;
    const id = this.doc.id;
    if (!(await this.flush()) || this.doc?.id !== id || this.planEditing) return;
    this.autosave.cancelScheduled();
    this.planOriginal = structuredClone(this.settings.brief);
    this.publish();
  }

  cancelPlan() {
    if (!this.planOriginal || this.savingPlan) return;
    this.settings = { ...this.settings, brief: structuredClone(this.planOriginal) };
    this.planOriginal = null;
    this.dirty = Boolean(
      this.doc &&
        (JSON.stringify(this.settings) !== JSON.stringify(this.doc.settings) ||
          JSON.stringify(this.draft) !== JSON.stringify(this.doc.draft)),
    );
    if (this.dirty) this.change();
    else {
      this.conflict = false;
      this.error = '';
      this.publish();
    }
  }

  async savePlan(): Promise<boolean> {
    if (!this.doc || !this.planEditing || this.busy) return false;
    if (this.conflict) {
      this.fail(this.currentError);
      return false;
    }
    const checked = briefSchema.safeParse(this.settings.brief);
    if (!checked.success) {
      this.fail($localize`:@@planInvalid:Check the plan fields, including duration and total points.`);
      return false;
    }
    if (!checked.data.brief.trim()) {
      this.fail(ui('Write a short brief first.'));
      return false;
    }
    this.settings = { ...this.settings, brief: checked.data };
    this.busy = true;
    this.savingPlan = true;
    this.dirty = true;
    this.error = '';
    this.publish();
    try {
      if (!(await this.flush())) return false;
      this.planOriginal = null;
      this.notice = $localize`:@@planSaved:Plan saved.`;
      return true;
    } finally {
      this.savingPlan = false;
      this.busy = false;
      this.publish();
    }
  }

  private canLeavePlan() {
    if (this.savingPlan) return false;
    if (this.planEditing && this.dirty) {
      this.fail($localize`:@@planSaveBeforeLeaving:Save or cancel your plan changes before leaving.`);
      return false;
    }
    this.planOriginal = null;
    return true;
  }

  change() {
    this.dirty = true;
    if (this.planEditing) this.autosave.cancelScheduled();
    else this.autosave.schedule(() => this.flush());
    this.publish();
  }

  async prepareLocaleChange(): Promise<boolean> {
    if (!this.canLeavePlan()) return false;
    if (this.busy || this.uploading) return false;
    return this.flush();
  }

  private async flush(): Promise<boolean> {
    if (this.planEditing && !this.savingPlan && this.dirty) {
      this.fail($localize`:@@planSaveBeforeLeaving:Save or cancel your plan changes before leaving.`);
      return false;
    }
    return this.autosave.flush();
  }

  private async saveWorkingCopy(): Promise<boolean> {
    if (!this.doc) return true;
    if (this.conflict) return false;
    const id = this.doc.id;
    const payload = { edit: this.doc.edit, settings: this.settings, draft: this.draft };
    const sent = JSON.stringify(payload);
    try {
      const { savedVersion, ...next } = await this.api.request<StudioDocument & { savedVersion?: Revision }>(
        '/documents/' + id,
        { method: 'PATCH', body: this.savingPlan ? { ...payload, savePlanVersion: true } : payload },
      );
      if (this.doc?.id !== id) return true;
      this.doc = next;
      if (savedVersion) {
        this.revisions = [savedVersion, ...this.revisions.filter((revision) => revision.id !== savedVersion.id)];
        if (!this.compareLeft) this.compareLeft = savedVersion.id;
      }
      this.dirty = sent !== JSON.stringify({ edit: payload.edit, settings: this.settings, draft: this.draft });
      return true;
    } catch (error) {
      this.conflict = error instanceof ApiError && error.status === 409;
      this.fail(error);
      return false;
    } finally {
      this.publish();
    }
  }

  async resolveConflict(keep: boolean) {
    if (!this.doc) return;
    try {
      const latest = await this.api.request<StudioDocument>('/documents/' + this.doc.id);
      this.conflict = false;
      this.error = '';
      if (keep) {
        this.doc = latest;
        if (this.planEditing) await this.savePlan();
        else await this.flush();
      } else {
        this.planOriginal = null;
        this.apply(latest);
      }
    } catch (error) {
      this.fail(error);
    }
    this.publish();
  }

  private async refresh() {
    const current = this.doc;
    if (!current || this.refreshing || this.loading) return;
    const generationEpoch = this.generationEpoch;
    this.refreshing = true;
    this.lastRefresh = Date.now();
    try {
      const path = '/documents/' + current.id;
      const activity = await this.api.request<DocumentActivity>(path + '/activity');
      const differs =
        activity.sources.length !== this.doc?.sources.length ||
        activity.sources.some((source, index) => {
          const previous = this.doc?.sources[index];
          return (
            source.id !== previous?.id ||
            source.status !== previous.status ||
            source.archived !== previous.archived ||
            source.retryable !== previous.retryable ||
            source.error !== previous.error
          );
        });
      const newerDraft =
        !this.dirty && !this.autosave.saving && !this.planEditing && activity.edit > (this.doc?.edit ?? -1);
      const doc = differs || newerDraft ? await this.api.request<StudioDocument>(path) : undefined;
      const { jobs } = activity;
      // A poll started before the generation response may omit the new job.
      if (this.doc?.id !== current.id || generationEpoch !== this.generationEpoch) return;
      const latestSuccess = jobs.find((job) => job.versionId);
      const priorSuccess = this.jobs.find((job) => job.versionId);
      this.jobs = jobs;
      if (doc && doc.edit >= this.doc.edit) {
        const becameReady = doc.sources.some(
          (item) =>
            item.status === 'ready' && !this.doc?.sources.some((old) => old.id === item.id && old.status === 'ready'),
        );
        this.doc.sources = doc.sources;
        if (!this.dirty && !this.autosave.saving && !this.planEditing && doc.edit > this.doc.edit) this.apply(doc);
        if (becameReady) this.syncMode();
      }
      if (
        latestSuccess?.id !== priorSuccess?.id ||
        (latestSuccess && !this.revisions.some((row) => row.id === latestSuccess.versionId))
      ) {
        await this.loadVersions(current.id);
        if (!this.compareLeft) this.compareLeft = this.revisions[0]?.id ?? '';
      }
    } catch {
      // Keep the working draft visible while the local service reconnects.
    } finally {
      this.refreshing = false;
      this.publish();
    }
  }

  private async loadVersions(id: string) {
    const versions = await this.api.request<Revision[]>('/documents/' + id + '/versions');
    if (this.doc?.id === id) this.revisions = versions;
  }

  useAutomaticMode() {
    this.settings.automatic = true;
    this.settings.rag = this.defaultMode();
    this.change();
  }

  private syncMode() {
    if (this.settings.automatic === false || this.defaultMode() === this.settings.rag) return;
    this.settings.rag = this.defaultMode();
    this.change();
  }

  private defaultMode(): RagMode {
    return this.doc?.sources.some(
      (source) =>
        source.status === 'ready' &&
        source.type === 'file' &&
        this.settings.sources.some((choice) => choice.id === source.id && choice.role !== 'format'),
    )
      ? 'Basic'
      : 'Off';
  }

  chooseMode(mode: RagMode) {
    this.settings.automatic = false;
    this.settings.rag = mode;
    this.change();
  }

  selectSource(source: Source, selected: boolean) {
    if (selected) this.addSelection(source, 'content');
    else {
      this.settings.sources = this.settings.sources.filter((item) => item.id !== source.id);
      this.syncMode();
      this.change();
    }
  }

  role(id: string) {
    return this.settings.sources.find((item) => item.id === id)?.role;
  }
  changeRole(id: string, role: SourceRole) {
    const choice = this.settings.sources.find((item) => item.id === id);
    if (!choice) return;
    choice.role = role;
    this.syncMode();
    this.change();
  }

  private addSelection(source: Source, role: SourceRole) {
    if (!this.doc) return;
    if (!this.doc.sources.some((item) => item.id === source.id)) this.doc.sources.push(source);
    if (!this.role(source.id)) this.settings.sources.push({ id: source.id, role });
    this.syncMode();
    this.change();
  }

  async upload(files: FileList | null) {
    if (!this.doc || !files?.length || this.uploading) return;
    if (files.length > this.sourceLimit - this.activeSourceCount) {
      this.fail($localize`:@@sourceSlotsExceeded:Choose fewer files or archive an unused source first.`);
      return;
    }
    const id = this.doc.id;
    this.uploading = true;
    this.error = '';
    try {
      for (const file of Array.from(files)) {
        const form = new FormData();
        form.set('file', file);
        const source = await this.api.request<Source>('/documents/' + id + '/files', { method: 'POST', body: form });
        if (this.doc?.id === id) this.addSelection(source, 'content');
      }
    } catch (error) {
      this.fail(error);
    } finally {
      this.uploading = false;
      this.publish();
    }
  }

  async addNote() {
    const { title: name, text } = this.noteDraft;
    if (!this.doc || !text.trim()) return;
    const id = this.doc.id;
    try {
      const source = await this.api.request<Source>('/documents/' + id + '/notes', {
        method: 'POST',
        body: { name, text },
      });
      if (this.doc?.id !== id) return;
      if (this.noteDraft.text === text && this.noteDraft.title === name) {
        this.noteDraft.text = '';
        this.noteDraft.open = false;
      }
      this.addSelection(source, 'content');
    } catch (error) {
      this.fail(error);
    }
  }

  async retrySource(source: Source) {
    if (!this.doc) return;
    try {
      await this.api.request('/documents/' + this.doc.id + '/sources/' + source.id + '/retry', { method: 'POST' });
      await this.refresh();
    } catch (error) {
      this.fail(error);
    }
  }

  async removeSource(source: Source) {
    if (!this.doc) return;
    this.selectSource(source, false);
    if (!(await this.flush())) return;
    try {
      await this.api.request('/documents/' + this.doc.id + '/sources/' + source.id, { method: 'DELETE' });
      await this.refresh();
    } catch (error) {
      this.fail(error);
    }
  }

  private materialsPath() {
    return '/documents/' + this.doc?.id + '/materials';
  }

  async loadMaterials() {
    if (!this.doc?.context) return [];
    return this.api.request<ClassMaterial[]>(this.materialsPath());
  }

  async shareMaterial(source: Source) {
    if (!this.doc?.context) return [];
    return this.api.request<ClassMaterial[]>('/documents/' + this.doc.id + '/sources/' + source.id + '/share', {
      method: 'POST',
    });
  }

  async attachMaterial(material: string) {
    const id = this.doc?.id;
    if (!id) return;
    const source = await this.api.request<Source>(this.materialsPath() + '/' + material, { method: 'POST' });
    if (this.doc?.id === id) this.addSelection(source, 'content');
  }

  async archiveSource(source: Source) {
    const id = this.doc?.id;
    if (!id || this.busy || this.uploading) return;
    this.busy = true;
    this.publish();
    try {
      if ((!this.planEditing && !(await this.flush())) || this.doc?.id !== id) return;
      const next = await this.api.request<StudioDocument>('/documents/' + id + '/sources/' + source.id + '/archive', {
        method: 'POST',
        body: { edit: this.doc.edit },
      });
      if (this.doc?.id !== id) return;
      this.doc = next;
      this.settings.sources = this.settings.sources.filter((item) => item.id !== source.id);
      this.syncMode();
    } catch (error) {
      this.fail(error);
    } finally {
      this.busy = false;
      this.publish();
    }
  }

  async generate(question?: Question, adaptation = false, taskEdit?: Generation['taskEdit'], taskFinding?: string) {
    if (!this.doc || this.planEditing || this.active || this.busy || !this.provider) return;
    if (!question && !adaptation && this.reviewBlocked) return;
    const review =
      !question && !adaptation && this.provider === 'ollama' && this.reviewMode() !== 'standard'
        ? { localModel: this.reviewerModel, gemini: this.reviewMode() === 'gemini' }
        : undefined;
    if (this.provider === 'ollama' && !this.generationModel) {
      this.fail($localize`:@@ui_b60ace3c7fbc:Choose an Ollama model before generating.`);
      return;
    }
    if (!adaptation && !this.settings.brief.brief.trim()) {
      this.fail($localize`:@@ui_01d9c7043ed3:Write a short brief first.`);
      return;
    }
    this.error = '';
    this.notice = '';
    this.busy = true;
    try {
      const id = this.doc.id;
      if (!(await this.flush()) || this.doc?.id !== id) return;
      const { generationModel, ...saved } = structuredClone(this.settings);
      const settings: Generation = {
        ...saved,
        ...(this.provider === 'ollama' ? { generationModel } : {}),
        ...(question ? { questionId: question.id } : {}),
        ...(taskEdit ? { taskEdit } : {}),
        ...(taskFinding ? { taskFinding } : {}),
        ...(adaptation ? { adaptation: 'simpler-wording' as const } : {}),
        ...(review ? { review } : {}),
      };
      const payload = { settings, edit: this.doc.edit };
      const signature = JSON.stringify(adaptation ? payload : settings);
      const sessionKey = 'studio-attempt-' + id;
      const pending = JSON.parse(sessionStorage.getItem(sessionKey) ?? 'null') as {
        signature: string;
        key: string;
      } | null;
      const key = pending?.signature === signature ? pending.key : crypto.randomUUID();
      sessionStorage.setItem(sessionKey, JSON.stringify({ signature, key }));
      try {
        const job = await this.api.request<Job>('/documents/' + id + '/jobs', { method: 'POST', key, body: payload });
        sessionStorage.removeItem(sessionKey);
        if (this.doc?.id !== id) return;
        if (review?.gemini) this.cloudReviewConfirmed.set(false);
        ++this.generationEpoch;
        // Polling can discover this job before POST returns. Keep that newer
        // stage and its notification instead of replaying the queued snapshot.
        if (!this.jobs.some((item) => item.id === job.id)) {
          this.trackedJob = { id: job.id };
          this.jobs = [summarizeJob(job), ...this.jobs];
        }
        this.currentNotice = adaptation
          ? $localize`:@@simplerWordingQueued:Simpler wording queued. Review the preview before saving a copy.`
          : question
            ? $localize`:@@ui_aac93893377e:Question regeneration queued. Review the result before replacing.`
            : $localize`:@@ui_9c31fd23e911:Generation queued. You can keep working while it runs.`;
      } catch (error) {
        if (error instanceof ApiError && error.status < 500) sessionStorage.removeItem(sessionKey);
        throw error;
      }
    } catch (error) {
      this.fail(error);
    } finally {
      this.busy = false;
      this.publish();
    }
  }

  retryGeneration() {
    if (this.recent?.settings.adaptation) {
      void this.generate(undefined, true);
      return;
    }
    const review = this.recent?.settings.review;
    if (review) {
      this.preferredReviewer.set(review.localModel);
      this.chooseReview(review.gemini ? 'gemini' : 'local');
      this.selectTab('brief');
      return;
    }
    const id = this.recent?.settings.questionId;
    const question = this.draft?.sections.flatMap((section) => section.questions).find((item) => item.id === id);
    if (id && !question) {
      this.fail($localize`:@@ui_4201e7ad1170:The original question is no longer in this draft.`);
      return;
    }
    if (!question) this.chooseReview('standard');
    void this.generate(question);
  }

  async renameVersion(version: Revision, name: string): Promise<boolean> {
    if (!this.doc) return false;
    const id = this.doc.id;
    try {
      const renamed = await this.api.request<Revision>('/documents/' + id + '/versions/' + version.id, {
        method: 'PATCH',
        body: { name, nameEdit: version.nameEdit ?? 0 },
      });
      if (this.doc?.id !== id) return false;
      this.revisions = this.revisions.map((item) => (item.id === renamed.id ? renamed : item));
      if (this.preview?.id === renamed.id) this.preview = renamed;
      this.notice = designCopy.nameSaved;
      this.publish();
      return true;
    } catch (error) {
      this.fail(error);
      return false;
    }
  }

  async saveVersion(kind: 'Teacher' | 'Ready', acceptWarnings = false) {
    if (!this.doc || this.busy) return;
    this.busy = true;
    this.error = '';
    try {
      if (!(await this.flush())) return;
      const id = this.doc.id;
      const version = await this.api.request<Revision>('/documents/' + id + '/versions', {
        method: 'POST',
        body: { edit: this.doc.edit, kind, acceptWarnings },
      });
      if (this.doc?.id !== id) return;
      this.revisions = [version, ...this.revisions.filter((revision) => revision.id !== version.id)];
      this.notice =
        $localize`:@@ui_03283ea975df:Version ` +
        (version.versionLabel ?? version.number) +
        (kind === 'Ready' ? $localize`:@@ui_618a29e28acf: is ready.` : ui(' saved.'));
      await this.refresh();
    } catch (error) {
      this.fail(error);
    } finally {
      this.busy = false;
      this.publish();
    }
  }

  viewVersion(version: Revision) {
    this.selectTab('history');
    this.preview = version;
    this.publish();
  }

  async restore(version: Revision) {
    if (!this.doc || this.busy) return;
    this.busy = true;
    this.error = '';
    try {
      if (!(await this.flush())) return;
      const id = this.doc.id;
      const doc = await this.api.request<StudioDocument>('/documents/' + id + '/versions/' + version.id + '/restore', {
        method: 'POST',
        body: { edit: this.doc.edit },
      });
      if (this.doc?.id !== id) return;
      this.apply(doc);
      this.syncMode();
      await this.loadVersions(id);
      this.selectTab('editor');
      this.notifications.success(
        $localize`:@@ui_03283ea975df:Version ` +
          (version.versionLabel ?? version.number) +
          $localize`:@@ui_958dbd450c0b: restored as a new working revision.`,
        {
          id: 'restore',
          duration: 12000,
          action: doc.restoreCheckpoint
            ? {
                label: $localize`:@@undoRestore:Undo restore`,
                onClick: () => {
                  const checkpoint = this.revisions.find((item) => item.id === doc.restoreCheckpoint);
                  if (this.doc?.id === id && checkpoint) void this.restore(checkpoint);
                },
              }
            : undefined,
        },
      );
    } catch (error) {
      this.fail(error);
    } finally {
      this.busy = false;
      this.publish();
    }
  }

  async loadPrintPreview() {
    const id = this.doc?.id;
    const navigation = this.navigation;
    if (!id || !(await this.flush()) || navigation !== this.navigation) return;
    const copy = this.previewCopy;
    try {
      const html = await this.api.printHtml('/documents/' + id + '/export?copy=' + copy + '&format=print');
      if (navigation === this.navigation) return html;
    } catch {
      if (navigation === this.navigation) {
        this.notifications.error($localize`:@@printPreviewFailed:Could not load the preview. Try again.`);
      }
    }
  }

  async export(copy: Copy | 'combined', format: 'docx' | 'print' | 'package', version?: Revision) {
    if (!this.doc) return;
    const target =
      '/api/documents/' +
      this.doc.id +
      '/export?copy=' +
      copy +
      '&format=' +
      format +
      (version ? '&version=' + version.id : '');
    const windowRef = format === 'print' ? window.open('about:blank', '_blank') : null;
    if (!version && !(await this.flush())) {
      windowRef?.close();
      return;
    }
    if (format === 'print') {
      if (windowRef) {
        windowRef.opener = null;
        windowRef.location.href = target;
      } else location.href = target;
      return;
    }
    const link = document.createElement('a');
    link.href = target;
    link.download = 'classroom-studio-' + copy + (format === 'package' ? '.zip' : '.docx');
    link.click();
  }
}
