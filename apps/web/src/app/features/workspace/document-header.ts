import { ChangeDetectionStrategy, Component, ElementRef, inject, output } from '@angular/core';
import { totalPoints } from '../../../../../../libs/contracts/src';
import { interfaceLocale } from '../../core/i18n/locale';
import { ui } from '../../core/i18n/ui-messages';
import { HlmButton } from '../../shared/helm/hlm-button';
import { Icon } from '../../shared/icon/icon';
import { StatusBadge } from '../../shared/studio-ui';
import { WorkspaceStore } from './workspace-store';

export const generationAuditTitle = $localize`:@@ui_59fbfec3650c:Generation audit`;

@Component({
  selector: 'studio-document-header',
  host: {
    '(document:click)': 'dismissOutside($event)',
    '(document:keydown.escape)': 'dismissMenu()',
  },
  imports: [HlmButton, Icon, StatusBadge],
  templateUrl: './document-header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentHeader {
  private readonly workspace = inject(WorkspaceStore);
  protected readonly points = totalPoints;
  protected readonly ui = ui;
  protected readonly isStimulus = (source: { role: string }) => source.role === 'stimulus';
  protected readonly auditTitle = generationAuditTitle;
  protected readonly pointsApprovalHelp = $localize`:@@examPointsApprovalHelp:Match the assigned points to the plan before approving.`;
  protected readonly approvalHelp = $localize`:@@approvalChecksHelp:Confirm the quality checks before approving.`;
  readonly auditRequested = output();
  readonly organizeRequested = output();
  readonly duplicateRequested = output();
  readonly changeTypeRequested = output();
  readonly manageTypesRequested = output();

  protected get vm() {
    return this.workspace.view;
  }

  protected get subject() {
    const subject = this.vm.settings.brief.subject;
    return interfaceLocale === 'de' && /^geography$/i.test(subject) ? 'Geographie' : subject;
  }

  protected get level() {
    const brief = this.vm.settings.brief;
    const abitur = /\babitur/i.test([brief.grade, brief.documentType?.title, this.vm.heading].join(' '));
    if (abitur && (!brief.grade || /^grade\s+\d+$/i.test(brief.grade))) return 'Abitur (Q-Phase)';
    const grade = /^grade\s+(\d+)$/i.exec(brief.grade)?.[1];
    return grade ? $localize`:@@examClassLevel:Class level ${grade}:grade:` : brief.grade;
  }

  protected guardExport(event: MouseEvent) {
    if (!this.vm.draft) event.preventDefault();
  }

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected dismissOutside(event: Event) {
    const menu = this.host.nativeElement.querySelector<HTMLDetailsElement>('details[open]');
    if (menu && !event.composedPath().includes(menu)) menu.open = false;
  }

  protected dismissMenu() {
    const menu = this.host.nativeElement.querySelector<HTMLDetailsElement>('details[open]');
    if (menu) this.closeMenu(menu);
  }

  protected closeMenu(menu: HTMLDetailsElement) {
    menu.open = false;
    menu.querySelector('summary')?.focus();
  }

  protected openExportFormats(menu: HTMLDetailsElement) {
    this.closeMenu(menu);
    this.vm.toggleExports();
  }
}
