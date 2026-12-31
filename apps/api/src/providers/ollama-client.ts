import { z } from 'zod';
import { defaultSampling } from '../generation/generation-defaults';
import type { ModelRequest } from '../../../../libs/contracts/src/index';
import { localRequest, ProviderError, ProviderHttpError } from './provider-request';

const installedModels = z.object({ models: z.array(z.object({ name: z.string().min(1).max(240) })) });
const modelInfo = z.object({ capabilities: z.array(z.string()).default([]), remote_host: z.string().optional() });
const chatResponse = z.object({
  message: z.object({ content: z.string().max(100_000) }),
  done_reason: z.string().optional(),
  prompt_eval_count: z.number().optional(),
  eval_count: z.number().optional(),
});

interface ChatRequest {
  model: string;
  instructions: string;
  input: unknown;
  schema: z.ZodType;
  name: string;
  outputLimit: number;
  limitMessage?: string;
  onRequest?: (request: ModelRequest) => Promise<void>;
  signal?: AbortSignal;
  sampling?: { temperature: number; seed: number };
}

function isRepetitionAbort(error: unknown) {
  return (
    error instanceof ProviderHttpError && error.status === 500 && /token repeat limit reached/i.test(error.detail ?? '')
  );
}

export class OllamaClient {
  constructor(private readonly url: string) {}

  async listModels() {
    const result = installedModels.safeParse(
      await localRequest(this.url, '/api/tags', { name: 'Ollama model list', timeout: 5000 }),
    );
    if (!result.success) throw new ProviderError('Ollama returned an unreadable model list.');
    const names = [...new Set(result.data.models.map((item) => item.name))];
    const eligible = await Promise.all(names.map((name) => this.supportsLocalGeneration(name)));
    return names.filter((_, index) => eligible[index]).sort();
  }

  async supportsLocalGeneration(model: string) {
    const details = modelInfo.safeParse(
      await localRequest(this.url, '/api/show', {
        name: 'Ollama model details',
        timeout: 5000,
        body: { model },
        allowMissing: true,
      }),
    );
    return details.success && !details.data.remote_host && details.data.capabilities.includes('completion');
  }

  async complete({ model, instructions, input, schema, name, outputLimit, limitMessage, onRequest, signal, sampling }: ChatRequest) {
    const body = {
      model,
      stream: false,
      think: false,
      format: z.toJSONSchema(schema),
      messages: [
        { role: 'system', content: instructions },
        { role: 'user', content: JSON.stringify(input) },
      ],
    };
    const options = {
      temperature: sampling?.temperature ?? defaultSampling.temperature,
      seed: sampling?.seed ?? defaultSampling.seed,
      num_predict: outputLimit,
      num_ctx: 16384,
    };
    const send = async (sampling: typeof options & { repeat_penalty?: number }) => {
      const request = { ...body, options: sampling };
      await onRequest?.({ name, body: request });
      return localRequest(this.url, '/api/chat', { name, timeout: 240_000, body: request, signal });
    };
    const warnings: string[] = [];
    let reply: unknown;
    try {
      reply = await send(options);
    } catch (error) {
      if (!isRepetitionAbort(error)) throw error;
      const recovery = { ...options, temperature: 0.35, seed: options.seed + 1, repeat_penalty: 1.12 };
      try {
        reply = await send(recovery);
      } catch (retryError) {
        if (!isRepetitionAbort(retryError)) throw retryError;
        throw new ProviderError(
          name + ' stopped because ' + model + ' kept repeating tokens, including after a retry.',
        );
      }
      warnings.push(
        name +
          ' recovered after Ollama stopped on repeated tokens. Retried with temperature ' +
          recovery.temperature +
          ', seed ' +
          recovery.seed +
          ', and a repetition penalty of ' +
          recovery.repeat_penalty +
          '.',
      );
    }
    const response = chatResponse.parse(reply);
    if (response.done_reason === 'length') {
      throw new ProviderError(
        limitMessage ?? name + ' reached the output limit. Try a shorter assessment or fewer materials.',
      );
    }
    const usage = { input: response.prompt_eval_count, output: response.eval_count };
    let output: unknown;
    try {
      output = JSON.parse(response.message.content);
    } catch {
      output = null;
    }
    return { output, usage, warnings };
  }
}
