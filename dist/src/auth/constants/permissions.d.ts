export declare const PERMISSIONS: {
    PRODUCTS: {
        READ: string;
        CREATE: string;
        UPDATE: string;
        DELETE: string;
    };
    ORDERS: {
        READ_OWN: string;
        READ_ANY: string;
        UPDATE_OWN: string;
        UPDATE_ANY: string;
        CREATE: string;
    };
    CARTS: {
        READ_OWN: string;
        UPDATE_OWN: string;
        DELETE_OWN: string;
    };
    COMMENTS: {
        READ: string;
        CREATE: string;
        UPDATE_OWN: string;
        DELETE_OWN: string;
        DELETE_ANY: string;
    };
    ROLES: {
        READ: string;
        CREATE: string;
        UPDATE: string;
        MANAGE_PERMISSIONS: string;
        MANAGE: string;
    };
    USERS: {
        READ: string;
        UPDATE_ROLES: string;
    };
};
