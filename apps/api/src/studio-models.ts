import { ApplicationError, ProviderError } from './application-error';
import type { Generator } from './generation/generation-provider';

export interface StudioGemini {
  model(): string | undefined;
  connect(key: string, model: string): Promise<boolean>;
}

export class StudioModels {
  constructor(
    private readonly provider: 'demo' | 'ollama',
    private readonly generator: Pick<Generator, 'model' | 'listModels'>,
    private readonly gemini: StudioGemini,
  ) {}

  status() {
    const geminiModel = this.gemini.model();
    return {
      provider: this.provider,
      model: this.generator.model,
      geminiReview: this.provider === 'ollama' && Boolean(geminiModel),
      geminiModel,
    };
  }

  async connectGemini(readInput: () => { key: string; model: string }) {
    if (this.provider !== 'ollama') throw new ApplicationError('invalid', 'Enable Ollama to use Gemini review.');
    const { key, model } = readInput();
    if (!(await this.gemini.connect(key, model))) {
      throw new ApplicationError('invalid', 'Could not connect to Gemini. Check the API key and model ID.');
    }
    return this.status();
  }

  async list() {
    try {
      return (await this.generator.listModels?.()) ?? [];
    } catch (error) {
      if (error instanceof ProviderError) throw new ApplicationError('unavailable', error.message);
      throw error;
    }
  }
}
