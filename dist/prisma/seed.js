"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcrypt");
const permissions_1 = require("../src/auth/constants/permissions");
const prisma = new client_1.PrismaClient({
    datasources: {
        db: {
            url: "postgresql://postgres:postgres@localhost:5432/ojs_db?schema=public"
        }
    }
});
async function main() {
    console.log('🌱 Seed işlemi başlıyor...');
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
    const allPermissionKeys = Object.values(permissions_1.PERMISSIONS).flatMap((resource) => Object.values(resource));
    await prisma.rolePermission.deleteMany({ where: { roleId: adminRole.id } });
    await prisma.rolePermission.createMany({
        data: allPermissionKeys.map((key) => ({
            roleId: adminRole.id,
            permissionKey: key,
        })),
    });
    console.log('✅ Yetkiler atandı.');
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
//# sourceMappingURL=seed.js.map