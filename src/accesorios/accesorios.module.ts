import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccesoriosController } from './accesorios.controller';
import { AccesoriosService } from './accesorios.service';
import { Accesorio } from './accesorio.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Accesorio])],
  controllers: [AccesoriosController],
  providers: [AccesoriosService],
  exports: [AccesoriosService],
})
export class AccesoriosModule {}
