import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { DropsService } from './drops.service';
import { Drop } from './drop.entity';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';


@Controller('drops')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DropsController {
  constructor(private readonly dropsService: DropsService) {}

 
  @Get()
  @Roles('admin', 'encargado')
  findAll() {
    return this.dropsService.findAll();
  }

  @Get(':id')
  @Roles('admin', 'encargado')
  findOne(@Param('id') id: number) {
    return this.dropsService.findOne(id);
  }

  @Post()
  @Roles('admin', 'encargado')
  create(@Body() data: Partial<Drop>) {
    return this.dropsService.create(data);
  }

  @Patch(':id')
@Roles('admin', 'encargado')
  update(@Param('id') id: number, @Body() data: Partial<Drop>) {
    return this.dropsService.update(id, data);
  }

  @Delete(':id')
  @Roles('admin', 'encargado')
  remove(@Param('id') id: number) {
    return this.dropsService.remove(id);
  }
}
