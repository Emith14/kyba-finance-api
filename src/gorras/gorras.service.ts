import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Gorra } from './gorra.entity';

@Injectable()
export class GorrasService {
  constructor(@InjectRepository(Gorra) private repo: Repository<Gorra>) {}

  findAll() {
    return this.repo.find({ relations: ['drop'] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['drop'] });
  }

  create(data: Partial<Gorra>) {
    const gorra = this.repo.create(data);
    return this.repo.save(gorra);
  }

  update(id: number, data: Partial<Gorra>) {
    return this.repo.update(id, data);
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}
