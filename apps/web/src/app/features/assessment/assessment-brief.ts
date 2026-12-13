import { HlmCard } from '../../shared/helm/hlm-card';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmField, HlmInput, HlmNativeSelect, HlmTextarea, HlmRadio } from '../../shared/helm/hlm-field';
import { HlmBadge } from '../../shared/helm/hlm-badge';
import { GenerationControls } from '../workspace/generation-controls';
import { DocumentTypesManager } from '../document-types/document-types-manager';
import type { DocumentType } from '../../../../../../libs/contracts/src';
import { ui } from '../../core/i18n/ui-messages';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { WorkspaceStore } from '../workspace/workspace-store';
import { Icon } from '../../shared/icon/icon';
import { FormsModule } from '@angular/forms';
import { modes, topicTextLimit, type RagMode } from '../../../../../../libs/contracts/src';
import { SourceMaterials } from '../sources/source-materials';

@Component({
  selector: 'studio-assessment-brief',
  imports: [
    HlmCard,
    HlmRadio,
    HlmButton,
    HlmField,
    HlmInput,
    HlmNativeSelect,
    HlmTextarea,
    HlmBadge,
    FormsModule,
    Icon,
    SourceMaterials,
    DocumentTypesManager,
    GenerationControls,
  ],
  templateUrl: './assessment-brief.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssessmentBrief {
  protected readonly ui = ui;
  private readonly workspace = inject(WorkspaceStore);

  protected get vm() {
    return this.workspace.view;
  }

  protected get selectedMaterialStatus() {
    const { activeSources, settings } = this.vm;
    const selected = new Set(settings.sources.map((source) => source.id));
    const materials = activeSources.filter((source) => selected.has(source.id));
    if (materials.some((source) => source.status === 'error')) return 'attention';
    if (materials.some((source) => source.status !== 'ready')) return 'processing';
    return materials.length ? 'ready' : undefined;
  }

  protected showTypes = false;
  protected readonly hasSelectedType = (type: DocumentType) => type.id === this.vm.settings.brief.documentType?.id;
  protected readonly modes = modes;
  protected readonly topicTextLimit = topicTextLimit;
  protected readonly modeInfo: Record<RagMode, string> = {
    Off: $localize`:@@ui_7c690a44b31f:Use your brief and pasted notes.`,
    Basic: $localize`:@@ui_f4f3deac8bcf:Find excerpts with similar meaning.`,
    Advanced: $localize`:@@ui_6cbbec3b1fa7:Blend meaning and keywords. Remove repeats.`,
    Graph: $localize`:@@ui_baf82268b190:Follow related topics and nearby passages.`,
  };
}
