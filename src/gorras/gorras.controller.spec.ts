import { Test, TestingModule } from '@nestjs/testing';
import { GorrasController } from './gorras.controller';

describe('GorrasController', () => {
  let controller: GorrasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GorrasController],
    }).compile();

    controller = module.get<GorrasController>(GorrasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
