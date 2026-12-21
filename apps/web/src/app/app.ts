import { HlmNativeSelect } from './shared/helm/hlm-field';
import { HlmButton } from './shared/helm/hlm-button';
import { StudioToaster } from './shared/toaster/studio-toaster';
import { interfaceLocale, rememberLocale, type InterfaceLocale } from './core/i18n/locale';
import { ui } from './core/i18n/ui-messages';
import { ChangeDetectionStrategy, Component, inject, signal, type OnInit } from '@angular/core';
import { ClassroomsPage } from './features/classrooms/classrooms-page';
import { DocumentsPage } from './features/documents/documents-page';
import { DocumentWorkspace } from './features/workspace/document-workspace';
import { WorkspaceStore } from './features/workspace/workspace-store';
import { Icon } from './shared/icon/icon';
import { DocumentTypesManager } from './features/document-types/document-types-manager';
import { AuditPage } from './features/audit/audit-page';
import { TeacherDialog } from './shared/teacher-dialog/teacher-dialog';
import { SaveIndicator, Skeleton, designCopy } from './shared/studio-ui';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'studio-root',
  imports: [
    HlmNativeSelect,
    HlmButton,
    ClassroomsPage,
    DocumentsPage,
    DocumentWorkspace,
    Icon,
    StudioToaster,
    DocumentTypesManager,
    AuditPage,
    TeacherDialog,
    SaveIndicator,
    Skeleton,
    NgTemplateOutlet,
  ],
  providers: [WorkspaceStore],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnInit {
  protected readonly ui = ui;
  private readonly workspace = inject(WorkspaceStore);
  protected get vm() {
    return this.workspace.view;
  }

  protected readonly locale = interfaceLocale;
  protected readonly switchingLanguage = signal(false);
  protected readonly copy = designCopy;
  protected readonly mobileMenu = signal(false);
  protected readonly pendingLocale = signal<InterfaceLocale | null>(null);
  protected readonly classTrail = signal<{ classTitle: string; lessonTitle?: string } | null>(null);

  protected navigate(section: 'classes' | 'documents' | 'types' | 'audit') {
    this.mobileMenu.set(false);
    if (section === 'types') void this.vm.openTypes(true);
    else if (section === 'audit') void this.vm.openAudit(true);
    else if (section === 'classes') void this.vm.openClass(undefined, undefined, true);
    else void this.vm.open(undefined, 'brief', true);
  }

  protected async changeLanguage(value: string) {
    if ((value !== 'en' && value !== 'de') || value === this.locale || this.switchingLanguage()) return;
    for (const select of document.querySelectorAll<HTMLSelectElement>('select[data-interface-language]'))
      select.value = this.locale;
    if (document.querySelector('[role="dialog"] form') || this.vm.noteDraft.text.trim()) {
      this.vm.error = ui('Close the current form or add your notes before switching language.');
      return;
    }
    this.pendingLocale.set(value as InterfaceLocale);
  }

  protected async confirmLanguage() {
    const value = this.pendingLocale();
    if (!value) return;
    this.switchingLanguage.set(true);
    if (await this.workspace.prepareLocaleChange()) rememberLocale(value);
    else {
      this.vm.error ||= ui('Could not switch language. Save or resolve your changes and try again.');
      this.switchingLanguage.set(false);
      this.pendingLocale.set(null);
    }
  }

  ngOnInit() {
    this.workspace.connect();
  }
}
