import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Drop } from '../drops/drop.entity';
import { Gorra } from '../gorras/gorra.entity';

@Entity('accesorios')
export class Accesorio {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Drop, (drop) => drop.accesorios, { onDelete: 'SET NULL' })
  drop: Drop;

  @ManyToOne(() => Gorra, (gorra) => gorra.accesorios, { onDelete: 'SET NULL', nullable: true })
  gorra: Gorra;

  @Column({ length: 100 })
  categoria: string;

  @Column({ length: 100 })
  nombre: string;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  costo_produccion: number;

  @Column({ default: 0 })
  stock: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;
}
