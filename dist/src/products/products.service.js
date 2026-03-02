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
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const slugify_1 = require("slugify");
let ProductsService = class ProductsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createProductDto) {
        const { categoryId, name, ...rest } = createProductDto;
        const category = await this.prisma.category.findUnique({ where: { id: categoryId } });
        if (!category)
            throw new common_1.NotFoundException(`Kategori bulunamadı.`);
        const slug = (0, slugify_1.default)(name, { lower: true, strict: true });
        return this.prisma.product.create({
            data: { ...rest, name, slug, categoryId },
        });
    }
    async findAll(query) {
        const { min_price, max_price, category_id, min_rating, sort } = query;
        const where = {};
        if (min_price || max_price) {
            where.price = {
                gte: min_price ? Number(min_price) : undefined,
                lte: max_price ? Number(max_price) : undefined,
            };
        }
        if (category_id) {
            where.categoryId = Number(category_id);
        }
        if (min_rating) {
            where.averageRating = { gte: Number(min_rating) };
        }
        let orderBy = { createdAt: 'desc' };
        if (sort) {
            const [field, direction] = sort.split(':');
            const allowedFields = ['price', 'averageRating', 'createdAt'];
            if (allowedFields.includes(field)) {
                orderBy = { [field]: direction === 'desc' ? 'desc' : 'asc' };
            }
        }
        return this.prisma.product.findMany({
            where,
            orderBy,
            include: { category: true, photos: true },
        });
    }
    async findOne(id) {
        const product = await this.prisma.product.findUnique({
            where: { id: Number(id) },
            include: { category: true, photos: true },
        });
        if (!product)
            throw new common_1.NotFoundException(`Ürün bulunamadı.`);
        return product;
    }
    async update(id, updateProductDto) {
        const { name, price, stock_quantity, ...rest } = updateProductDto;
        const data = { ...rest };
        if (name) {
            data.slug = (0, slugify_1.default)(name, { lower: true, strict: true });
            data.name = name;
        }
        if (price !== undefined)
            data.price = price;
        if (stock_quantity !== undefined)
            data.stock = stock_quantity;
        return this.prisma.product.update({
            where: { id: Number(id) },
            data,
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.product.delete({ where: { id: Number(id) } });
    }
    async addPhoto(productId, addPhotoDto) {
        await this.findOne(productId);
        const existingPhotos = await this.prisma.productPhoto.findMany({
            where: { productId: Number(productId) },
            orderBy: { order: 'asc' },
        });
        let { isPrimary, order } = addPhotoDto;
        if (order === undefined) {
            const maxOrder = existingPhotos.reduce((max, p) => Math.max(max, p.order), 0);
            order = maxOrder + 1;
        }
        else {
            const conflict = existingPhotos.find(p => p.order === order);
            if (conflict) {
                await this.prisma.productPhoto.updateMany({
                    where: { productId: Number(productId), order: { gte: order } },
                    data: { order: { increment: 1 } },
                });
            }
        }
        if (existingPhotos.length === 0)
            isPrimary = true;
        else if (isPrimary) {
            await this.prisma.productPhoto.updateMany({
                where: { productId: Number(productId) },
                data: { isPrimary: false },
            });
        }
        const photo = await this.prisma.productPhoto.create({
            data: {
                url: addPhotoDto.url,
                size: addPhotoDto.size,
                productId: Number(productId),
                isPrimary: isPrimary || false,
                order: order,
            },
        });
        if (photo.isPrimary) {
            await this.prisma.product.update({
                where: { id: Number(productId) },
                data: { primaryPhotoUrl: photo.url },
            });
        }
        return photo;
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProductsService);
//# sourceMappingURL=products.service.js.map