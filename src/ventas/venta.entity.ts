import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Usuario } from '../usuarios/usuario.entity';
import { Gorra } from '../gorras/gorra.entity';

@Entity('ventas')
export class Venta {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Usuario, (usuario) => usuario.ventas, { onDelete: 'SET NULL' })
  usuario: Usuario;

  @ManyToOne(() => Gorra, (gorra) => gorra.ventas, { onDelete: 'SET NULL' })
  gorra: Gorra;

  @Column()
  cantidad: number;

  @Column({ type: 'enum', enum: ['mayoreo', 'menudeo'] })
  tipo_venta: 'mayoreo' | 'menudeo';

  @Column('decimal', { precision: 10, scale: 2 })
  total: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  fecha_venta: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;
}
