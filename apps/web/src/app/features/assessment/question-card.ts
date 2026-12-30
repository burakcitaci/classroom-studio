import { ChangeDetectionStrategy, Component, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CdkDrag, CdkDragHandle } from '@angular/cdk/drag-drop';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmBadge } from '../../shared/helm/hlm-badge';
import { HlmCard } from '../../shared/helm/hlm-card';
import { HlmCheckbox, HlmField, HlmInput, HlmTextarea } from '../../shared/helm/hlm-field';
import { Icon } from '../../shared/icon/icon';
import { WorkspaceStore } from '../workspace/workspace-store';
import { ui } from '../../core/i18n/ui-messages';
import { scoringGuidance, type Assessment, type Evidence, type Question } from '../../../../../../libs/contracts/src';
import { evidenceFor } from './assessment-evidence';
import { questionOperator } from './question-operator';

type Section = Assessment['sections'][number];

@Component({
  selector: 'studio-question-card',
  imports: [FormsModule, CdkDrag, CdkDragHandle, HlmButton, HlmBadge, HlmCard, HlmCheckbox, HlmField, HlmInput, HlmTextarea, Icon],
  templateUrl: './question-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuestionCard {
  readonly question = input.required<Question>();
  readonly section = input.required<Section>();
  readonly sections = input.required<Section[]>();
  readonly assessment = input.required<Assessment>();
  readonly index = input.required<number>();
  readonly number = input.required<number>();
  readonly deliverable = input.required<'combined' | 'student' | 'key'>();
  readonly dragLabel = input.required<string>();
  readonly reordered = output<number>();
  readonly moved = output<string>();
  readonly removed = output<void>();

  private readonly workspace = inject(WorkspaceStore);
  protected get vm() {
    return this.workspace.view;
  }
  protected readonly selectedSources = signal<string[] | null>(null);
  protected readonly answerEditing = signal(false);
  protected readonly score = scoringGuidance;
  protected readonly ui = ui;
  protected originalScale?: string;

  protected get edited() {
    return this.vm.questionForEdit(this.question());
  }

  protected get isDirty() {
    return this.vm.isQuestionDirty(this.question().id);
  }

  protected get classification() {
    return questionOperator(this.edited.prompt, this.section().title);
  }

  protected get availableSources() {
    return (this.vm.doc?.sources ?? []).filter((source) =>
      source.status === 'ready' && this.vm.settings.sources.some((selection) =>
        selection.id === source.id && ['content', 'both', 'stimulus'].includes(selection.role)));
  }

  protected get sourceIds() {
    const available = this.availableSources;
    const chosen = this.selectedSources();
    if (chosen) return chosen.filter((id) => available.some((source) => source.id === id));
    const cited = new Set(evidenceFor(this.assessment(), this.edited).map((item) => item.sourceId));
    const matching = available.filter((source) => cited.has(source.id)).map((source) => source.id);
    return matching.length ? matching : available.map((source) => source.id);
  }

  protected get citations() {
    return evidenceFor(this.assessment(), this.edited);
  }

  protected get passages() {
    const available = new Set(this.availableSources.map((source) => source.id));
    return this.assessment().evidence.filter((item) => available.has(item.sourceId) && item.use !== 'format');
  }

  protected get title() {
    return this.edited.title ?? $localize`:@@questionCardDefaultTitle:Question ${this.number()}:number:`;
  }

  protected get badgeDescription() {
    const operator = this.classification.operator;
    return operator
      ? $localize`:@@questionCardDerivedOperator:Derived from operator ${operator}:operator:; read only.`
      : $localize`:@@questionCardDerivedSection:Derived from section classification; read only.`;
  }

  protected get answerRows() {
    return this.edited.rubricRows?.filter((row) => row.points > 0) ?? [];
  }

  protected sourceName(id: string) {
    return this.availableSources.find((source) => source.id === id)?.name ?? '';
  }

  protected sourceLabel(evidence: Evidence) {
    const index = this.availableSources.findIndex((source) => source.id === evidence.sourceId);
    return index >= 0 ? 'M' + (index + 1) : evidence.name;
  }

  protected toggleSource(id: string, checked: boolean) {
    const selected = this.sourceIds;
    this.selectedSources.set(checked ? [...selected, id] : selected.filter((item) => item !== id));
  }

  protected toggleCitation(id: string, checked: boolean) {
    this.vm.stageQuestion(this.question(), (copy) => {
      copy.citations = checked ? [...new Set([...copy.citations, id])] : copy.citations.filter((item) => item !== id);
    });
  }

  protected changeTitle(title: string) {
    this.vm.stageQuestion(this.question(), (copy) => { copy.title = title.trim() || undefined; });
  }

  protected changePoints(value: number | null) {
    const points = Math.max(1, Math.min(500, Math.trunc(value ?? 1)));
    this.vm.stageQuestion(this.question(), (copy) => {
      copy.points = points;
      copy.rubric = scoringGuidance({ ...copy, rubric: this.originalScale ?? copy.rubric });
    });
  }

  protected regenerate() {
    void this.vm.generate(this.question(), false, undefined, undefined, undefined, this.sourceIds);
  }

  protected generateKey() {
    void this.vm.generate(this.question(), false, 'rubric', undefined, undefined, this.sourceIds);
  }

  protected changeField(field: 'lines' | 'prompt' | 'answer' | 'rubric', value: string | number) {
    this.vm.stageQuestion(this.question(), (copy) => { Object.assign(copy, { [field]: value }); });
  }

  protected changeAnswerRow(index: number, text: string) {
    this.vm.stageQuestion(this.question(), (copy) => {
      const rows = copy.rubricRows?.filter((row) => row.points > 0);
      const row = rows?.[index];
      if (row) row.text = text;
    });
  }

  protected save() {
    void this.vm.saveQuestion(this.question().id);
  }

  protected discard() {
    this.vm.discardQuestion(this.question().id);
  }

  protected saveShortcut(event: Event) {
    if (!this.isDirty) return;
    event.preventDefault();
    event.stopPropagation();
    this.save();
  }

  protected discardShortcut(event: Event) {
    if (!this.isDirty) return;
    event.preventDefault();
    event.stopPropagation();
    this.vm.runAfterQuestionEdits(() => {}, this.question().id);
  }
}
