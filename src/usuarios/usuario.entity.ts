import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Venta } from '../ventas/venta.entity';
import { Gasto } from '../gastos/gasto.entity';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
password: string | null; // ✅ ahora sí acepta null

  @Column({ type: 'enum', enum: ['admin', 'encargado'], default: 'admin' })
  rol: 'admin' | 'encargado';

  @Column({ type: 'varchar', length: 500, nullable: true })
  refreshToken?: string | null; // ✅ OK

  @OneToMany(() => Venta, (venta) => venta.usuario)
  ventas: Venta[];

  @OneToMany(() => Gasto, (gasto) => gasto.usuario)
  gastos: Gasto[];

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;
}
