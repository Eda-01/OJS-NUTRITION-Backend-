import { PrismaService } from '../prisma/prisma.service';
export declare class CommentsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: any): Promise<{
        title: string | null;
        content: string | null;
        rating: number;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        userId: number;
        productId: number;
    }>;
    findAll(): Promise<({
        product: {
            name: string;
            slug: string;
        };
        user: {
            firstName: string;
            lastName: string;
            username: string;
        };
    } & {
        title: string | null;
        content: string | null;
        rating: number;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        userId: number;
        productId: number;
    })[]>;
    remove(id: number): Promise<{
        message: string;
    }>;
    findOne(id: number): Promise<{
        title: string | null;
        content: string | null;
        rating: number;
        createdAt: Date;
        updatedAt: Date;
        id: number;
        userId: number;
        productId: number;
    }>;
    private updateProductStats;
}
