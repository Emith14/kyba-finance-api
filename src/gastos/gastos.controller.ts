import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { GastosService } from './gastos.service';
import { Gasto } from './gasto.entity';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';

@Controller('gastos')
@UseGuards(JwtAuthGuard, RolesGuard)
export class GastosController {
  constructor(private readonly gastosService: GastosService) {}

  @Get()
  @Roles('admin', 'encargado')
  findAll() {
    return this.gastosService.findAll();
  }

  @Get(':id')
   @Roles('admin', 'encargado')
  findOne(@Param('id') id: number) {
    return this.gastosService.findOne(id);
  }

  @Post()
    @Roles('admin', 'encargado')
  create(@Body() data: Partial<Gasto>) {
    return this.gastosService.create(data);
  }

  @Patch(':id')
    @Roles('admin', 'encargado')
  update(@Param('id') id: number, @Body() data: Partial<Gasto>) {
    return this.gastosService.update(id, data);
  }

  @Delete(':id')
    @Roles('admin', 'encargado')
  remove(@Param('id') id: number) {
    return this.gastosService.remove(id);
  }
}
