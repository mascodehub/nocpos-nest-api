// src/modules/auth/auth.module.ts

import { Module } from '@nestjs/common';
import { AuthService } from './application/auth.service';
import { AuthController } from './interface/auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { PrismaService } from '@/infrastructure/prisma/prisma.service';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'secretKey',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  providers: [AuthService, PrismaService],
  controllers: [AuthController],
})
export class AuthModule {}
