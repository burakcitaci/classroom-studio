import { HlmCard } from '../../shared/helm/hlm-card';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmCheckbox, HlmField, HlmInput, HlmNativeSelect, HlmTextarea } from '../../shared/helm/hlm-field';
import { HlmBadge } from '../../shared/helm/hlm-badge';
import { ui } from '../../core/i18n/ui-messages';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { WorkspaceStore } from '../workspace/workspace-store';
import { Icon } from '../../shared/icon/icon';
import { FormsModule } from '@angular/forms';
import { roleLabels, type ClassMaterial, type Source } from '../../../../../../libs/contracts/src';
import { ClassroomsApi } from '../classrooms/classrooms-api';
import { TeacherDialog } from '../../shared/teacher-dialog/teacher-dialog';
import { ApiError } from '../../core/studio-api';
import type { TeacherSource } from './teacher-library-page';

@Component({
  selector: 'studio-source-materials',
  imports: [HlmCard, HlmButton, HlmCheckbox, HlmField, HlmInput, HlmNativeSelect, HlmTextarea, HlmBadge, FormsModule, Icon, TeacherDialog],
  templateUrl: './source-materials.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SourceMaterials {
  protected readonly ui = ui;
  private readonly workspace = inject(WorkspaceStore);
  private readonly classrooms = inject(ClassroomsApi);

  protected get vm() {
    return this.workspace.view;
  }
  protected readonly roleLabels = roleLabels;
  protected chooseRole(source: Source, role: 'content' | '') {
    if (!role) {
      this.vm.selectSource(source, false);
      return;
    }
    if (this.vm.role(source.id)) this.vm.changeRole(source.id, 'content');
    else this.vm.selectSource(source, true);
  }

  protected materialLabel(id: string) {
    const index = this.vm.settings.sources.filter((source) => source.role === 'stimulus').findIndex((source) => source.id === id);
    return index < 0 ? undefined : 'M' + (index + 1);
  }

  protected openSource?: string;
  protected drag = false;
  protected readonly materials = signal<ClassMaterial[]>([]);
  protected readonly materialsBusy = signal(false);
  protected readonly materialsError = signal('');
  protected readonly libraryPickerOpen = signal(false);
  protected readonly librarySources = signal<TeacherSource[]>([]);
  protected readonly librarySearch = signal('');
  protected readonly libraryChoices = signal<string[]>([]);
  protected readonly libraryBusy = signal(false);
  protected readonly libraryError = signal('');
  protected readonly libraryMatches = () => this.librarySources().filter((source) =>
    !source.material_id && source.name.toLocaleLowerCase().includes(this.librarySearch().toLocaleLowerCase()));
  protected readonly selectedMaterials = () => this.vm.activeSources.filter((source) => !!this.vm.role(source.id));

  protected async openLibraryPicker() {
    if (!this.vm.doc?.context || this.libraryBusy()) return;
    this.libraryPickerOpen.set(true);
    this.libraryChoices.set([]);
    this.librarySearch.set('');
    this.libraryError.set('');
    this.libraryBusy.set(true);
    try { this.librarySources.set(await this.classrooms.teacherSources()); }
    catch (error) { this.libraryError.set(this.errorMessage(error)); }
    finally { this.libraryBusy.set(false); }
  }

  protected linkedToClass(source: TeacherSource) {
    let links = source.linked_classes;
    if (typeof links === 'string') {
      try { links = JSON.parse(links) as { class_id: string }[]; }
      catch { links = []; }
    }
    return Array.isArray(links) && links.some((link) => link.class_id === this.vm.doc?.context?.classId);
  }

  protected alreadyAttached(source: TeacherSource) {
    return this.hasDocumentCopy(source) && this.vm.activeSources.some((item) =>
      (item.id === source.id || item.materialId === source.id) && !!this.vm.role(item.id));
  }

  private hasDocumentCopy(source: TeacherSource) {
    return this.vm.activeSources.some((item) => item.id === source.id || item.materialId === source.id);
  }

  protected hasRoomForChoices() {
    const additional = this.libraryChoices().filter((id) => {
      const source = this.librarySources().find((item) => item.id === id);
      return source && !this.hasDocumentCopy(source);
    }).length;
    return this.vm.activeSourceCount + additional <= this.vm.sourceLimit;
  }

  protected sourceType(source: TeacherSource) {
    return (source.file_ext || source.extension || source.name.match(/\.([^.]+)$/)?.[1] || source.type).replace('.', '').toUpperCase();
  }

  protected toggleLibraryChoice(id: string, checked: boolean) {
    this.libraryChoices.update((choices) => checked ? [...choices, id] : choices.filter((choice) => choice !== id));
  }

  protected async addLibraryChoices() {
    const classId = this.vm.doc?.context?.classId;
    if (!classId || this.libraryBusy()) return;
    this.libraryBusy.set(true);
    this.libraryError.set('');
    try {
      for (const id of this.libraryChoices()) {
        const source = this.librarySources().find((item) => item.id === id);
        if (!source || (!this.hasDocumentCopy(source) && this.vm.activeSourceCount >= this.vm.sourceLimit)) break;
        if (!this.linkedToClass(source)) {
          try { await this.classrooms.linkSource(classId, id); }
          catch (error) {
            if (!(error instanceof ApiError && error.status === 409)) throw error;
            const materials = await this.vm.loadMaterials();
            if (!materials.some((item) => item.id === id)) throw error;
          }
        }
        await this.vm.attachMaterial(id);
      }
      this.libraryPickerOpen.set(false);
    } catch (error) { this.libraryError.set(this.errorMessage(error)); }
    finally { this.libraryBusy.set(false); }
  }

  private errorMessage(error: unknown) {
    if (error instanceof ApiError && error.status === 403)
      return $localize`:@@sourceLibraryForbidden:You cannot use this source in the current class.`;
    if (error instanceof ApiError && error.status === 409)
      return $localize`:@@sourceLibraryConflict:This source changed. Reload the library and try again.`;
    return error instanceof Error ? error.message : $localize`:@@sourceLibraryFailed:Could not add sources from the knowledge base.`;
  }

  protected async loadMaterials(event: Event) {
    if (!(event.target as HTMLDetailsElement).open) return;
    await this.updateMaterials(async () => this.materials.set(await this.vm.loadMaterials()));
  }

  protected async attach(material: ClassMaterial) {
    await this.updateMaterials(() => this.vm.attachMaterial(material.id));
  }

  protected attached(material: ClassMaterial) {
    return this.vm.activeSources.some((source) => source.id === material.id || source.materialId === material.id);
  }

  protected remove(source: Source) {
    if (source.type === 'file' && source.status === 'error' && !source.retryable) {
      void this.vm.removeSource(source);
    } else {
      void this.vm.archiveSource(source);
    }
  }

  private async updateMaterials(work: () => Promise<void>) {
    if (this.materialsBusy()) return;
    this.materialsBusy.set(true);
    this.materialsError.set('');
    try {
      await work();
    } catch (error) {
      this.materialsError.set(error instanceof Error ? error.message : String(error));
    } finally {
      this.materialsBusy.set(false);
    }
  }

  protected drop(event: DragEvent) {
    event.preventDefault();
    this.drag = false;
    void this.vm.upload(event.dataTransfer?.files ?? null);
  }
}
