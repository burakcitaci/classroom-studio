import { TodayPage } from './features/today/today-page';
import { AssessmentsPage } from './features/assessments/assessments-page';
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
import { StudioApi } from './core/studio-api';
import { TeacherAuthPage } from './features/auth/teacher-auth-page';
import { HlmCard } from './shared/helm/hlm-card';
import { authCopy } from './features/auth/auth-copy';
import { TeacherLibraryPage } from './features/sources/teacher-library-page';

type TeacherProfile = { fullName: string; email: string; subject: string | null; countryCode: string; federalStateCode: string | null; schoolName: string | null };

@Component({
  selector: 'studio-root',
  imports: [
    HlmNativeSelect,
    HlmButton,
    TodayPage,
    AssessmentsPage,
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
    TeacherAuthPage,
    HlmCard,
    TeacherLibraryPage,
  ],
  providers: [WorkspaceStore],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App implements OnInit {
  protected readonly ui = ui;
  private readonly workspace = inject(WorkspaceStore);
  private readonly api = inject(StudioApi);
  protected readonly authState = signal<'checking' | 'auth' | 'ready'>('checking');
  protected get path() { return location.pathname; }
  protected readonly libraryTitle = $localize`:@@teacherLibraryNav:Knowledge base`;
  protected readonly authCopy = authCopy;
  protected readonly teacher = signal<TeacherProfile | null>(null);
  protected get vm() {
    return this.workspace.view;
  }

  protected readonly locale = interfaceLocale;
  protected readonly switchingLanguage = signal(false);
  protected readonly copy = designCopy;
  protected readonly mobileMenu = signal(false);
  protected readonly pendingLocale = signal<InterfaceLocale | null>(null);
  protected readonly classTrail = signal<{ classTitle: string; lessonTitle?: string } | null>(null);

  protected readonly destinations = [
    { id: 'today', label: $localize`:@@todayNav:Today`, icon: 'clock' },
    { id: 'classes', label: ui('Classes'), icon: 'book' },
    { id: 'documents', label: ui('Documents'), icon: 'docs' },
    { id: 'types', label: $localize`:@@documentTypes:Document types`, icon: 'grid' },
    { id: 'assessments', label: $localize`:@@assessmentsNav:Assessments`, icon: 'check' },
    { id: 'audit', label: $localize`:@@aiActivityNav:AI activity`, icon: 'audit' },
  ] as const;

  protected get currentDestination() {
    if (this.path === '/library') return null;
    if (this.vm.doc && this.vm.tab === 'submissions') return 'assessments';
    return this.vm.section;
  }

  protected navigate(section: (typeof this.destinations)[number]['id']) {
    if (this.path === '/profile') { location.assign('/'); return; }
    this.mobileMenu.set(false);
    if (section === 'documents') void this.vm.open(undefined, 'brief', true);
    else void this.vm.openLibrary(section, true);
  }
  protected openTeacherLibrary() {
    this.mobileMenu.set(false);
    history.pushState(null, '', '/library?lang=' + this.locale);
  }
  protected async signOut() {
    try { await this.api.request('/auth/logout', { method: 'POST' }); }
    finally { location.assign('/login'); }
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
    void this.checkAuth();
  }

  private async checkAuth() {
    const authRoute = location.pathname === '/login' || location.pathname === '/register';
    try {
      const teacher = await this.api.request<TeacherProfile>('/auth/me');
      if (authRoute) location.replace('/');
      else {
        this.teacher.set(teacher);
        this.authState.set('ready');
        this.workspace.connect();
      }
    } catch (error) {
      if (error instanceof Error && 'status' in error && error.status !== 401) {
        if (authRoute) this.authState.set('auth');
        else location.replace('/login?network=1&next=' + encodeURIComponent(location.pathname + location.search + location.hash));
        return;
      }
      if (authRoute) this.authState.set('auth');
      else location.replace('/login?next=' + encodeURIComponent(location.pathname + location.search + location.hash));
    }
  }
}
