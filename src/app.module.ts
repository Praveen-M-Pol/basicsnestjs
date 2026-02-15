import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { PostsModule } from './posts/posts.module';
import { MicrosModule } from './micros/micros.module';
import { SocketsModule } from './sockets/sockets.module';

@Module({
  imports: [UsersModule, PostsModule, MicrosModule, SocketsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
