// users.module.ts
import { Module } from '@nestjs/common';
import { UsersService } from './application/users.service';
import { UsersController } from './interface/users.controller';
import { PrismaService } from '@/infrastructure/prisma/prisma.service';

@Module({
  providers: [UsersService, PrismaService],
  controllers: [UsersController],
})
export class UsersModule {}