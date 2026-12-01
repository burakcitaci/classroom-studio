import { Module } from '@nestjs/common';
import { PersistenceModule } from '../persistence/persistence.module.ts';
import { ExportsController } from './exports.controller.ts';

@Module({ imports: [PersistenceModule], controllers: [ExportsController] })
export class ExportsModule {}
