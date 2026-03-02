import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { AddPhotoDto } from './dto/add-photo.dto';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAll(query: any): Promise<({
        category: {
            id: number;
            name: string;
            slug: string;
            createdAt: Date;
            updatedAt: Date;
            order: number;
        };
        photos: {
            id: number;
            createdAt: Date;
            updatedAt: Date;
            order: number;
            productId: number;
            isPrimary: boolean;
            url: string;
            size: number;
        }[];
    } & {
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
    })[]>;
    findOne(id: number): Promise<{
        category: {
            id: number;
            name: string;
            slug: string;
            createdAt: Date;
            updatedAt: Date;
            order: number;
        };
        photos: {
            id: number;
            createdAt: Date;
            updatedAt: Date;
            order: number;
            productId: number;
            isPrimary: boolean;
            url: string;
            size: number;
        }[];
    } & {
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
    }>;
    create(createProductDto: CreateProductDto): Promise<{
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
    }>;
    update(id: number, updateProductDto: UpdateProductDto): Promise<{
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
    }>;
    remove(id: number): Promise<{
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
    }>;
    addPhoto(id: number, addPhotoDto: AddPhotoDto): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        order: number;
        productId: number;
        isPrimary: boolean;
        url: string;
        size: number;
    }>;
}
