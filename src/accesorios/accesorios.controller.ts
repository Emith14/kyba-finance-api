import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { AccesoriosService } from './accesorios.service';
import { Accesorio } from './accesorio.entity';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';


@Controller('accesorios')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AccesoriosController {
  constructor(private readonly accesoriosService: AccesoriosService) {}

  @Get()
  @Roles('admin', 'encargado')
  findAll() {
    return this.accesoriosService.findAll();
  }

  @Get(':id')
  @Roles('admin', 'encargado')
  findOne(@Param('id') id: number) {
    return this.accesoriosService.findOne(id);
  }

  @Post()
  @Roles('admin', 'encargado')
  create(@Body() data: Partial<Accesorio>) {
    return this.accesoriosService.create(data);
  }

 
  @Patch(':id')
  @Roles('admin', 'encargado')
  update(@Param('id') id: number, @Body() data: Partial<Accesorio>) {
    return this.accesoriosService.update(id, data);
  }

  @Delete(':id')
  @Roles('admin', 'encargado')
  remove(@Param('id') id: number) {
    return this.accesoriosService.remove(id);
  }
}
