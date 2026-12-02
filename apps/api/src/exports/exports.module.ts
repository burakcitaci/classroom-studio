import { Module } from '@nestjs/common';
import { PersistenceModule } from '../persistence/persistence.module';
import { ExportsController } from './exports.controller';

@Module({ imports: [PersistenceModule], controllers: [ExportsController] })
export class ExportsModule {}
