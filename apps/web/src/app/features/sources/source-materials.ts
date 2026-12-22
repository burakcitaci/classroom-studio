import { HlmCard } from '../../shared/helm/hlm-card';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmField, HlmInput, HlmNativeSelect, HlmTextarea, HlmCheckbox } from '../../shared/helm/hlm-field';
import { HlmBadge } from '../../shared/helm/hlm-badge';
import { ui } from '../../core/i18n/ui-messages';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { WorkspaceStore } from '../workspace/workspace-store';
import { Icon } from '../../shared/icon/icon';
import { FormsModule } from '@angular/forms';
import { roleLabels, type ClassMaterial, type Source, type SourceRole } from '../../../../../../libs/contracts/src';

@Component({
  selector: 'studio-source-materials',
  imports: [HlmCard, HlmCheckbox, HlmButton, HlmField, HlmInput, HlmNativeSelect, HlmTextarea, HlmBadge, FormsModule, Icon],
  templateUrl: './source-materials.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SourceMaterials {
  protected readonly ui = ui;
  private readonly workspace = inject(WorkspaceStore);

  protected get vm() {
    return this.workspace.view;
  }
  protected sourceRoles(selected?: SourceRole): SourceRole[] {
    const choices: SourceRole[] = ['stimulus', 'answerKey', 'format', 'teacherReference'];
    if (selected === 'content' || selected === 'both') choices.push(selected);
    return choices;
  }

  protected readonly roleLabels = roleLabels;
  protected chooseRole(source: Source, role: SourceRole | '') {
    if (!role) {
      this.vm.selectSource(source, false);
      return;
    }
    if (!this.vm.role(source.id)) this.vm.selectSource(source, true);
    this.vm.changeRole(source.id, role);
  }

  protected stimulusLabel(id: string) {
    return this.materialLabel(id) ??
      'M' + (this.vm.settings.sources.filter((source) => source.role === 'stimulus').length + 1);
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

  protected async loadMaterials(event: Event) {
    if (!(event.target as HTMLDetailsElement).open) return;
    await this.updateMaterials(async () => this.materials.set(await this.vm.loadMaterials()));
  }

  protected async share(source: Source) {
    await this.updateMaterials(async () => this.materials.set(await this.vm.shareMaterial(source)));
  }

  protected async attach(material: ClassMaterial) {
    await this.updateMaterials(() => this.vm.attachMaterial(material.id));
  }

  protected attached(material: ClassMaterial) {
    return this.vm.activeSources.some((source) => source.id === material.id || source.materialId === material.id);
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
