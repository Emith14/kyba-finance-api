import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GorrasController } from './gorras.controller';
import { GorrasService } from './gorras.service';
import { Gorra } from './gorra.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Gorra])],
  controllers: [GorrasController],
  providers: [GorrasService],
  exports: [GorrasService],
})
export class GorrasModule {}
