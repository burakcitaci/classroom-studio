import { Module } from '@nestjs/common';
import { StudioConfig } from './studio-config';

@Module({
  providers: [{ provide: StudioConfig, useFactory: () => new StudioConfig(process.env) }],
  exports: [StudioConfig],
})
export class StudioConfigModule {}
