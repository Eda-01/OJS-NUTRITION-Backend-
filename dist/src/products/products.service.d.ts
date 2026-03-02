import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { AddPhotoDto } from './dto/add-photo.dto';
export declare class ProductsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createProductDto: CreateProductDto): Promise<{
        name: string;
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
        id: number;
        categoryId: number;
    }>;
    findAll(query: {
        min_price?: number;
        max_price?: number;
        category_id?: number;
        min_rating?: number;
        sort?: string;
    }): Promise<({
        category: {
            name: string;
            slug: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            order: number;
        };
        photos: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            order: number;
            productId: number;
            isPrimary: boolean;
            url: string;
            size: number;
        }[];
    } & {
        name: string;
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
        id: number;
        categoryId: number;
    })[]>;
    findOne(id: number): Promise<{
        category: {
            name: string;
            slug: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
            order: number;
        };
        photos: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            order: number;
            productId: number;
            isPrimary: boolean;
            url: string;
            size: number;
        }[];
    } & {
        name: string;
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
        id: number;
        categoryId: number;
    }>;
    update(id: number, updateProductDto: UpdateProductDto): Promise<{
        name: string;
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
        id: number;
        categoryId: number;
    }>;
    remove(id: number): Promise<{
        name: string;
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
        id: number;
        categoryId: number;
    }>;
    addPhoto(productId: number, addPhotoDto: AddPhotoDto): Promise<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        order: number;
        productId: number;
        isPrimary: boolean;
        url: string;
        size: number;
    }>;
}
