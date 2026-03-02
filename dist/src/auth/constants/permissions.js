"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PERMISSIONS = void 0;
exports.PERMISSIONS = {
    PRODUCTS: {
        READ: 'products:read',
        CREATE: 'products:create',
        UPDATE: 'products:update',
        DELETE: 'products:delete',
    },
    ORDERS: {
        READ_OWN: 'orders:read:own',
        READ_ANY: 'orders:read:any',
        UPDATE_OWN: 'orders:update:own',
        UPDATE_ANY: 'orders:update:any',
        CREATE: 'orders:create',
    },
    CARTS: {
        READ_OWN: 'carts:read:own',
        UPDATE_OWN: 'carts:update:own',
        DELETE_OWN: 'carts:delete:own',
    },
    COMMENTS: {
        READ: 'comments:read',
        CREATE: 'comments:create',
        UPDATE_OWN: 'comments:update:own',
        DELETE_OWN: 'comments:delete:own',
        DELETE_ANY: 'comments:delete:any',
    },
    ROLES: {
        READ: 'roles:read',
        CREATE: 'roles:create',
        UPDATE: 'roles:update',
        MANAGE_PERMISSIONS: 'roles:manage_permissions',
        MANAGE: 'roles:manage',
    },
    USERS: {
        READ: 'users:read',
        UPDATE_ROLES: 'users:update_roles',
    }
};
//# sourceMappingURL=permissions.js.map