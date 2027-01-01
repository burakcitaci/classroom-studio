import { HlmCard } from '../../shared/helm/hlm-card';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmField, HlmInput, HlmNativeSelect, HlmTextarea, HlmRadio, HlmCheckbox } from '../../shared/helm/hlm-field';
import { HlmBadge } from '../../shared/helm/hlm-badge';
import { GenerationControls } from '../workspace/generation-controls';
import { ui } from '../../core/i18n/ui-messages';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { GenerationApi } from '../generation/generation-api';
import { WorkspaceStore } from '../workspace/workspace-store';
import { Icon } from '../../shared/icon/icon';
import { FormsModule } from '@angular/forms';
import { defaultInclusions, isLegacyGradingPrompt, afbTargets, modes, topicTextLimit, type RagMode } from '../../../../../../libs/contracts/src';
import { SourceMaterials } from '../sources/source-materials';

@Component({
  selector: 'studio-assessment-brief',
  imports: [
    HlmCard,
    HlmRadio,
    HlmCheckbox,
    HlmButton,
    HlmField,
    HlmInput,
    HlmNativeSelect,
    HlmTextarea,
    HlmBadge,
    FormsModule,
    Icon,
    SourceMaterials,
    GenerationControls,
  ],
  templateUrl: './assessment-brief.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssessmentBrief {
  protected readonly ui = ui;
  private readonly api = inject(GenerationApi);
  protected readonly draftInstructions = signal('');
  protected readonly instructionsLoading = signal(false);
  protected readonly instructionsError = signal(false);

  protected async loadDraftInstructions() {
    const id = this.vm.doc?.id;
    if (!id || this.draftInstructions() || this.instructionsLoading()) return;
    this.instructionsLoading.set(true);
    this.instructionsError.set(false);
    try {
      const result = await this.api.instructions(id);
      this.draftInstructions.set(result.instructions);
    } catch {
      this.instructionsError.set(true);
    } finally {
      this.instructionsLoading.set(false);
    }
  }

  private readonly workspace = inject(WorkspaceStore);

  protected get inclusions() {
    return this.vm.settings.inclusions ?? defaultInclusions;
  }

  protected setInclusion(key: keyof typeof defaultInclusions, enabled: boolean) {
    const next = { ...this.inclusions, [key]: enabled };
    if (!next.student && !next.teacher) return;
    this.vm.settings.inclusions = next;
    this.vm.change();
  }

  protected get examPlan() {
    return this.vm.examPlan;
  }

  protected readonly afbLevels = ['I', 'II', 'III'] as const;
  protected get savedPreset() {
    const { totalPoints, duration } = this.vm.settings.brief;
    if (totalPoints === 80 && duration === 240) return 'Abitur';
    if (totalPoints === 60 && duration === 180) return 'Klausur';
    if (totalPoints === 40 && duration === 90) return $localize`:@@practicePreset:Practice exam`;
    return $localize`:@@customPresetName:Custom`;
  }

  protected customPreset = false;
  protected readonly generalExample = $localize`:@@examGeneralExample:Describe the tasks the draft should include.`;
  protected get curriculum() {
    const config = this.vm.settings.brief.documentType?.curriculum;
    return config && (config.url || config.materialRequirements || Object.values(config.areas).some((area) =>
      area.description || area.operators.length || area.percentage !== null)) ? config : undefined;
  }

  protected get taskSequence() {
    const text = this.vm.settings.brief.brief;
    return this.examPlan && isLegacyGradingPrompt(text) ? '' : text;
  }

  protected setTaskSequence(text: string) {
    this.vm.settings.brief.brief = text;
    this.vm.change();
  }

  protected get draftFailure() {
    const job = this.vm.recent;
    if (this.vm.active || job?.stage !== 'failed' || job.settings.questionId || job.settings.adaptation) return;
    return job;
  }

  protected get canGenerate() {
    return !this.vm.planEditing && !!this.vm.provider && !this.vm.busy && !this.vm.active && !this.vm.reviewBlocked &&
      !!this.taskSequence.trim() &&
      (!this.examPlan || (!!this.vm.settings.brief.totalPoints && this.hasIndexedMaterial && this.targetAfb?.valid !== false)) &&
      (this.vm.provider !== 'ollama' || !!this.vm.generationModel);
  }

  protected readonly saveBeforeGenerating = $localize`:@@examSaveBeforeGenerating:Save the plan to enable generation.`;

  protected readonly generateHelp = $localize`:@@examGenerateHelp:Enter a task sequence and point target, then select at least one indexed source.`;

  protected get targetAfb() {
    return afbTargets(this.vm.settings.brief);
  }

  protected applyPreset(totalPoints: number, duration: number) {
    const brief = this.vm.settings.brief;
    Object.assign(brief, { totalPoints, duration });
    this.vm.change();
  }

  protected get vm() {
    return this.workspace.view;
  }

  protected get hasIndexedMaterial() {
    return this.vm.activeSources.some((source) => source.status === 'ready' && !!this.vm.role(source.id));
  }

  protected get selectedMaterialStatus() {
    const { activeSources, settings } = this.vm;
    const selected = new Set(settings.sources.map((source) => source.id));
    const materials = activeSources.filter((source) => selected.has(source.id));
    if (materials.some((source) => source.status === 'error')) return 'attention';
    if (materials.some((source) => source.status !== 'ready')) return 'processing';
    return materials.length ? 'ready' : undefined;
  }

  protected readonly modes = modes;
  protected readonly topicTextLimit = topicTextLimit;
  protected readonly modeInfo: Record<RagMode, string> = {
    Off: $localize`:@@ui_7c690a44b31f:Use your brief and pasted notes.`,
    Basic: $localize`:@@ui_f4f3deac8bcf:Find excerpts with similar meaning.`,
    Advanced: $localize`:@@ui_6cbbec3b1fa7:Blend meaning and keywords. Remove repeats.`,
    Graph: $localize`:@@ui_baf82268b190:Follow related topics and nearby passages.`,
  };
}
