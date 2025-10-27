import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Drop } from './drop.entity';

@Injectable()
export class DropsService {
  constructor(@InjectRepository(Drop) private repo: Repository<Drop>) {}

  findAll() {
    return this.repo.find({ relations: ['gorras', 'accesorios', 'gastos'] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['gorras', 'accesorios', 'gastos'] });
  }

  create(data: Partial<Drop>) {
    const drop = this.repo.create(data);
    return this.repo.save(drop);
  }

  update(id: number, data: Partial<Drop>) {
    return this.repo.update(id, data);
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}
