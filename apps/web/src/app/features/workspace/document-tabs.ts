import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Icon } from '../../shared/icon/icon';
import { designCopy } from '../../shared/studio-ui';
import { WorkspaceStore } from './workspace-store';
import { documentTabs } from './workspace-tabs';

@Component({
  selector: 'studio-document-tabs',
  imports: [Icon],
  templateUrl: './document-tabs.html',
  styles: [`.tabs { flex-wrap: wrap; row-gap: 0; } .review-count { font-weight: 700; color: var(--primary); }`],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentTabs {
  private readonly workspace = inject(WorkspaceStore);
  protected readonly tabs = documentTabs;
  protected readonly plan = designCopy.plan;

  protected get vm() {
    return this.workspace.view;
  }

  protected navigateWithKeyboard(event: KeyboardEvent) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    if (this.vm.savingPlan) return;
    event.preventDefault();
    const current = this.tabs.findIndex((tab) => tab.id === this.vm.selectedDocumentTab);
    const step = event.key === 'ArrowRight' ? 1 : -1;
    const next = event.key === 'Home' ? 0
      : event.key === 'End' ? this.tabs.length - 1
      : (current + step + this.tabs.length) % this.tabs.length;
    this.vm.selectTab(this.tabs[next].id);
    const tabList = event.currentTarget;
    if (tabList instanceof HTMLElement) {
      tabList.querySelector<HTMLElement>('#tab-' + this.vm.selectedDocumentTab)?.focus();
    }
  }
}
