import { FormsModule } from '@angular/forms';
import { HlmField, HlmNativeSelect } from '../../shared/helm/hlm-field';
import { DocumentTypesManager } from '../document-types/document-types-manager';
import { HlmButton } from '../../shared/helm/hlm-button';
import { ui } from '../../core/i18n/ui-messages';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { WorkspaceStore } from '../workspace/workspace-store';
import { TeacherDialog } from '../../shared/teacher-dialog/teacher-dialog';
import { HlmSheet } from '../../shared/helm/hlm-sheet';
import { DocumentFiling } from '../classrooms/document-filing';
import { AssessmentBrief } from '../assessment/assessment-brief';
import { AssessmentEditor } from '../assessment/assessment-editor';
import { GenerationAudit } from '../generation/generation-audit';
import { VersionComparison } from '../versions/version-comparison';
import { Submissions } from '../grading/submissions';
import { VersionHistory } from '../versions/version-history';
import { documentTabs } from './workspace-tabs';
import { DocumentHeader, generationAuditTitle } from './document-header';
import { DocumentTabs } from './document-tabs';

@Component({
  selector: 'studio-document-workspace',
  imports: [
    HlmButton,
    FormsModule,
    HlmField,
    HlmNativeSelect,
    DocumentTypesManager,
    AssessmentBrief,
    AssessmentEditor,
    VersionHistory,
    Submissions,
    VersionComparison,
    GenerationAudit,
    DocumentFiling,
    TeacherDialog,
    HlmSheet,
    DocumentHeader,
    DocumentTabs,
  ],
  templateUrl: './document-workspace.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentWorkspace {
  protected readonly ui = ui;
  private readonly workspace = inject(WorkspaceStore);

  protected get vm() {
    return this.workspace.view;
  }
  protected readonly tabs = documentTabs;
  protected showFiling = false;
  protected showDuplicate = false;
  protected readonly showTypePicker = signal(false);
  protected showTypes = false;
  protected showAudit = false;
  protected readonly auditTitle = generationAuditTitle;

  protected async openTypePicker() {
    if (this.vm.selectedDocumentTab !== 'brief') this.vm.selectTab('brief');
    await this.vm.editPlan();
    if (this.vm.planEditing) this.showTypePicker.set(true);
  }

  protected closeAudit() {
    this.showAudit = false;
    if (this.vm.tab === 'audit') this.vm.selectTab('editor');
  }
}
