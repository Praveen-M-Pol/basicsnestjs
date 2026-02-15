import { Module } from '@nestjs/common';
import { MicrosService } from './micros.service';
import { MicrosController } from './micros.controller';

@Module({
  controllers: [MicrosController],
  providers: [MicrosService],
})
export class MicrosModule {}
