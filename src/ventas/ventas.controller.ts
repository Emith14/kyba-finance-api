import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { VentasService } from './ventas.service';
import { Venta } from './venta.entity';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';

@Controller('ventas')
@UseGuards(JwtAuthGuard, RolesGuard)
export class VentasController {
  constructor(private readonly ventasService: VentasService) {}

 
  @Get()
  @Roles('admin', 'encargado')
  findAll() {
    return this.ventasService.findAll();
  }

  @Get(':id')
  @Roles('admin', 'encargado')
  findOne(@Param('id') id: number) {
    return this.ventasService.findOne(id);
  }

  @Post()
    @Roles('admin', 'encargado')
  create(@Body() data: Partial<Venta>) {
    return this.ventasService.create(data);
  }

 
  @Patch(':id')
    @Roles('admin', 'encargado')
  update(@Param('id') id: number, @Body() data: Partial<Venta>) {
    return this.ventasService.update(id, data);
  }


  @Delete(':id')
    @Roles('admin', 'encargado')
  remove(@Param('id') id: number) {
    return this.ventasService.remove(id);
  }
}
