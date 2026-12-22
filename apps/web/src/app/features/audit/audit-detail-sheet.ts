import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import type { AuditRecord } from '../../../../../../libs/contracts/src';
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
  readonly record = input.required<AuditRecord>();
  readonly closed = output<void>();
  readonly seeDocument = output<void>();

  protected readonly ui = ui;
  protected readonly titleDescription = $localize`:@@auditDetailDescription:Generation attempt details`;
  protected readonly seeDocumentLabel = $localize`:@@auditSeeDocument:See document`;
  protected readonly tokenDistributionLabel = $localize`:@@auditTokenDistribution:Input and output token distribution`;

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
