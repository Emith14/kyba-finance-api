import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { GorrasService } from './gorras.service';
import { Gorra } from './gorra.entity';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';

@Controller('gorras')
@UseGuards(JwtAuthGuard, RolesGuard)
export class GorrasController {
  constructor(private readonly gorrasService: GorrasService) {}

  
  @Get()
  @Roles('admin', 'encargado')
  findAll() {
    return this.gorrasService.findAll();
  }

  @Get(':id')
    @Roles('admin', 'encargado')
  findOne(@Param('id') id: number) {
    return this.gorrasService.findOne(id);
  }


  @Post()
  @Roles('admin', 'encargado')
  create(@Body() data: Partial<Gorra>) {
    return this.gorrasService.create(data);
  }

  @Patch(':id')
  @Roles('admin', 'encargado')
  update(@Param('id') id: number, @Body() data: Partial<Gorra>) {
    return this.gorrasService.update(id, data);
  }

  @Delete(':id')
    @Roles('admin', 'encargado')
  remove(@Param('id') id: number) {
    return this.gorrasService.remove(id);
  }
}
