import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DropsController } from './drops.controller';
import { DropsService } from './drops.service';
import { Drop } from './drop.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Drop])],
  controllers: [DropsController],
  providers: [DropsService],
  exports: [DropsService],
})
export class DropsModule {}
