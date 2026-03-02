import { ProductPhotosService } from './product-photos.service';
import { CreateProductPhotoDto } from './dto/create-product-photo.dto';
import { UpdateProductPhotoDto } from './dto/update-product-photo.dto';
export declare class ProductPhotosController {
    private readonly productPhotosService;
    constructor(productPhotosService: ProductPhotosService);
    create(createProductPhotoDto: CreateProductPhotoDto): Promise<{
        order: number;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        productId: number;
        isPrimary: boolean;
        url: string;
        size: number;
    }>;
    findAll(): Promise<{
        order: number;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        productId: number;
        isPrimary: boolean;
        url: string;
        size: number;
    }[]>;
    findOne(id: number): Promise<{
        order: number;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        productId: number;
        isPrimary: boolean;
        url: string;
        size: number;
    }>;
    update(id: number, updateProductPhotoDto: UpdateProductPhotoDto): Promise<{
        order: number;
        id: number;
        createdAt: Date;
        updatedAt: Date;
        productId: number;
        isPrimary: boolean;
        url: string;
        size: number;
    }>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
