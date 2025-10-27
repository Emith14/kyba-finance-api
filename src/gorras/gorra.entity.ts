import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Drop } from '../drops/drop.entity';
import { Accesorio } from '../accesorios/accesorio.entity';
import { Venta } from '../ventas/venta.entity';

@Entity('gorras')
export class Gorra {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Drop, (drop) => drop.gorras, { onDelete: 'SET NULL' })
  drop: Drop;

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 50, nullable: true })
  codigo: string;

  @Column('decimal', { precision: 10, scale: 2 })
  precio_mayoreo: number;

  @Column('decimal', { precision: 10, scale: 2 })
  precio_menudeo: number;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  costo_produccion: number;

  @Column({ default: 0 })
  stock: number;

  @Column({ nullable: true })
  imagen: string;

  @OneToMany(() => Accesorio, (acc) => acc.gorra)
  accesorios: Accesorio[];

  @OneToMany(() => Venta, (venta) => venta.gorra)
  ventas: Venta[];

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;
}
