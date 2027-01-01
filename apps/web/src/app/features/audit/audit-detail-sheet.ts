import { ChangeDetectionStrategy, Component, effect, inject, input, output, signal } from '@angular/core';
import type { AuditRecord, GuidanceAuditDetail, Job } from '../../../../../../libs/contracts/src';
import { AuditApi } from './audit-api';
import { GenerationApi } from '../generation/generation-api';
import { interfaceLocale } from '../../core/i18n/locale';
import { ui } from '../../core/i18n/ui-messages';
import { formatTimestamp } from '../../shared/format-timestamp';
import { HlmBadge } from '../../shared/helm/hlm-badge';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmCard } from '../../shared/helm/hlm-card';
import { HlmSheet } from '../../shared/helm/hlm-sheet';
import { Icon, type IconName } from '../../shared/icon/icon';

const numberFormat = new Intl.NumberFormat(interfaceLocale, { maximumFractionDigits: 2 });

@Component({
  selector: 'studio-audit-detail-sheet',
  imports: [HlmBadge, HlmButton, HlmCard, HlmSheet, Icon],
  templateUrl: './audit-detail-sheet.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuditDetailSheet {
  private readonly generationApi = inject(GenerationApi);
  private readonly auditApi = inject(AuditApi);
  readonly record = input.required<AuditRecord>();
  readonly closed = output<void>();
  readonly seeDocument = output<void>();

  protected readonly ui = ui;
  protected readonly titleDescription = $localize`:@@auditDetailDescription:Generation attempt details`;
  protected readonly seeDocumentLabel = $localize`:@@auditSeeDocument:See document`;
  protected readonly guidanceRunLabel = $localize`:@@auditGuidanceRun:Document type guidance`;
  protected readonly tokenDistributionLabel = $localize`:@@auditTokenDistribution:Input and output token distribution`;
  protected readonly job = signal<Job | undefined>(undefined);
  protected readonly jobError = signal('');
  protected readonly guidanceDetail = signal<GuidanceAuditDetail | undefined>(undefined);

  constructor() {
    effect((onCleanup) => {
      const { documentId, id, activityKind } = this.record();
      let active = true;
      this.job.set(undefined);
      this.jobError.set('');
      this.guidanceDetail.set(undefined);
      if (activityKind === 'documentTypeGuidance') {
        void this.auditApi.guidanceDetail(id).then(
          (detail) => { if (active) this.guidanceDetail.set(detail); },
          (error: unknown) => { if (active) this.jobError.set(error instanceof Error ? error.message : String(error)); },
        );
        onCleanup(() => { active = false; });
        return;
      }
      if (!documentId) return;
      void this.generationApi.job(documentId, id).then(
        (job) => { if (active) this.job.set(job); },
        (error: unknown) => { if (active) this.jobError.set(error instanceof Error ? error.message : String(error)); },
      );
      onCleanup(() => { active = false; });
    });
  }

  protected requestDetails(body: NonNullable<Job['modelRequests']>[number]['body']) {
    return JSON.stringify({ options: body.options, format: body.format }, null, 2);
  }

  protected guidancePassages(detail: GuidanceAuditDetail) {
    const passages = new Map<number, string>();
    for (const request of detail.modelRequests) {
      for (const message of request.body.messages) {
        if (message.role !== 'user') continue;
        try {
          const input: unknown = JSON.parse(message.content);
          if (!input || typeof input !== 'object' || !('passages' in input) || !Array.isArray(input.passages)) continue;
          for (const passage of input.passages) {
            if (passage && typeof passage === 'object' && typeof passage.passage === 'number'
              && typeof passage.text === 'string') passages.set(passage.passage, passage.text);
          }
        } catch { /* Older or interrupted requests may not contain JSON input. */ }
      }
    }
    return [...passages].sort(([left], [right]) => left - right).map(([ordinal, text]) => ({ ordinal, text }));
  }

  protected number(value: number) {
    return numberFormat.format(value);
  }

  protected points(value: number | null) {
    return value === null ? ui('Automatic') : this.number(value);
  }

  protected duration(value?: number) {
    return value === undefined ? '—' : this.number(value / 1000) + ui(' s');
  }

  protected time = formatTimestamp;

  protected stageVariant(stage: AuditRecord['stage']) {
    return stage === 'succeeded' ? 'success' : stage === 'failed' ? 'destructive' : 'neutral';
  }

  protected reviewVariant(status: AuditRecord['reviewPasses'][number]['status']) {
    return status === 'completed' ? 'success' : status === 'unavailable' ? 'destructive' : 'neutral';
  }

  protected reviewIcon(status: AuditRecord['reviewPasses'][number]['status']): IconName {
    return status === 'completed' ? 'check' : status === 'unavailable' ? 'warning' : 'paperclip';
  }

  protected reviewStatus(status: AuditRecord['reviewPasses'][number]['status']) {
    if (status === 'completed') return $localize`:@@auditReviewCompleted:Completed`;
    if (status === 'unavailable') return $localize`:@@auditReviewUnavailable:Unavailable`;
    return $localize`:@@auditReviewNoEvidence:No evidence`;
  }

  protected language(value: string) {
    if (value === 'de') return ui('German');
    if (value === 'en') return ui('English');
    return value;
  }

  protected totalTokens(record: AuditRecord) {
    return (record.usage?.input ?? 0) + (record.usage?.output ?? 0);
  }

  protected reportedUsage(record: AuditRecord) {
    const usage = record.usage;
    return usage?.input !== undefined || usage?.output !== undefined ? usage : undefined;
  }

  protected hasTokenBreakdown(record: AuditRecord) {
    return record.usage?.input !== undefined && record.usage?.output !== undefined;
  }

  protected tokenShare(record: AuditRecord, part: 'input' | 'output') {
    const total = this.totalTokens(record);
    return total ? ((record.usage?.[part] ?? 0) / total) * 100 : 0;
  }

  protected openDocument() {
    this.seeDocument.emit();
  }
}
