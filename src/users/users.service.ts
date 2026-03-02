import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  // GET /api/users
  async findAll() {
    const users = await this.prisma.user.findMany({
      select: {
        id: true,
        firstName: true,
        lastName: true,
        username: true,
        email: true,
        createdAt: true,
      },
    });

    // Her kullanıcıya fullName ekleyerek döndür
    return users.map(user => ({
      ...user,
      fullName: `${user.firstName} ${user.lastName}`,
    }));
  }

  // GET /api/users/:id
  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('Kullanıcı bulunamadı.');
    
    const { password, ...result } = user;
    return {
      ...result,
      fullName: `${user.firstName} ${user.lastName}`,
    };
  }

  // PATCH /api/users/:id
  async update(id: number, data: any) {
    const updatedUser = await this.prisma.user.update({
      where: { id },
      data,
    });
    const { password, ...result } = updatedUser;
    return {
      ...result,
      fullName: `${updatedUser.firstName} ${updatedUser.lastName}`,
    };
  }
}