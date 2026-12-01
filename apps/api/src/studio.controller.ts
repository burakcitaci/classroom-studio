import { BadRequestException, Body, Controller, Get, Header, Inject, Param, Post, ServiceUnavailableException, StreamableFile } from '@nestjs/common';
import { readFileSync } from 'node:fs';
import { z } from 'zod';
import { StudioConfig } from './config/studio-config.js';
import type { Generator } from './generation/assessment/assessment-schema.js';
import { ProviderError } from './providers/provider-request.js';
import { check } from './http/validation.js';
import { GENERATOR } from './providers/providers.module.js';

const sampleSchema = z.enum(['notes', 'exam']);
const geminiSetup = z.strictObject({
  key: z.string().trim().regex(/^[a-zA-Z0-9_-]{1,512}$/),
  model: z.string().trim().max(120).regex(/^gemini-[a-z0-9.-]+$/i),
});

@Controller()
export class StudioController {
  constructor(private readonly config: StudioConfig, @Inject(GENERATOR) private readonly generator: Generator) {}

  @Get('status')
  status() {
    return { provider: this.config.provider, model: this.generator.model,
      geminiReview: this.config.provider === 'ollama' && !!this.config.geminiKey && !!this.config.geminiModel,
      geminiModel: this.config.geminiKey ? this.config.geminiModel : undefined };
  }

  @Post('models/gemini')
  @Header('Cache-Control', 'no-store')
  async connectGemini(@Body() body: unknown) {
    if (this.config.provider !== 'ollama') throw new BadRequestException('Enable Ollama to use Gemini review.');
    const { key, model } = check(geminiSetup, body);
    const available = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model), {
      headers: { 'x-goog-api-key': key },
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
    }).then(async response => {
      if (!response.ok) return false;
      const metadata = z.object({ supportedGenerationMethods: z.array(z.string()) }).parse(await response.json());
      return metadata.supportedGenerationMethods.includes('generateContent');
    }).catch(() => false);
    if (!available) throw new BadRequestException('Could not connect to Gemini. Check the API key and model ID.');
    this.config.geminiKey = key;
    this.config.geminiModel = model;
    return this.status();
  }

  @Get('models')
  @Header('Cache-Control', 'no-store')
  async models() {
    try {
      return await this.generator.listModels?.() ?? [];
    } catch (error) {
      if (error instanceof ProviderError) throw new ServiceUnavailableException(error.message);
      throw error;
    }
  }

  @Get('sample/:kind')
  sample(@Param('kind') value: string) {
    const kind = check(sampleSchema, value);
    const file = kind === 'notes' ? 'fixtures/teaching-notes.txt' : 'fixtures/sample-exam.txt';
    return new StreamableFile(Buffer.from(JSON.stringify(readFileSync(file, 'utf8'))),
      { type: 'application/json; charset=utf-8' });
  }
}
