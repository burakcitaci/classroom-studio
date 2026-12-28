import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Query,
  Headers,
  Body,
  HttpCode,
  UseInterceptors,
  UploadedFile,
  Injectable,
  type NestInterceptor,
  type ExecutionContext,
  type CallHandler,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { z } from 'zod';
import {
  paperIdentitySchema,
  paperHeaderSchema,
  uuid,
  createPaperSchema,
  reviewSchema,
} from '../../../../libs/contracts/src';
import { check, editSchema as edit } from '../http/validation';
import { MAX_UPLOAD } from '../sources/source-text';
import { GradingService } from './grading.service';
@Injectable()
class PrivateResponse implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler) {
    context.switchToHttp().getResponse().setHeader('Cache-Control', 'no-store');
    return next.handle();
  }
}
type Params = { id: string; version: string; paper: string };
function scope(p: Params) {
  return { doc: check(uuid, p.id), version: check(uuid, p.version) };
}
@Controller('documents/:id/versions/:version/grading')
@UseInterceptors(PrivateResponse)
export class GradingController {
  constructor(private service: GradingService) {}
  @Get('setup') setup(@Param() p: Params) {
    return this.service.setup(scope(p));
  }
  @Get('submissions') list(@Param() p: Params) {
    return this.service.list(scope(p));
  }
  @Get('submissions/:paper') detail(@Param() p: Params) {
    return this.service.detail(scope(p), check(uuid, p.paper));
  }
  @Post('preview')
  @HttpCode(200)
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: MAX_UPLOAD, files: 1, fields: 0, parts: 2 } }))
  preview(@Param() p: Params, @UploadedFile() file?: Express.Multer.File) {
    return this.service.preview(scope(p), file);
  }
  @Post('submissions')
  @UseInterceptors(
    FileInterceptor('file', { limits: { fileSize: MAX_UPLOAD, files: 1, fields: 4, parts: 6, fieldSize: 4096 } }),
  )
  async create(
    @Param() p: Params,
    @Headers('idempotency-key') key: string,
    @Body() body: unknown,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const fields = check(
      z.strictObject({
        paperCode: createPaperSchema.shape.paperCode,
        studentName: paperHeaderSchema.shape.studentName.optional(),
        examDate: z.union([z.iso.date(), z.literal('')]).optional(),
        scale: z.string(),
      }),
      body,
    );
    let scale: unknown;
    try {
      scale = JSON.parse(fields.scale);
    } catch {
      scale = undefined;
    }
    return this.service.create(
      scope(p),
      check(uuid, key),
      {
        paperCode: fields.paperCode,
        header:
          fields.studentName === undefined && fields.examDate === undefined
            ? undefined
            : { studentName: fields.studentName ?? '', examDate: fields.examDate || null },
        scale: check(createPaperSchema.shape.scale, scale),
      },
      file,
    );
  }
  @Patch('submissions/:paper/identity')
  identity(@Param() p: Params, @Body() body: unknown) {
    return this.service.identify(scope(p), check(uuid, p.paper), check(paperIdentitySchema, body));
  }

  @Patch('submissions/:paper/review') review(@Param() p: Params, @Body() body: unknown) {
    return this.service.change(scope(p), check(uuid, p.paper), { type: 'review', ...check(reviewSchema, body) });
  }
  @Post('submissions/:paper/suggest')
  @HttpCode(202)
  async suggest(@Param() p: Params, @Headers('idempotency-key') key: string, @Body() body: unknown) {
    const result = await this.service.change(scope(p), check(uuid, p.paper), {
      type: 'suggest',
      key: check(uuid, key),
      ...check(z.strictObject({ edit }), body),
    });
    if (result) {
      const { id, paperCode, state, edit: version, finalScore, finalized, updated, progress } = result;
      return { id, paperCode, state, edit: version, finalScore, finalized, updated, progress };
    }
    return;
  }
  @Post('submissions/:paper/finalize') @HttpCode(200) finalize(@Param() p: Params, @Body() body: unknown) {
    return this.service.change(scope(p), check(uuid, p.paper), {
      type: 'finalize',
      ...check(z.strictObject({ edit, confirm: z.literal(true) }), body),
    });
  }
  @Delete('submissions/:paper') @HttpCode(204) remove(@Param() p: Params, @Query('edit') value: string) {
    return this.service.change(scope(p), check(uuid, p.paper), {
      type: 'delete',
      edit: check(z.coerce.number().int().nonnegative(), value),
    });
  }
}
