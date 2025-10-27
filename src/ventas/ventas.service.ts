import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Venta } from './venta.entity';

@Injectable()
export class VentasService {
  constructor(@InjectRepository(Venta) private repo: Repository<Venta>) {}

  findAll() {
    return this.repo.find({ relations: ['usuario', 'gorra'] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['usuario', 'gorra'] });
  }

  create(data: Partial<Venta>) {
    const venta = this.repo.create(data);
    return this.repo.save(venta);
  }

  update(id: number, data: Partial<Venta>) {
    return this.repo.update(id, data);
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}
