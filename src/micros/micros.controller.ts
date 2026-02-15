import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { MicrosService } from './micros.service';
import { CreateMicroDto } from './dto/create-micro.dto';
import { UpdateMicroDto } from './dto/update-micro.dto';

@Controller()
export class MicrosController {
  constructor(private readonly microsService: MicrosService) {}

  @MessagePattern('createMicro')
  create(@Payload() createMicroDto: CreateMicroDto) {
    return this.microsService.create(createMicroDto);
  }

  @MessagePattern('findAllMicros')
  findAll() {
    return this.microsService.findAll();
  }

  @MessagePattern('findOneMicro')
  findOne(@Payload() id: number) {
    return this.microsService.findOne(id);
  }

  @MessagePattern('updateMicro')
  update(@Payload() updateMicroDto: UpdateMicroDto) {
    return this.microsService.update(updateMicroDto.id, updateMicroDto);
  }

  @MessagePattern('removeMicro')
  remove(@Payload() id: number) {
    return this.microsService.remove(id);
  }
}
