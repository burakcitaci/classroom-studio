import { Delete, HttpCode, Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { z } from 'zod';
import {
  documentContextInputSchema,
  kinds,
  selectionSchema,
  settingsSchema,
  sourceLimit,
  updateSchema,
  uuid,
} from '../../../../libs/contracts/src/index';
import { check, editSchema } from '../http/validation';
import { DocumentChanges } from './document-changes';
import { DocumentsService } from './documents.service';
import { createLogger } from '../telemetry/logger';

const createSchema = z.strictObject({
  kind: z.enum(kinds),
  settings: settingsSchema.optional(),
  context: documentContextInputSchema.optional(),
  selection: z
    .strictObject({
      topics: z.union([z.literal('all'), z.array(uuid)]),
      materials: z
        .array(selectionSchema)
        .max(sourceLimit)
        .refine(
          (items) => new Set(items.map((item) => item.id)).size === items.length,
          'Choose each material only once.',
        ),
    })
    .optional(),
});
const fileSchema = z.strictObject({ edit: editSchema, context: documentContextInputSchema });
const saveWorkingSchema = updateSchema.extend({ savePlanVersion: z.boolean().optional() });
const commitSchema = z.strictObject({
  edit: editSchema,
  kind: z.enum(['Teacher', 'Ready']),
  acceptWarnings: z.boolean().default(false),
});
const duplicateSchema = fileSchema.extend({ version: uuid.optional() });
const searchSchema = z.strictObject({
  query: z.string().trim().max(240).default(''),
  type: z.union([uuid, z.enum(kinds)]).optional(),
  status: z.enum(['Ready', 'Draft', 'Planning']).optional(),
  classId: z.union([uuid, z.literal('unfiled')]).optional(),
  page: z.coerce.number().int().min(1).max(100_000).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).optional(),
  sort: z.enum(['title', 'type', 'status', 'updated']).optional(),
  direction: z.enum(['ascending', 'descending']).optional(),
});
const restoreSchema = z.strictObject({ edit: editSchema });
const renameSchema = z.strictObject({ name: z.string().trim().max(120), nameEdit: editSchema });
const logger = createLogger('classroom-studio.api');
@Controller('documents')
export class DocumentsController {
  constructor(
    private readonly changes: DocumentChanges,
    private readonly documents: DocumentsService,
  ) {}

  @Get()
  list() {
    return this.documents.list();
  }

  @Get('search')
  search(@Query() query: unknown) {
    return this.documents.search(check(searchSchema, query));
  }

  @Post()
  create(@Body() body: unknown) {
    return this.documents.create(check(createSchema, body));
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string, @Query('updated') updated: string) {
    return this.documents.remove(check(uuid, id), check(z.iso.datetime(), updated));
  }

  @Get(':id')
  document(@Param('id') id: string) {
    logger.debug('DocumentsController.document opened', { id });
    return this.documents.document(id);
  }

  @Get(':id/activity')
  activity(@Param('id') id: string) {
    return this.documents.activity(id);
  }

  @Patch(':id')
  save(@Param('id') id: string, @Body() body: unknown) {
    const { savePlanVersion, ...working } = check(saveWorkingSchema, body);
    return this.changes.save(id, working, savePlanVersion);
  }

  @Patch(':id/location')
  updateLocation(@Param('id') id: string, @Body() body: unknown) {
    const { context, edit } = check(fileSchema, body);
    return this.documents.updateLocation(id, edit, context);
  }

  @Post(':id/duplicate')
  duplicate(@Param('id') id: string, @Body() body: unknown) {
    const { edit, context, version } = check(duplicateSchema, body);
    return this.documents.duplicate(id, edit, context, version);
  }

  @Get(':id/versions')
  versions(@Param('id') id: string) {
    return this.documents.versions(id);
  }

  @Post(':id/adaptations/:job')
  saveAdaptation(@Param('id') id: string, @Param('job') job: string, @Body() body: unknown) {
    return this.documents.saveAdaptation(id, check(uuid, job), check(restoreSchema, body).edit);
  }

  @Post(':id/versions')
  commit(@Param('id') id: string, @Body() body: unknown) {
    const { edit, kind, acceptWarnings } = check(commitSchema, body);
    return this.changes.commit(id, edit, kind, acceptWarnings);
  }

  @Post(':id/versions/:version/restore')
  restore(@Param('id') id: string, @Param('version') version: string, @Body() body: unknown) {
    return this.changes.restore(id, version, check(restoreSchema, body).edit);
  }

  @Patch(':id/versions/:version')
  renameVersion(@Param('id') id: string, @Param('version') version: string, @Body() body: unknown) {
    const { name, nameEdit } = check(renameSchema, body);
    return this.changes.renameVersion(id, version, name, nameEdit);
  }
}
