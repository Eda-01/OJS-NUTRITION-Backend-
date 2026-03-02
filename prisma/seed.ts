import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { PERMISSIONS } from '../src/auth/constants/permissions';

// TypeScript'in tip kontrolünü 'as any' ile atlıyoruz
const prisma = new PrismaClient({
  datasources: {
    db: {
      url: "postgresql://postgres:postgres@localhost:5432/ojs_db?schema=public"
    }
  }
} as any);

async function main() {
  console.log('🌱 Seed işlemi başlıyor...');

  // 1. Rolleri Oluştur
  const adminRole = await prisma.role.upsert({
    where: { name: 'ADMIN' },
    update: {},
    create: { name: 'ADMIN' },
  });

  const userRole = await prisma.role.upsert({
    where: { name: 'USER' },
    update: {},
    create: { name: 'USER' },
  });

  console.log('✅ Roller hazır.');

  // 2. Yetkileri Ata
  const allPermissionKeys = Object.values(PERMISSIONS).flatMap((resource) =>
    Object.values(resource),
  );

  await prisma.rolePermission.deleteMany({ where: { roleId: adminRole.id } });
  await prisma.rolePermission.createMany({
    data: allPermissionKeys.map((key) => ({
      roleId: adminRole.id,
      permissionKey: key,
    })),
  });

  console.log('✅ Yetkiler atandı.');

  // 3. Admin Kullanıcısı
  const hashedPassword = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@admin.com' },
    update: {},
    create: {
      firstName: 'System',
      lastName: 'Admin',
      username: 'admin',
      email: 'admin@admin.com',
      password: hashedPassword,
      userRoles: {
        create: { roleId: adminRole.id },
      },
    },
  });

  console.log('🚀 Seed başarıyla tamamlandı!');
}

main()
  .catch((e) => {
    console.error('❌ Hata:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });