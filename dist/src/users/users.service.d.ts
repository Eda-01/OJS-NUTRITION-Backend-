import { PrismaService } from '../prisma/prisma.service';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        fullName: string;
        id: number;
        firstName: string;
        lastName: string;
        username: string;
        email: string;
        createdAt: Date;
    }[]>;
    findOne(id: number): Promise<{
        fullName: string;
        id: number;
        firstName: string;
        lastName: string;
        username: string;
        email: string;
        refreshToken: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: number, data: any): Promise<{
        fullName: string;
        id: number;
        firstName: string;
        lastName: string;
        username: string;
        email: string;
        refreshToken: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
