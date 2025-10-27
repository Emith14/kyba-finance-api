import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { Usuario } from './usuario.entity';
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';


@Controller('usuarios')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

 
  @Get()
  @Roles('admin', 'encargado')
  findAll() {
    return this.usuariosService.findAll();
  }

  @Get(':id')
  @Roles('admin', 'encargado')
  findOne(@Param('id') id: number) {
    return this.usuariosService.findOne(id);
  }


  @Post()
    @Roles('admin', 'encargado')
  create(@Body() data: Partial<Usuario>) {
    return this.usuariosService.create(data);
  }

  @Patch(':id')
    @Roles('admin', 'encargado')
  update(@Param('id') id: number, @Body() data: Partial<Usuario>) {
    return this.usuariosService.update(id, data);
  }


  @Delete(':id')
    @Roles('admin', 'encargado')
  remove(@Param('id') id: number) {
    return this.usuariosService.remove(id);
  }
}
