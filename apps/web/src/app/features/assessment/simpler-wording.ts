import { ChangeDetectionStrategy, Component, computed, effect, inject, output, signal } from '@angular/core';
import { countWordingChanges, type Job } from '../../../../../../libs/contracts/src';
import { WorkspaceStore } from '../workspace/workspace-store';
import { HlmSheet } from '../../shared/helm/hlm-sheet';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmCard } from '../../shared/helm/hlm-card';

@Component({
  selector: 'studio-simpler-wording',
  imports: [HlmSheet, HlmButton, HlmCard],
  templateUrl: './simpler-wording.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SimplerWording {
  private readonly workspace = inject(WorkspaceStore);
  readonly closed = output<void>();
  private readonly loaded = signal<Job | undefined>(undefined);
  protected readonly preview = computed(() => {
    const job = this.loaded();
    return job?.id === this.latest?.id ? job : undefined;
  });
  protected readonly changes = computed(() => {
    const preview = this.preview()?.adaptationPreview;
    return preview ? countWordingChanges(preview.original, preview.draft) : 0;
  });
  protected readonly saving = signal(false);
  protected readonly saveError = signal('');
  protected readonly loading = signal(false);
  protected readonly error = signal('');
  private loadedJobId?: string;
  private documentId?: string;

  protected get vm() {
    return this.workspace.view;
  }
  protected get latest() {
    return this.vm.jobs.find((job) => job.settings.adaptation);
  }
  protected get stale() {
    return this.vm.dirty || this.preview()?.adaptationPreview?.baseEdit !== this.vm.doc?.edit;
  }

  constructor() {
    effect(() => {
      const id = this.vm.doc?.id;
      const latest = this.latest;
      if (latest?.stage !== 'succeeded') {
        this.loading.set(false);
        this.error.set('');
      }
      if (this.documentId !== id) {
        this.documentId = id;
        this.loadedJobId = undefined;
        this.loaded.set(undefined);
        this.error.set('');
      }
      if (id && latest?.stage === 'succeeded' && latest.id !== this.loadedJobId) {
        this.loadedJobId = latest.id;
        this.saveError.set('');
        void this.loadPreview(id, latest.id);
      }
    });
  }

  protected async loadPreview(documentId = this.vm.doc?.id, jobId = this.latest?.id) {
    if (!documentId || !jobId) return;
    this.loading.set(true);
    this.error.set('');
    try {
      const job = await this.vm.loadJob(jobId);
      if (this.vm.doc?.id === documentId && this.latest?.id === jobId) this.loaded.set(job);
    } catch {
      if (this.vm.doc?.id === documentId && this.latest?.id === jobId) {
        this.error.set($localize`:@@simplerWordingLoadFailed:Could not load the preview. Try again.`);
      }
    } finally {
      if (this.vm.doc?.id === documentId && this.latest?.id === jobId) this.loading.set(false);
    }
  }

  protected async save() {
    const job = this.preview();
    if (!job || this.saving() || (!job.adaptedDocumentId && (this.stale || !this.changes()))) return;
    this.saving.set(true);
    this.saveError.set('');
    try {
      if (await this.vm.saveAdaptation(job)) this.closed.emit();
      else
        this.saveError.set(this.vm.error || $localize`:@@simplerWordingSaveFailed:Could not save the copy. Try again.`);
    } finally {
      this.saving.set(false);
    }
  }
}
