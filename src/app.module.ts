import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuariosModule } from './usuarios/usuarios.module';
import { DropsModule } from './drops/drops.module';
import { GorrasModule } from './gorras/gorras.module';
import { AccesoriosModule } from './accesorios/accesorios.module';
import { VentasModule } from './ventas/ventas.module';
import { GastosModule } from './gastos/gastos.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'dzrx1412:(', 
      database: 'kyba_finances',
      autoLoadEntities: true,
      synchronize: false, 
    }),
    UsuariosModule,
    DropsModule,
    GorrasModule,
    AccesoriosModule,
    VentasModule,
    GastosModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
