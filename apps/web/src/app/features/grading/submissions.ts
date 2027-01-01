import { NgTemplateOutlet } from '@angular/common';
import { approvedVersions } from './review-summary';
import { ChangeDetectionStrategy, Component, inject, viewChild } from '@angular/core';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmCard } from '../../shared/helm/hlm-card';
import { HlmNativeSelect } from '../../shared/helm/hlm-field';
import { Icon } from '../../shared/icon/icon';
import { PageHeader } from '../../shared/studio-ui';
import { WorkspaceStore } from '../workspace/workspace-store';
import { GradingPanel } from './grading-panel';
import { gradingCopy } from './grading-copy';

@Component({
  selector: 'studio-submissions',
  imports: [NgTemplateOutlet, GradingPanel, HlmButton, HlmCard, HlmNativeSelect, Icon, PageHeader],
  templateUrl: './submissions.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Submissions {
  private workspace = inject(WorkspaceStore);
  protected readonly gradingPanel = viewChild(GradingPanel);
  protected readonly t = gradingCopy;
  protected selection?: string;
  protected get vm() {
    return this.workspace.view;
  }
  protected get approved() {
    return approvedVersions(this.vm.revisions);
  }
  protected get selected() {
    const versions = this.approved;
    return versions.find((r) => r.id === (this.selection ?? this.vm.submissionVersion)) ?? versions[0];
  }
  protected get canUpload() {
    return this.gradingPanel()?.canUpload ?? false;
  }
  protected openUpload() {
    this.gradingPanel()?.openUploadPicker();
  }
}
