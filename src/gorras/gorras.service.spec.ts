import { Test, TestingModule } from '@nestjs/testing';
import { GorrasService } from './gorras.service';

describe('GorrasService', () => {
  let service: GorrasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GorrasService],
    }).compile();

    service = module.get<GorrasService>(GorrasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
