import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Gorra } from '../gorras/gorra.entity';
import { Accesorio } from '../accesorios/accesorio.entity';
import { Gasto } from '../gastos/gasto.entity';

@Entity('drops')
export class Drop {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'date', nullable: true })
  fecha_inicio: Date;

  @Column({ type: 'date', nullable: true })
  fecha_fin: Date;

  @OneToMany(() => Gorra, (gorra) => gorra.drop)
  gorras: Gorra[];

  @OneToMany(() => Accesorio, (acc) => acc.drop)
  accesorios: Accesorio[];

  @OneToMany(() => Gasto, (gasto) => gasto.drop)
  gastos: Gasto[];

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;
}
