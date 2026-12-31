import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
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
  @Post('guidance/suggest') suggestGuidance(@Body() body: unknown) {
    const request = check(documentTypeGuidanceRequestSchema, body);
    return this.types.suggestGuidance(request.sourceId, request.title);
  }
  @Patch(':id') update(@Param('id') id: string, @Body() body: unknown) {
    return this.types.update(id, check(updateSchema, body));
  }
}
