import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Gasto } from './gasto.entity';

@Injectable()
export class GastosService {
  constructor(@InjectRepository(Gasto) private repo: Repository<Gasto>) {}

  findAll() {
    return this.repo.find({ relations: ['usuario', 'drop'] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['usuario', 'drop'] });
  }

  create(data: Partial<Gasto>) {
    const gasto = this.repo.create(data);
    return this.repo.save(gasto);
  }

  update(id: number, data: Partial<Gasto>) {
    return this.repo.update(id, data);
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}
