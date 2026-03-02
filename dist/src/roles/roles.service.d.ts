import { PrismaService } from '../prisma/prisma.service';
export declare class RolesService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<({
        permissions: {
            id: number;
            roleId: number;
            permissionKey: string;
        }[];
    } & {
        id: number;
        name: string;
    })[]>;
    createRole(name: string): Promise<{
        id: number;
        name: string;
    }>;
    addPermissionToRole(roleId: number, permissionKey: string): Promise<{
        id: number;
        roleId: number;
        permissionKey: string;
    }>;
    assignRoleToUser(userId: number, roleId: number): Promise<{
        roleId: number;
        userId: number;
    }>;
}
