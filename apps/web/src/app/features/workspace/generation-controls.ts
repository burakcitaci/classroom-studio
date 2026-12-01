import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { WorkspaceStore } from './workspace-store';
import { Icon } from '../../shared/icon/icon';
import { StudioButton } from '../../shared/studio-ui';
import { ui } from '../../core/i18n/ui-messages';

@Component({
  selector: 'studio-generation-controls',
  imports: [Icon, StudioButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: ` <section class="panel generation-panel" aria-labelledby="generation-settings-heading">
    <h2 id="generation-settings-heading" i18n="@@generationSettings">Generation settings</h2>
    @if (vm.provider === 'ollama') {
      <div class="generation-model-field">
        <label class="field" for="document-ollama-model">
          <span>{{ ui('Ollama model') }}</span>
          <select
            id="document-ollama-model"
            #modelChoice
            (change)="vm.chooseGenerationModel(modelChoice.value)"
            [disabled]="vm.loadingModels || vm.busy || !!vm.active || !vm.ollamaModels.length">
            <option value="" disabled [selected]="!vm.generationModel">{{
              vm.loadingModels ? ui('Loading models…') : ui('Choose a model')
            }}</option>
            @for (model of vm.ollamaModels; track model) {
              <option [value]="model" [selected]="model === vm.generationModel">{{ model }}</option>
            }
          </select>
        </label>
        @if (!vm.modelListError) {
          <button
            type="button"
            class="link-button"
            (click)="vm.loadModels()"
            [disabled]="vm.loadingModels || vm.busy || !!vm.active"
            >{{ ui('Refresh models') }}</button
          >
        } @else {
          <div class="message danger model-error" role="alert"
            ><div>{{ vm.modelListError }}</div
            ><button class="btn small" (click)="vm.loadModels()" [disabled]="vm.loadingModels">{{
              ui('Retry')
            }}</button></div
          >
        }
      </div>
      <div class="generation-review">
        <h3 i18n="@@externalModelsHeading">External models</h3>
        @if (vm.geminiReview) {
          <p role="status"
            ><strong>Gemini</strong>
            @if (vm.geminiModel()) {
              · {{ vm.geminiModel() }}
            }
            · <ng-container i18n="@@geminiAvailable">Available for draft review</ng-container>
          </p>
        }
        <details #external class="more">
          <summary>
            @if (vm.geminiReview) {
              <ng-container i18n="@@geminiChange">Change Gemini connection</ng-container>
            } @else {
              <ng-container i18n="@@geminiConnect">Connect Gemini</ng-container>
            }
          </summary>
          <p i18n="@@geminiSessionHelp"
            >Use Gemini for a second opinion on drafts. The API server keeps this connection until it restarts.</p
          >
          <form class="generation-model-field" (submit)="$event.preventDefault(); connectGemini(model, key, external)">
            <label class="field"
              ><span i18n="@@geminiModelId">Gemini model ID</span>
              <input
                #model
                name="gemini-model"
                [value]="vm.geminiModel()"
                required
                maxlength="120"
                placeholder="gemini-…"
                [disabled]="connecting()" />
            </label>
            <label class="field"
              ><span i18n="@@geminiApiKey">Gemini API key</span>
              <input
                #key
                name="gemini-key"
                type="password"
                autocomplete="off"
                required
                maxlength="512"
                [disabled]="connecting()" />
            </label>
            @if (connectionFailed()) {
              <p class="message danger" role="alert" i18n="@@geminiConnectionFailed"
                >Could not connect to Gemini. Check the API key and model ID.</p
              >
            }
            <button class="btn small" type="submit" [disabled]="connecting() || vm.busy || !!vm.active">
              @if (connecting()) {
                <ng-container i18n="@@geminiConnecting">Connecting to Gemini…</ng-container>
              } @else {
                <ng-container i18n="@@geminiConnect">Connect Gemini</ng-container>
              }
            </button>
          </form>
        </details>
      </div>
      <div class="generation-review">
        <h3 i18n="@@draftReviewOptions">Draft review</h3>
        <label class="field">
          <span i18n="@@draftReviewMode">Review mode</span>
          <select
            #reviewChoice
            [value]="vm.reviewMode()"
            (change)="vm.chooseReview(reviewChoice.value)"
            [disabled]="vm.busy || !!vm.active">
            <option value="standard" [selected]="vm.reviewMode() === 'standard'" i18n="@@draftReviewStandard"
              >Standard generation</option
            >
            <option value="local" [selected]="vm.reviewMode() === 'local'" i18n="@@draftReviewLocal"
              >Local source review</option
            >
            @if (vm.geminiReview) {
              <option value="gemini" [selected]="vm.reviewMode() === 'gemini'" i18n="@@generationLocalGemini"
                >Local + Gemini</option
              >
            }
          </select>
        </label>
        @if (vm.reviewMode() !== 'standard' && vm.reviewerModels.length) {
          <label class="field">
            <span i18n="@@draftReviewModel">Ollama source reviewer</span>
            <select
              #reviewer
              [value]="vm.reviewerModel"
              (change)="vm.preferredReviewer.set(reviewer.value)"
              [disabled]="vm.busy || !!vm.active">
              @for (model of vm.reviewerModels; track model) {
                <option [value]="model" [selected]="model === vm.reviewerModel">{{ model }}</option>
              }
            </select>
          </label>
        }
        @if (vm.reviewMode() !== 'standard') {
          @if (!vm.loadingModels && vm.reviewerModels.length < 1) {
            <p role="status" i18n="@@draftReviewNeedsModel"
              >Local review needs a second installed Ollama text model. Refresh the model list after adding one.</p
            >
          } @else {
            <p i18n="@@draftReviewLocalHelp"
              >The second model checks answers against retrieved excerpts. Findings can trigger one revision by the
              drafting model.</p
            >
          }
        }
        @if (vm.reviewMode() === 'gemini') {
          <p id="gemini-review-data" i18n="@@draftReviewCloudHelp"
            >Google receives the plan, grade, point target, and the draft’s questions, instructions, answers and
            scoring. Original uploads, retrieved excerpts and private notes stay in Studio. Draft text can contain
            material drawn from your sources.</p
          >
          <label class="check-label"
            ><input
              type="checkbox"
              #cloudConsent
              [checked]="vm.cloudReviewConfirmed()"
              (change)="vm.cloudReviewConfirmed.set(cloudConsent.checked)"
              [disabled]="vm.busy || !!vm.active"
              aria-describedby="gemini-review-data" />
            <span i18n="@@draftReviewCloudConsent">Send this run’s plan and draft to Gemini</span>
          </label>
        }
      </div>
    }
    <div class="plan-generate-footer">
      @if (vm.active || vm.provider === 'demo' || (vm.provider === 'ollama' && !vm.generationModel)) {
        <p class="generation-help" id="generation-help">
          @if (vm.active) {
            {{ ui('Progress is saved. You can leave or refresh this page.') }}
          } @else if (vm.provider === 'demo') {
            {{ ui('Demo mode generates sample questions.') }}
          } @else {
            {{ ui('Choose an Ollama model before generating.') }}
          }
        </p>
      }
      <button
        studioButton
        class="plan-generate-action"
        variant="primary"
        (click)="vm.planEditing ? vm.savePlanAndGenerate() : vm.generate()"
        aria-describedby="generation-help"
        [disabled]="
          !vm.provider ||
          vm.busy ||
          !vm.settings.brief.brief.trim() ||
          !!vm.active ||
          vm.reviewBlocked ||
          (vm.provider === 'ollama' && !vm.generationModel)
        ">
        @if (vm.active || vm.busy) {
          <span class="spinner"></span>
        } @else {
          <studio-icon name="spark" />
        }
        @if (vm.active) {
          {{ ui('Generating…') }}
        } @else if (vm.planEditing && vm.reviewMode() !== 'standard') {
          <ng-container i18n="@@savePlanAndReview">Save plan and generate with review</ng-container>
        } @else if (vm.planEditing) {
          <ng-container i18n="@@savePlanAndGenerate">Save plan and generate</ng-container>
        } @else if (vm.reviewMode() !== 'standard') {
          <ng-container i18n="@@generateReviewedDraft">Generate with review</ng-container>
        } @else {
          {{ vm.draft ? ui('Generate new draft') : ui('Generate draft') }}
        }
      </button>
    </div>
  </section>`,
})
export class GenerationControls {
  private readonly workspace = inject(WorkspaceStore);
  protected get vm() {
    return this.workspace.view;
  }
  protected readonly ui = ui;
  protected readonly connecting = signal(false);
  protected readonly connectionFailed = signal(false);

  protected async connectGemini(model: HTMLInputElement, key: HTMLInputElement, disclosure: HTMLDetailsElement) {
    if (this.connecting() || this.vm.busy || this.vm.active) return;
    this.connecting.set(true);
    this.connectionFailed.set(false);
    try {
      await this.workspace.connectGemini(model.value.trim(), key.value.trim());
      disclosure.open = false;
      disclosure.querySelector('summary')?.focus();
    } catch {
      this.connectionFailed.set(true);
    } finally {
      key.value = '';
      this.connecting.set(false);
    }
  }
}
