import { ChangeDetectionStrategy, Component, inject, signal, type OnDestroy, type OnInit } from '@angular/core';
import { StudioApi } from '../../core/studio-api';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmCard } from '../../shared/helm/hlm-card';
import { Icon } from '../../shared/icon/icon';
import { TeacherDialog } from '../../shared/teacher-dialog/teacher-dialog';
import { ui } from '../../core/i18n/ui-messages';
import { HlmTooltipImports } from '@spartan-ng/helm/tooltip';
import type { ClassroomSummary } from '../../../../../../libs/contracts/src';

export interface TeacherSource {
  id: string;
  name: string;
  type: 'file' | 'note';
  status: string;
  error?: string | null;
  archived: boolean;
  deletable: boolean;
  used_by_documents: boolean;
  position: number;
  file_ext?: string | null;
  extension?: string | null;
  chunk_count?: number | null;
  chunkCount?: number | null;
  material_id?: string | null;
  linked_classes?: TeacherSourceClass[] | string | null;
}

interface TeacherSourceClass {
  class_id?: string | null;
  class_name?: string | null;
  className?: string | null;
  name?: string | null;
  display_name?: string | null;
  source_id?: string | null;
}

@Component({
  selector: 'studio-teacher-library-page',
  imports: [HlmButton, HlmCard, Icon, TeacherDialog, HlmTooltipImports],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="grid gap-4">
      <header class="flex flex-wrap items-center justify-between gap-3">
        <h1 class="text-2xl font-semibold" i18n="@@teacherLibraryTitle">My knowledge base</h1>
        <input #uploadInput class="sr-only" type="file" accept=".pdf,.docx,.txt" (change)="upload($event)" />
        <button hlmBtn type="button" [disabled]="busy()" (click)="uploadInput.click()"><studio-icon name="upload" /><span i18n="@@teacherLibraryUpload">Upload file</span></button>
      </header>
      @if (error()) { <p role="alert" class="text-destructive">{{ error() }}</p> }
      @if (!items().length && !loading()) {
        <p hlmCard class="p-6" i18n="@@teacherLibraryEmpty">No sources yet. Upload a file to start your knowledge base.</p>
      }
      @for (item of items(); track item.id) {
        <article hlmCard class="grid gap-2 p-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="font-semibold">{{ item.name }}</h2>
            <span class="rounded-full border border-border px-2 py-1 text-xs"
              [hlmTooltip]="item.error ? ui(item.error) : null"
              [attr.aria-label]="item.error ? statusLabel(item) + ': ' + ui(item.error) : null"
              [attr.tabindex]="item.error ? 0 : null">{{ statusLabel(item) }}</span>
          </div>
          <p class="text-sm text-muted-foreground">{{ fileType(item) }} @if (chunkCount(item) !== null) { · {{ chunkCount(item) }} Chunks }</p>
          <div class="flex flex-wrap items-center gap-2 text-sm">
            <span class="text-muted-foreground" i18n="@@teacherLibraryLinked">Used in:</span>
            @for (linked of linkedClasses(item); track linked.class_id) {
              <a class="rounded-full border border-border px-2 py-1" [href]="'/?class=' + linked.class_id">{{ classLabel(linked, item) }}</a>
            } @empty { <span class="text-muted-foreground" i18n="@@teacherLibraryUnlinked">Not assigned to a class yet</span> }
            <button hlmBtn variant="ghost" size="sm" type="button" [disabled]="busy() || item.archived" (click)="openPicker(item)" i18n="@@teacherLibraryAddClass">+ Class</button>
            <button hlmBtn variant="ghost" size="sm" type="button" [disabled]="busy() || !item.deletable" (click)="deleting.set(item)" i18n="@@teacherLibraryDelete">Delete</button>
            @if (!item.deletable) {
              <span class="text-xs text-muted-foreground">{{ item.used_by_documents ? documentDeleteHint : deleteHint }}</span>
            }
          </div>
        </article>
      }
    </section>
    @if (linking(); as item) {
      <studio-teacher-dialog [title]="linkTitle" [busy]="busy()" (closed)="linking.set(null)">
        <div class="grid gap-2">
          @for (room of classes(); track room.id) {
            <button hlmBtn variant="outline" type="button" [disabled]="busy() || linked(item, room.id)" (click)="link(item, room.id)">{{ room.title }}{{ linked(item, room.id) ? ' · ' + alreadyLinked : '' }}</button>
          }
        </div>
      </studio-teacher-dialog>
    }
    @if (deleting(); as item) {
      <studio-teacher-dialog [title]="deleteTitle" [busy]="busy()" (closed)="deleting.set(null)">
        <p i18n="@@teacherLibraryDeleteConfirm">This source will be deleted from your knowledge base. This cannot be undone.</p>
        <button hlmBtn type="button" (click)="remove(item)" i18n="@@teacherLibraryDelete">Delete</button>
      </studio-teacher-dialog>
    }
  `,
})
export class TeacherLibraryPage implements OnInit, OnDestroy {
  private readonly api = inject(StudioApi);
  protected readonly ui = ui;
  protected readonly items = signal<TeacherSource[]>([]);
  protected readonly loading = signal(true);
  protected readonly busy = signal(false);
  protected readonly error = signal('');
  protected readonly classes = signal<ClassroomSummary[]>([]);
  protected readonly linking = signal<TeacherSource | null>(null);
  protected readonly deleting = signal<TeacherSource | null>(null);
  protected readonly linkTitle = $localize`:@@teacherLibraryLinkTitle:Link to class`;
  protected readonly deleteTitle = $localize`:@@teacherLibraryDeleteTitle:Delete source`;
  protected readonly deleteHint = $localize`:@@teacherLibraryDeleteHint:Remove from all classes first`;
  protected readonly documentDeleteHint = $localize`:@@teacherLibraryDocumentDeleteHint:This source is kept because a document uses it.`;
  protected readonly alreadyLinked = $localize`:@@teacherLibraryAlreadyLinked:Already linked`;
  private refreshTimer?: ReturnType<typeof setTimeout>;

  ngOnInit() { void this.refresh(); }
  ngOnDestroy() { clearTimeout(this.refreshTimer); }
  protected fileType(item: TeacherSource) {
    const extension = item.file_ext || item.extension || item.name.match(/\.([^.]+)$/)?.[1];
    return extension?.replace('.', '').toUpperCase() || (item.type === 'note' ? 'Notiz' : 'Datei');
  }
  protected chunkCount(item: TeacherSource) {
    const count = item.chunk_count ?? item.chunkCount;
    return typeof count === 'number' && Number.isFinite(count) ? count : null;
  }
  protected classLabel(link: TeacherSourceClass, item: TeacherSource) {
    // A default material display name is the source name, not a class label.
    const displayName = link.display_name === item.name ? null : link.display_name;
    return [displayName, link.class_name, link.className, link.name, link.class_id]
      .find((value) => typeof value === 'string' && value.trim())?.trim() ?? '';
  }
  protected linkedClasses(item: TeacherSource) {
    let links = item.linked_classes;
    if (typeof links === 'string') {
      try { links = JSON.parse(links) as TeacherSourceClass[]; } catch { links = []; }
    }
    return Array.isArray(links) ? links.filter((link): link is TeacherSourceClass =>
      !!link && typeof link.class_id === 'string' && !!link.class_id.trim() && !!this.classLabel(link, item)) : [];
  }
  protected statusLabel(item: TeacherSource) {
    if (item.status === 'ready') return this.fileType(item);
    return item.status === 'error'
      ? $localize`:@@teacherLibraryError:Needs attention`
      : $localize`:@@teacherLibraryProcessing:Processing file…`;
  }
  protected linked(item: TeacherSource, classId: string) { return this.linkedClasses(item).some((entry) => entry.class_id === classId); }
  protected async openPicker(item: TeacherSource) {
    try { this.classes.set(await this.api.request<ClassroomSummary[]>('/classes')); this.linking.set(item); }
    catch { this.error.set('Klassen konnten nicht geladen werden.'); }
  }
  protected async link(item: TeacherSource, classId: string) {
    this.busy.set(true);
    try {
      await this.api.request('/classes/' + classId + '/materials', { method: 'POST', body: { source_id: item.id } });
      this.linking.set(null);
      await this.refresh();
    } catch { this.error.set('Die Quelle konnte nicht verlinkt werden.'); }
    finally { this.busy.set(false); }
  }
  protected async refresh() {
    clearTimeout(this.refreshTimer);
    try {
      const items = await this.api.request<TeacherSource[]>('/library');
      this.items.set(items);
      if (items.some((item) => item.status === 'extracting' || item.status === 'indexing'))
        this.refreshTimer = setTimeout(() => void this.refresh(), 1500);
    }
    catch { this.error.set('Die Wissensdatenbank konnte nicht geladen werden.'); }
    finally { this.loading.set(false); }
  }
  protected async upload(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const form = new FormData();
    form.set('file', file);
    this.busy.set(true);
    try { await this.api.request('/library/upload', { method: 'POST', body: form }); await this.refresh(); }
    catch { this.error.set('Die Datei konnte nicht hochgeladen werden.'); }
    finally { input.value = ''; this.busy.set(false); }
  }
  protected async remove(item: TeacherSource) {
    this.busy.set(true);
    try { await this.api.request('/library/' + item.id, { method: 'DELETE' }); this.deleting.set(null); await this.refresh(); }
    catch { this.error.set('Die Quelle konnte nicht gelöscht werden.'); }
    finally { this.busy.set(false); }
  }
}
