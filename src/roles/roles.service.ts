import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RolesService {
  constructor(private prisma: PrismaService) {}

  // Mevcut tüm rolleri ve içlerindeki yetkileri listeler
  async findAll() {
    return this.prisma.role.findMany({
      include: { permissions: true },
    });
  }

  // Yeni bir rol (örneğin: MODERATOR) oluşturur
  async createRole(name: string) {
    const roleName = name.toUpperCase();
    const exists = await this.prisma.role.findUnique({ where: { name: roleName } });
    if (exists) throw new BadRequestException('Bu rol zaten mevcut.');

    return this.prisma.role.create({
      data: { name: roleName },
    });
  }

  // Bir role yetki anahtarı (permissionKey) ekler (Örn: 'products:create')
  async addPermissionToRole(roleId: number, permissionKey: string) {
    return this.prisma.rolePermission.create({
      data: { roleId, permissionKey },
    });
  }

  // Bir kullanıcıya rol atar (users_roles tablosuna kayıt ekler)
  async assignRoleToUser(userId: number, roleId: number) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('Kullanıcı bulunamadı.');

    return this.prisma.userRole.upsert({
      where: { userId_roleId: { userId, roleId } },
      update: {},
      create: { userId, roleId },
    });
  }
}