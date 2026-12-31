import { HlmCard } from '../../shared/helm/hlm-card';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmField, HlmInput, HlmNativeSelect, HlmCheckbox } from '../../shared/helm/hlm-field';
import { HlmBadge } from '../../shared/helm/hlm-badge';
import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { FormsModule } from '@angular/forms';
import type { ClassMaterialInput, ClassTopic, LibraryMaterial } from '../../../../../../libs/contracts/src';
import { ui } from '../../core/i18n/ui-messages';
import { Icon } from '../../shared/icon/icon';
import { TeacherDialog } from '../../shared/teacher-dialog/teacher-dialog';
import { ClassroomsApi } from './classrooms-api';
import type { TeacherSource } from '../sources/teacher-library-page';

interface PendingFile extends ClassMaterialInput {
  file: File;
  error?: string;
}

@Component({
  selector: 'studio-class-library',
  imports: [
    HlmCard,
    HlmCheckbox,
    HlmButton,
    HlmField,
    HlmInput,
    HlmNativeSelect,
    HlmBadge,
    FormsModule,
    Icon,
    NgTemplateOutlet,
    TeacherDialog,
  ],
  templateUrl: './class-library.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassLibraryPanel {
  readonly classId = input.required<string>();
  readonly archived = input.required<boolean>();
  readonly section = input.required<'topics' | 'materials'>();
  private readonly api = inject(ClassroomsApi);
  protected readonly ui = ui;
  protected readonly library = this.api.watchLibrary(this.classId);
  protected readonly topics = computed(() => (this.library.hasValue() ? this.library.value().topics : []));
  protected readonly materials = computed(() => (this.library.hasValue() ? this.library.value().materials : []));
  protected readonly visibleMaterials = computed(() => {
    const topic = this.filter();
    return this.materials().filter(
      (item) => !topic || (topic === 'untagged' ? !item.topicIds.length : item.topicIds.includes(topic)),
    );
  });
  protected readonly busy = signal(false);
  protected readonly filter = signal('');
  protected readonly error = signal('');
  protected readonly feedback = signal('');
  protected readonly pending = signal<PendingFile[]>([]);
  protected readonly picker = signal(false);
  protected readonly teacherSources = signal<TeacherSource[]>([]);
  protected readonly removing = signal<LibraryMaterial | null>(null);
  protected readonly alreadyLinked = $localize`:@@teacherLibraryAlreadyLinked:Already linked`;
  protected readonly addLabel = $localize`:@@libraryLinkAction:Add`;
  protected isLinked(id: string) { return this.materials().some((item) => item.id === id); }

  protected async openPicker() {
    this.error.set('');
    try { this.teacherSources.set(await this.api.teacherSources()); this.picker.set(true); }
    catch { this.error.set('Die Wissensdatenbank konnte nicht geladen werden.'); }
  }

  protected async linkSource(id: string) {
    await this.run(async () => {
      await this.api.linkSource(this.classId(), id);
      this.picker.set(false);
      this.library.reload();
    });
  }

  protected async unlinkSource() {
    const material = this.removing();
    if (!material) return;
    await this.run(async () => {
      await this.api.unlinkSource(this.classId(), material.id);
      this.removing.set(null);
      this.library.reload();
    });
  }
  protected readonly editingTopic = signal<ClassTopic | null>(null);
  protected readonly editingMaterial = signal<(ClassMaterialInput & { id: string }) | null>(null);
  protected topicTitle = '';
  protected uploadTopic = '';

  protected canUpload() {
    return this.pending().every((item) => !!item.name.trim());
  }

  protected skipFile(item: PendingFile) {
    this.pending.update((files) => files.filter((file) => file !== item));
  }

  protected readonly topicHeading = {
    add: $localize`:@@topicAdd:Add topic`,
    edit: $localize`:@@topicRename:Rename topic`,
  };

  protected stage(files: FileList | null) {
    this.error.set('');
    this.feedback.set('');
    this.uploadTopic = '';
    this.pending.set(
      Array.from(files ?? [], (file) => ({
        file,
        name: (file.name.replace(/\.[^.]+$/, '').trim() || file.name).slice(0, 220),
        topicIds: this.filter() && this.filter() !== 'untagged' ? [this.filter()] : [],
      })),
    );
  }

  protected editTopic(topic: ClassTopic = { id: '', title: '' }) {
    this.error.set('');
    this.topicTitle = topic.title;
    this.editingTopic.set(topic);
  }

  protected editMaterial(material: LibraryMaterial) {
    this.error.set('');
    this.editingMaterial.set({ id: material.id, name: material.name, topicIds: [...material.topicIds] });
  }

  protected closeDialog() {
    this.error.set('');
    this.pending.set([]);
    this.editingTopic.set(null);
    this.editingMaterial.set(null);
  }

  protected toggleTopic(item: ClassMaterialInput, id: string, checked: boolean) {
    item.topicIds = checked ? [...item.topicIds, id] : item.topicIds.filter((value) => value !== id);
  }

  protected saveTopic(topic: ClassTopic) {
    return this.run(async () => {
      await this.api.saveTopic(this.classId(), this.topicTitle, topic.id || undefined);
      this.editingTopic.set(null);
      this.library.reload();
    });
  }

  protected addUploadTopic() {
    return this.run(async () => {
      const topic = await this.api.saveTopic(this.classId(), this.uploadTopic);
      for (const item of this.pending()) this.toggleTopic(item, topic.id, true);
      this.uploadTopic = '';
      this.library.reload();
    });
  }

  protected async moveTopic(topic: ClassTopic, direction: 'up' | 'down') {
    await this.run(async () => {
      const topics = await this.api.moveTopic(this.classId(), topic.id, direction);
      if (this.library.hasValue()) this.library.update((data) => ({ ...data, topics }));
      this.library.reload();
    });
  }

  protected saveMaterial(material: ClassMaterialInput & { id: string }) {
    return this.run(async () => {
      await this.api.saveMaterial(this.classId(), material.id, { name: material.name, topicIds: material.topicIds });
      this.editingMaterial.set(null);
      this.library.reload();
    });
  }

  protected upload() {
    return this.run(async () => {
      const files = this.pending();
      if (files.some((item) => !item.name.trim())) return;
      const remaining: PendingFile[] = [];
      for (const item of files) {
        try {
          await this.api.uploadMaterial(this.classId(), item.file, item);
        } catch (error) {
          remaining.push({ ...item, error: this.message(error) });
        }
      }
      this.pending.set(remaining);
      if (remaining.length < files.length) {
        this.feedback.set($localize`:@@libraryUploadStarted:Files uploaded. Studio is preparing them for use.`);
        this.library.reload();
      }
    });
  }

  protected count(topic: string) {
    return this.materials().filter((item) => item.topicIds.includes(topic)).length;
  }

  protected message(error: unknown) {
    return error instanceof Error ? error.message : $localize`:@@ui_83a6fd7b7878:Please try again.`;
  }

  private async run(work: () => Promise<void>) {
    if (this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    try {
      await work();
    } catch (error) {
      this.error.set(this.message(error));
    } finally {
      this.busy.set(false);
    }
  }
}
