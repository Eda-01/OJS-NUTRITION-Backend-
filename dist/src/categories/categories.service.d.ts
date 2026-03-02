import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
export declare class CategoriesService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createCategoryDto: CreateCategoryDto): Promise<{
        order: number;
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
    }>;
    findAll(): Promise<{
        order: number;
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
    }[]>;
    findOne(id: number): Promise<{
        order: number;
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
    }>;
    update(id: number, updateCategoryDto: any): Promise<{
        order: number;
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
    }>;
    remove(id: number): Promise<{
        order: number;
        id: number;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
    }>;
}
