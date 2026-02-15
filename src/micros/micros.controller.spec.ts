import { Test, TestingModule } from '@nestjs/testing';
import { MicrosController } from './micros.controller';
import { MicrosService } from './micros.service';

describe('MicrosController', () => {
  let controller: MicrosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MicrosController],
      providers: [MicrosService],
    }).compile();

    controller = module.get<MicrosController>(MicrosController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
