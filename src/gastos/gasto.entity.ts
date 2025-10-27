import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Usuario } from '../usuarios/usuario.entity';
import { Drop } from '../drops/drop.entity';

@Entity('gastos')
export class Gasto {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Usuario, (usuario) => usuario.gastos, { onDelete: 'SET NULL' })
  usuario: Usuario;

  @ManyToOne(() => Drop, (drop) => drop.gastos, { onDelete: 'SET NULL', nullable: true })
  drop: Drop;

  @Column({ type: 'enum', enum: ['produccion', 'publicidad', 'otros'], default: 'otros' })
  tipo: 'produccion' | 'publicidad' | 'otros';

  @Column({ length: 100, nullable: true })
  categoria: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column('decimal', { precision: 10, scale: 2 })
  monto: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  fecha_gasto: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;
}
