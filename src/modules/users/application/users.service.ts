// users.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/infrastructure/prisma/prisma.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateUserDto) {
    const hashed = await bcrypt.hash(dto.password, 10);

    return this.prisma.master_users.create({
      data: {
        name: dto.name,
        username: dto.username,
        password: hashed,
        access_level: dto.access_level || 'kasir',
      },
    });
  }

  async findAll() {
    return this.prisma.master_users.findMany({
      select: {
        iduser: true,
        name: true,
        username: true,
        access_level: true,
        status: true,
        created_at: true,
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.master_users.findUnique({
      where: { iduser: id },
    });
  }

  async update(id: string, dto: UpdateUserDto) {
    let data: any = { ...dto };

    if (dto.password) {
      data.password = await bcrypt.hash(dto.password, 10);
    }

    return this.prisma.master_users.update({
      where: { iduser: id },
      data,
    });
  }

  async remove(id: string) {
    return this.prisma.master_users.delete({
      where: { iduser: id },
    });
  }
}