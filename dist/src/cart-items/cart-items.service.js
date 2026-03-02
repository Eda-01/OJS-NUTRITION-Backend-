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
exports.CartItemsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CartItemsService = class CartItemsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async addToCart(userId, dto) {
        const targetUserId = Number(userId);
        const targetProductId = Number(dto.productId);
        const targetQuantity = Number(dto.quantity);
        const product = await this.prisma.product.findUnique({
            where: { id: targetProductId },
        });
        if (!product)
            throw new common_1.NotFoundException('Ürün bulunamadı.');
        if (product.stock_quantity <= 0) {
            throw new common_1.BadRequestException('Bu ürünün stoğu tükenmiştir.');
        }
        const existingItem = await this.prisma.cartItem.findFirst({
            where: {
                userId: targetUserId,
                productId: targetProductId
            },
        });
        const totalRequested = existingItem ? Number(existingItem.quantity) + targetQuantity : targetQuantity;
        if (product.stock_quantity < totalRequested) {
            throw new common_1.BadRequestException(`Yetersiz stok. En fazla ${product.stock_quantity} adet ekleyebilirsiniz.`);
        }
        if (existingItem) {
            return this.prisma.cartItem.update({
                where: { id: existingItem.id },
                data: { quantity: totalRequested },
            });
        }
        return this.prisma.cartItem.create({
            data: {
                userId: targetUserId,
                productId: targetProductId,
                quantity: targetQuantity
            },
        });
    }
    async findAll(userId) {
        return this.prisma.cartItem.findMany({
            where: { userId: Number(userId) },
            include: { product: true },
        });
    }
    async updateQuantity(id, userId, quantity) {
        const targetUserId = Number(userId);
        const targetQuantity = Number(quantity);
        const item = await this.prisma.cartItem.findFirst({
            where: { id: Number(id), userId: targetUserId },
            include: { product: true }
        });
        if (!item)
            throw new common_1.NotFoundException('Sepet öğesi bulunamadı.');
        if (item.product.stock_quantity < targetQuantity) {
            throw new common_1.BadRequestException(`Stok yetersiz. Mevcut: ${item.product.stock_quantity}`);
        }
        return this.prisma.cartItem.update({
            where: { id: Number(id) },
            data: { quantity: targetQuantity },
        });
    }
    async removeItem(id, userId) {
        const item = await this.prisma.cartItem.findFirst({
            where: { id: Number(id), userId: Number(userId) }
        });
        if (!item)
            throw new common_1.NotFoundException('Sepet öğesi bulunamadı.');
        return this.prisma.cartItem.delete({ where: { id: Number(id) } });
    }
    async clearCart(userId) {
        return this.prisma.cartItem.deleteMany({
            where: { userId: Number(userId) }
        });
    }
};
exports.CartItemsService = CartItemsService;
exports.CartItemsService = CartItemsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CartItemsService);
//# sourceMappingURL=cart-items.service.js.map