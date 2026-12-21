import { ChangeDetectionStrategy, Component, effect, inject, output, signal } from '@angular/core';
import type { Job } from '../../../../../../libs/contracts/src';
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
  protected readonly preview = signal<Job | undefined>(undefined);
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
      if (this.documentId !== id) {
        this.documentId = id;
        this.loadedJobId = undefined;
        this.preview.set(undefined);
        this.error.set('');
      }
      if (id && latest?.stage === 'succeeded' && latest.id !== this.loadedJobId) {
        this.loadedJobId = latest.id;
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
      if (this.vm.doc?.id === documentId && this.latest?.id === jobId) this.preview.set(job);
    } catch {
      if (this.vm.doc?.id === documentId) {
        this.error.set($localize`:@@simplerWordingLoadFailed:Could not load the preview. Try again.`);
      }
    } finally {
      this.loading.set(false);
    }
  }

  protected async save() {
    const job = this.preview();
    if (job && (await this.vm.saveAdaptation(job))) this.closed.emit();
  }
}
