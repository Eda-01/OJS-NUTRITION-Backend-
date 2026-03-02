"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductPhotosService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ProductPhotosService = class ProductPhotosService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createProductPhotoDto) {
        const { productId, isPrimary } = createProductPhotoDto;
        const product = await this.prisma.product.findUnique({
            where: { id: productId },
            include: { photos: true }
        });
        if (!product)
            throw new common_1.NotFoundException('Ürün bulunamadı');
        const maxOrder = product.photos.reduce((max, photo) => Math.max(max, photo.order), 0);
        const newOrder = maxOrder + 1;
        let finalIsPrimary = isPrimary;
        if (product.photos.length === 0)
            finalIsPrimary = true;
        if (finalIsPrimary) {
            await this.prisma.productPhoto.updateMany({
                where: { productId },
                data: { isPrimary: false }
            });
        }
        const newPhoto = await this.prisma.productPhoto.create({
            data: {
                ...createProductPhotoDto,
                order: newOrder,
                isPrimary: finalIsPrimary || false
            }
        });
        if (finalIsPrimary) {
            await this.prisma.product.update({
                where: { id: productId },
                data: { primaryPhotoUrl: newPhoto.url }
            });
        }
        return newPhoto;
    }
    async remove(id) {
        const photo = await this.prisma.productPhoto.findUnique({ where: { id } });
        if (!photo)
            throw new common_1.NotFoundException('Fotoğraf bulunamadı');
        await this.prisma.productPhoto.delete({ where: { id } });
        await this.prisma.productPhoto.updateMany({
            where: {
                productId: photo.productId,
                order: { gt: photo.order }
            },
            data: { order: { decrement: 1 } }
        });
        if (photo.isPrimary) {
            const firstPhoto = await this.prisma.productPhoto.findFirst({
                where: { productId: photo.productId },
                orderBy: { order: 'asc' }
            });
            if (firstPhoto) {
                await this.prisma.productPhoto.update({
                    where: { id: firstPhoto.id },
                    data: { isPrimary: true }
                });
                await this.prisma.product.update({
                    where: { id: photo.productId },
                    data: { primaryPhotoUrl: firstPhoto.url }
                });
            }
            else {
                await this.prisma.product.update({
                    where: { id: photo.productId },
                    data: { primaryPhotoUrl: null }
                });
            }
        }
        return { message: 'Fotoğraf silindi ve sıralama güncellendi' };
    }
    async findAll() {
        return this.prisma.productPhoto.findMany();
    }
    async findOne(id) {
        const photo = await this.prisma.productPhoto.findUnique({ where: { id } });
        if (!photo)
            throw new common_1.NotFoundException('Fotoğraf bulunamadı');
        return photo;
    }
    async update(id, updateProductPhotoDto) {
        const { order, isPrimary } = updateProductPhotoDto;
        const currentPhoto = await this.findOne(id);
        if (isPrimary === true && !currentPhoto.isPrimary) {
            await this.prisma.productPhoto.updateMany({
                where: { productId: currentPhoto.productId },
                data: { isPrimary: false },
            });
            await this.prisma.product.update({
                where: { id: currentPhoto.productId },
                data: { primaryPhotoUrl: currentPhoto.url },
            });
        }
        if (order !== undefined && order !== currentPhoto.order) {
            const productId = currentPhoto.productId;
            const oldOrder = currentPhoto.order;
            const newOrder = order;
            if (newOrder > oldOrder) {
                await this.prisma.productPhoto.updateMany({
                    where: {
                        productId,
                        order: { gt: oldOrder, lte: newOrder },
                    },
                    data: { order: { decrement: 1 } },
                });
            }
            else {
                await this.prisma.productPhoto.updateMany({
                    where: {
                        productId,
                        order: { gte: newOrder, lt: oldOrder },
                    },
                    data: { order: { increment: 1 } },
                });
            }
        }
        return this.prisma.productPhoto.update({
            where: { id },
            data: updateProductPhotoDto,
        });
    }
};
exports.ProductPhotosService = ProductPhotosService;
exports.ProductPhotosService = ProductPhotosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProductPhotosService);
//# sourceMappingURL=product-photos.service.js.map