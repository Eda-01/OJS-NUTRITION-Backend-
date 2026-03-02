import { RolesService } from './roles.service';
export declare class RolesController {
    private readonly rolesService;
    constructor(rolesService: RolesService);
    getAllRoles(): Promise<({
        permissions: {
            id: number;
            roleId: number;
            permissionKey: string;
        }[];
    } & {
        id: number;
        name: string;
    })[]>;
    create(name: string): Promise<{
        id: number;
        name: string;
    }>;
    addPermission(roleId: number, permissionKey: string): Promise<{
        id: number;
        roleId: number;
        permissionKey: string;
    }>;
}
