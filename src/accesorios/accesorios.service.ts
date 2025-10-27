import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Accesorio } from './accesorio.entity';

@Injectable()
export class AccesoriosService {
  constructor(@InjectRepository(Accesorio) private repo: Repository<Accesorio>) {}

  findAll() {
    return this.repo.find({ relations: ['drop', 'gorra'] });
  }

  findOne(id: number) {
    return this.repo.findOne({ where: { id }, relations: ['drop', 'gorra'] });
  }

  create(data: Partial<Accesorio>) {
    const accesorio = this.repo.create(data);
    return this.repo.save(accesorio);
  }

  update(id: number, data: Partial<Accesorio>) {
    return this.repo.update(id, data);
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}
