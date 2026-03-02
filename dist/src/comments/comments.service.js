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
exports.CommentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CommentsService = class CommentsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(data) {
        const newComment = await this.prisma.comment.create({
            data: {
                title: data.title,
                content: data.content,
                rating: data.rating,
                userId: data.userId,
                productId: data.productId,
            },
        });
        await this.updateProductStats(data.productId);
        return newComment;
    }
    async findAll() {
        return this.prisma.comment.findMany({
            include: {
                user: { select: { username: true, firstName: true, lastName: true } },
                product: { select: { name: true, slug: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async remove(id) {
        const comment = await this.prisma.comment.findUnique({ where: { id } });
        if (!comment)
            throw new common_1.NotFoundException('Yorum bulunamadı.');
        const productId = comment.productId;
        await this.prisma.comment.delete({ where: { id } });
        await this.updateProductStats(productId);
        return { message: 'Yorum başarıyla silindi ve ürün puanı güncellendi.' };
    }
    async findOne(id) {
        const comment = await this.prisma.comment.findUnique({ where: { id } });
        if (!comment)
            throw new common_1.NotFoundException('Yorum bulunamadı.');
        return comment;
    }
    async updateProductStats(productId) {
        const productComments = await this.prisma.comment.findMany({
            where: { productId },
        });
        const count = productComments.length;
        let average = 0;
        if (count > 0) {
            const totalRating = productComments.reduce((sum, c) => sum + c.rating, 0);
            average = totalRating / count;
        }
        await this.prisma.product.update({
            where: { id: productId },
            data: {
                averageRating: average,
                commentCount: count,
            },
        });
    }
};
exports.CommentsService = CommentsService;
exports.CommentsService = CommentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CommentsService);
//# sourceMappingURL=comments.service.js.map