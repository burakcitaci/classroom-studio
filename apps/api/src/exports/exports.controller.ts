import { zipSync } from 'fflate';
import { BadRequestException, Controller, Get, Header, Param, Query, Res, StreamableFile } from '@nestjs/common';
import type { Response } from 'express';
import { z } from 'zod';
import { check } from '../http/validation';
import { ExportDocument } from './export-document';
import { exportDocx, exportPrint } from './assessment-export';

const copySchema = z.enum(['student', 'teacher', 'combined']);
const formatSchema = z.enum(['docx', 'print', 'package']);

@Controller('documents/:id/export')
export class ExportsController {
  constructor(private readonly documents: ExportDocument) {}

  @Get()
  @Header('Cache-Control', 'no-store')
  async export(
    @Param('id') id: string,
    @Query('copy') copyValue: string,
    @Query('format') formatValue: string,
    @Query('version') version: string | undefined,
    @Res({ passthrough: true }) response: Response,
  ) {
    const copy = check(copySchema, copyValue);
    const format = check(formatSchema, formatValue);
    if (copy === 'combined' && format !== 'print') throw new BadRequestException('Combined export uses the print layout.');
    if (format === 'package' && copy !== 'student') throw new BadRequestException('Only student exports include original materials.');
    const data = await this.documents.read(id, version, copy !== 'teacher', format === 'package');
    if (!data) throw new BadRequestException('Generate a draft before exporting.');
    if (copy === 'combined' ? data.settings.inclusions?.student === false || data.settings.inclusions?.teacher === false : data.settings.inclusions?.[copy] === false) throw new BadRequestException('This deliverable is disabled in the plan.');
    if (format === 'package') {
      const paper = await exportDocx(data.draft, data.settings, 'student', data.materials);
      const files: Record<string, Uint8Array> = { 'student-paper.docx': paper };
      for (const { label, original } of data.materials) {
        if (original) {
          const extension = original.extension.replace(/^\./, '').toLowerCase();
          if (!['pdf', 'docx', 'txt'].includes(extension)) throw new BadRequestException('Unsupported original material format.');
          files['materials/' + label + '.' + extension] = original.bytes;
        }
      }
      return new StreamableFile(zipSync(files, { level: 0 }), {
        type: 'application/zip',
        disposition: 'attachment; filename="classroom-studio-student.zip"',
      });
    }
    if (format === 'print') {
      response.type('html');
      response.set(
        'Content-Security-Policy',
        "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; frame-ancestors 'none'",
      );
      return exportPrint(data.draft, data.settings, copy, data.materials);
    }
    if (copy === 'combined') throw new BadRequestException('Combined export uses the print layout.');
    return new StreamableFile(await exportDocx(data.draft, data.settings, copy, data.materials), {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      disposition: 'attachment; filename="classroom-studio-' + copy + '.docx"',
    });
  }
}
