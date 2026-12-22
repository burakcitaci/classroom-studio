import { FormsModule } from '@angular/forms';
import { HlmField, HlmNativeSelect } from '../../shared/helm/hlm-field';
import { DocumentTypesManager } from '../document-types/document-types-manager';
import { HlmButton } from '../../shared/helm/hlm-button';
import { ui } from '../../core/i18n/ui-messages';
import { ChangeDetectionStrategy, Component, inject, signal, viewChild } from '@angular/core';
import { StatusBadge, designCopy } from '../../shared/studio-ui';
import { WorkspaceStore } from '../workspace/workspace-store';
import { Icon } from '../../shared/icon/icon';
import { TeacherDialog } from '../../shared/teacher-dialog/teacher-dialog';
import { HlmSheet } from '../../shared/helm/hlm-sheet';
import { totalPoints } from '../../../../../../libs/contracts/src';
import { DocumentFiling } from '../classrooms/document-filing';
import { AssessmentBrief } from '../assessment/assessment-brief';
import { AssessmentEditor } from '../assessment/assessment-editor';
import { GenerationAudit } from '../generation/generation-audit';
import { VersionComparison } from '../versions/version-comparison';
import { VersionHistory } from '../versions/version-history';
import { workspaceTabs } from './workspace-tabs';

@Component({
  selector: 'studio-document-workspace',
  imports: [
    HlmButton,
    FormsModule,
    HlmField,
    HlmNativeSelect,
    DocumentTypesManager,
    Icon,
    AssessmentBrief,
    AssessmentEditor,
    VersionHistory,
    VersionComparison,
    GenerationAudit,
    DocumentFiling,
    TeacherDialog,
    HlmSheet,
    StatusBadge,
  ],
  templateUrl: './document-workspace.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentWorkspace {
  protected readonly isStimulus = (source: { role: string }) => source.role === 'stimulus';
  protected readonly approvalHelp = $localize`:@@examApprovalHelp:Confirm the exam quality checks before approving.`;
  protected readonly ui = ui;
  private readonly workspace = inject(WorkspaceStore);

  protected get vm() {
    return this.workspace.view;
  }
  protected readonly tabs = workspaceTabs.filter((item) => ['brief', 'editor', 'history'].includes(item.id));
  protected readonly copy = designCopy;
  protected readonly editor = viewChild(AssessmentEditor);
  protected get selectedTab() {
    return this.vm.tab === 'compare' ? 'history' : this.vm.tab === 'audit' ? 'editor' : this.vm.tab;
  }
  protected tabKeys(event: KeyboardEvent) {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const index = this.tabs.findIndex((item) => item.id === this.selectedTab);
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? this.tabs.length - 1
          : (index + (event.key === 'ArrowRight' ? 1 : -1) + this.tabs.length) % this.tabs.length;
    this.vm.selectTab(this.tabs[next].id);
    document.getElementById('tab-' + this.selectedTab)?.focus();
  }
  protected readonly points = totalPoints;
  protected showFiling = false;
  protected showDuplicate = false;
  protected readonly showTypePicker = signal(false);
  protected showTypes = false;
  protected showAudit = false;
  protected readonly auditTitle = $localize`:@@ui_59fbfec3650c:Generation audit`;

  protected async openTypePicker(menu: HTMLDetailsElement) {
    menu.open = false;
    menu.querySelector('summary')?.focus();
    await this.vm.editPlan();
    if (this.vm.planEditing) this.showTypePicker.set(true);
  }

  protected openExportFormats(menu: HTMLDetailsElement) {
    menu.open = false;
    menu.querySelector('summary')?.focus();
    this.vm.toggleExports();
  }

  protected closeAudit() {
    this.showAudit = false;
    if (this.vm.tab === 'audit') this.vm.selectTab('editor');
  }
  protected get legacyGrade() {
    return /^grade\s+(\d+)$/i.exec(this.vm.settings.brief.grade)?.[1];
  }
}
