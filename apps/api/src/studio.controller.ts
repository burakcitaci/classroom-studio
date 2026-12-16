import {
  Body,
  Controller,
  Get,
  Header,
  Param,
  Post,
  StreamableFile,
} from '@nestjs/common';
import { readFileSync } from 'node:fs';
import { z } from 'zod';
import { check } from './http/validation';
import { StudioModels } from './studio-models';

const sampleSchema = z.enum(['notes', 'exam']);
const geminiSetup = z.strictObject({
  key: z
    .string()
    .trim()
    .regex(/^[a-zA-Z0-9_-]{1,512}$/),
  model: z
    .string()
    .trim()
    .max(120)
    .regex(/^gemini-[a-z0-9.-]+$/i),
});

@Controller()
export class StudioController {
  constructor(private readonly providers: StudioModels) {}

  @Get('status')
  status() {
    return this.providers.status();
  }

  @Post('models/gemini')
  @Header('Cache-Control', 'no-store')
  connectGemini(@Body() body: unknown) {
    return this.providers.connectGemini(() => check(geminiSetup, body));
  }

  @Get('models')
  @Header('Cache-Control', 'no-store')
  models() {
    return this.providers.list();
  }

  @Get('sample/:kind')
  sample(@Param('kind') value: string) {
    const kind = check(sampleSchema, value);
    const file = kind === 'notes' ? 'fixtures/teaching-notes.txt' : 'fixtures/sample-exam.txt';
    return new StreamableFile(Buffer.from(JSON.stringify(readFileSync(file, 'utf8'))), {
      type: 'application/json; charset=utf-8',
    });
  }
}
