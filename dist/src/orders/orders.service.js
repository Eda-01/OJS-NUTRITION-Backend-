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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let OrdersService = class OrdersService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createOrder(userId) {
        return await this.prisma.$transaction(async (tx) => {
            const cartItems = await tx.cartItem.findMany({
                where: { userId: Number(userId) },
                include: { product: true },
            });
            if (cartItems.length === 0) {
                throw new common_1.BadRequestException('Sepetiniz boş, sipariş oluşturulamaz.');
            }
            let calculatedTotalPrice = 0;
            for (const item of cartItems) {
                if (item.product.stock_quantity < item.quantity) {
                    throw new common_1.BadRequestException(`${item.product.name} ürünü için yetersiz stok. Mevcut: ${item.product.stock_quantity}`);
                }
                calculatedTotalPrice += Number(item.product.price) * item.quantity;
            }
            const order = await tx.order.create({
                data: {
                    userId: Number(userId),
                    totalPrice: calculatedTotalPrice,
                    status: 'PENDING',
                    items: {
                        create: cartItems.map((item) => ({
                            productId: item.productId,
                            quantity: item.quantity,
                            unit_price: item.product.price,
                        })),
                    },
                },
                include: { items: true },
            });
            for (const item of cartItems) {
                await tx.product.update({
                    where: { id: item.productId },
                    data: {
                        stock_quantity: {
                            decrement: item.quantity,
                        },
                    },
                });
            }
            await tx.cartItem.deleteMany({
                where: { userId: Number(userId) },
            });
            return order;
        });
    }
    async getMyOrders(userId) {
        return this.prisma.order.findMany({
            where: { userId: Number(userId) },
            include: {
                items: {
                    include: { product: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
    }
    async findAllByUser(userId) {
        return this.prisma.order.findMany({
            where: { userId: Number(userId) },
            include: {
                items: {
                    include: {
                        product: {
                            select: { name: true, primaryPhotoUrl: true }
                        }
                    }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
    }
    async findOne(id, userId) {
        const order = await this.prisma.order.findFirst({
            where: {
                id: Number(id),
                userId: Number(userId)
            },
            include: {
                items: {
                    include: { product: true }
                }
            }
        });
        if (!order) {
            throw new common_1.NotFoundException(`Sipariş bulunamadı (ID: ${id})`);
        }
        return order;
    }
    async updateStatus(id, status) {
        const order = await this.prisma.order.findUnique({ where: { id } });
        if (!order)
            throw new common_1.NotFoundException('Sipariş bulunamadı');
        return this.prisma.order.update({
            where: { id },
            data: { status },
        });
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map