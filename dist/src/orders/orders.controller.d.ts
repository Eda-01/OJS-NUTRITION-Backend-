import { OrdersService } from './orders.service';
import { OrderStatus } from '@prisma/client';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    create(req: any): Promise<{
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
        totalPrice: import("@prisma/client/runtime/index-browser").Decimal;
        status: import("@prisma/client").$Enums.OrderStatus;
        userId: number;
    }>;
    findAll(req: any): Promise<({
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
        totalPrice: import("@prisma/client/runtime/index-browser").Decimal;
        status: import("@prisma/client").$Enums.OrderStatus;
        userId: number;
    })[]>;
    findOne(id: number, req: any): Promise<{
        items: ({
            product: {
                id: number;
                name: string;
                categoryId: number;
                slug: string;
                shortDescription: string;
                longDescription: string;
                price: import("@prisma/client/runtime/index-browser").Decimal;
                stock_quantity: number;
                primaryPhotoUrl: string | null;
                commentCount: number;
                averageRating: number;
                createdAt: Date;
                updatedAt: Date;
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
        totalPrice: import("@prisma/client/runtime/index-browser").Decimal;
        status: import("@prisma/client").$Enums.OrderStatus;
        userId: number;
    }>;
    update(id: number, status: OrderStatus): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        totalPrice: import("@prisma/client/runtime/index-browser").Decimal;
        status: import("@prisma/client").$Enums.OrderStatus;
        userId: number;
    }>;
}
