import { PrismaService } from '../prisma/prisma.service';
import { OrderStatus } from '@prisma/client';
export declare class OrdersService {
    private prisma;
    constructor(prisma: PrismaService);
    createOrder(userId: number): Promise<{
        items: {
            id: number;
            productId: number;
            quantity: number;
            unit_price: import("@prisma/client/runtime/index-browser").Decimal;
            orderId: number;
        }[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: number;
        totalPrice: import("@prisma/client/runtime/index-browser").Decimal;
        status: import("@prisma/client").$Enums.OrderStatus;
    }>;
    getMyOrders(userId: number): Promise<({
        items: ({
            product: {
                id: number;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                slug: string;
                categoryId: number;
                shortDescription: string;
                longDescription: string;
                price: import("@prisma/client/runtime/index-browser").Decimal;
                stock_quantity: number;
                primaryPhotoUrl: string | null;
                commentCount: number;
                averageRating: number;
            };
        } & {
            id: number;
            productId: number;
            quantity: number;
            unit_price: import("@prisma/client/runtime/index-browser").Decimal;
            orderId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: number;
        totalPrice: import("@prisma/client/runtime/index-browser").Decimal;
        status: import("@prisma/client").$Enums.OrderStatus;
    })[]>;
    findAllByUser(userId: number): Promise<({
        items: ({
            product: {
                name: string;
                primaryPhotoUrl: string;
            };
        } & {
            id: number;
            productId: number;
            quantity: number;
            unit_price: import("@prisma/client/runtime/index-browser").Decimal;
            orderId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: number;
        totalPrice: import("@prisma/client/runtime/index-browser").Decimal;
        status: import("@prisma/client").$Enums.OrderStatus;
    })[]>;
    findOne(id: number, userId: number): Promise<{
        items: ({
            product: {
                id: number;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                slug: string;
                categoryId: number;
                shortDescription: string;
                longDescription: string;
                price: import("@prisma/client/runtime/index-browser").Decimal;
                stock_quantity: number;
                primaryPhotoUrl: string | null;
                commentCount: number;
                averageRating: number;
            };
        } & {
            id: number;
            productId: number;
            quantity: number;
            unit_price: import("@prisma/client/runtime/index-browser").Decimal;
            orderId: number;
        })[];
    } & {
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: number;
        totalPrice: import("@prisma/client/runtime/index-browser").Decimal;
        status: import("@prisma/client").$Enums.OrderStatus;
    }>;
    updateStatus(id: number, status: OrderStatus): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        userId: number;
        totalPrice: import("@prisma/client/runtime/index-browser").Decimal;
        status: import("@prisma/client").$Enums.OrderStatus;
    }>;
}
