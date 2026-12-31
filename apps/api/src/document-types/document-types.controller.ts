import { Body, Controller, Get, Param, Patch, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { z } from 'zod';
import { documentTypeGuidanceRequestSchema, documentTypeInputSchema } from '../../../../libs/contracts/src/index';
import { check } from '../http/validation';
import { DocumentTypesService } from './document-types.service';

const updateSchema = documentTypeInputSchema.extend({
  edit: z.number().int().nonnegative(),
  archived: z.boolean().default(false),
});
const suggestionSchema = z.strictObject({ chunkIds: z.array(z.uuid()).min(1).max(40)
  .refine((ids) => new Set(ids).size === ids.length) });
@Controller('document-types')
export class DocumentTypesController {
  constructor(private readonly types: DocumentTypesService) {}
  @Get() list() {
    return this.types.list();
  }
  @Post() create(@Body() body: unknown) {
    return this.types.create(check(documentTypeInputSchema, body));
  }
  @Get('curriculum/sources/:sourceId/chunks') chunks(@Param('sourceId') sourceId: string) {
    return this.types.sourceChunks(sourceId);
  }
  @Post('curriculum/suggest') suggest(@Body() body: unknown) {
    return this.types.suggest(check(suggestionSchema, body).chunkIds);
  }
  @Post('guidance/suggest') async suggestGuidance(@Body() body: unknown, @Res({ passthrough: true }) response: Response) {
    const request = check(documentTypeGuidanceRequestSchema, body);
    const controller = new AbortController();
    const abort = () => controller.abort();
    response.once('close', abort);
    try {
      return await this.types.suggestGuidance(
        request.sourceId, request.title, request.currentGuidance, controller.signal, request.model,
      );
    } finally {
      response.off('close', abort);
    }
  }
  @Patch(':id') update(@Param('id') id: string, @Body() body: unknown) {
    return this.types.update(id, check(updateSchema, body));
  }
}
