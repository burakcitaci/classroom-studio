import { HlmCard } from '../../shared/helm/hlm-card';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmField, HlmInput, HlmNativeSelect, HlmTextarea, HlmRadio, HlmCheckbox } from '../../shared/helm/hlm-field';
import { HlmBadge } from '../../shared/helm/hlm-badge';
import { GenerationControls } from '../workspace/generation-controls';
import { DocumentTypesManager } from '../document-types/document-types-manager';
import type { DocumentType } from '../../../../../../libs/contracts/src';
import { ui } from '../../core/i18n/ui-messages';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { StudioApi } from '../../core/studio-api';
import { WorkspaceStore } from '../workspace/workspace-store';
import { Icon } from '../../shared/icon/icon';
import { FormsModule } from '@angular/forms';
import { abiturTaskExample, defaultInclusions, isExamPlan, isLegacyGradingPrompt, afbTargets, modes, topicTextLimit, type RagMode } from '../../../../../../libs/contracts/src';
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
    DocumentTypesManager,
    GenerationControls,
  ],
  templateUrl: './assessment-brief.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AssessmentBrief {
  protected readonly ui = ui;
  private readonly api = inject(StudioApi);
  protected readonly draftInstructions = signal('');
  protected readonly instructionsLoading = signal(false);
  protected readonly instructionsError = signal(false);

  protected async loadDraftInstructions() {
    const id = this.vm.doc?.id;
    if (!id || this.draftInstructions() || this.instructionsLoading()) return;
    this.instructionsLoading.set(true);
    this.instructionsError.set(false);
    try {
      const result = await this.api.request<{ instructions: string }>('/documents/' + id + '/jobs/draft-instructions');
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
    return isExamPlan(this.vm.settings.brief);
  }

  protected readonly operators = [
    { level: 'I', description: $localize`:@@examOperatorRecall:Recall and describe` },
    { level: 'II', description: $localize`:@@examOperatorAnalyze:Analyze and explain` },
    { level: 'III', description: $localize`:@@examOperatorEvaluate:Discuss and evaluate` },
  ] as const;
  protected customPreset = false;
  protected readonly generalExample = $localize`:@@examGeneralExample:Describe the tasks the draft should include.`;
  protected readonly taskExample = abiturTaskExample;
  protected readonly curriculumLink = 'https://www.schulentwicklung.nrw.de/lehrplaene/';

  protected get taskSequence() {
    const text = this.vm.settings.brief.brief;
    return this.examPlan && isLegacyGradingPrompt(text) ? '' : text;
  }

  protected setTaskSequence(text: string) {
    this.vm.settings.brief.brief = text;
    this.vm.change();
  }

  protected get canGenerate() {
    return !!this.vm.provider && !this.vm.busy && !this.vm.active && !this.vm.reviewBlocked &&
      !!this.taskSequence.trim() &&
      (!this.examPlan || (!!this.vm.settings.brief.totalPoints && this.hasIndexedMaterial && this.targetAfb?.valid !== false)) &&
      (this.vm.provider !== 'ollama' || !!this.vm.generationModel);
  }

  protected readonly generateHelp = $localize`:@@examGenerateHelp:Enter a task sequence and point target, then select at least one indexed source.`;

  protected get targetAfb() {
    return afbTargets(this.vm.settings.brief);
  }

  protected applyPreset(totalPoints: number, duration: number) {
    const brief = this.vm.settings.brief;
    Object.assign(brief, { totalPoints, duration });
    if (totalPoints === 80 && duration === 240) {
      if (!brief.grade || /^grade\s+5$/i.test(brief.grade)) brief.grade = 'Abitur (Q-Phase)';
      if (!this.taskSequence.trim()) {
        brief.language = 'de';
        brief.subject ||= 'Geographie';
        brief.brief = this.taskExample;
      }
    }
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
