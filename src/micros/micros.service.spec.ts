import { Test, TestingModule } from '@nestjs/testing';
import { MicrosService } from './micros.service';

describe('MicrosService', () => {
  let service: MicrosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MicrosService],
    }).compile();

    service = module.get<MicrosService>(MicrosService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
