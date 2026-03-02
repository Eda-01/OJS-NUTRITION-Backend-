import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCartItemDto } from './dto/create-cart-item.dto';

@Injectable()
export class CartItemsService {
  constructor(private prisma: PrismaService) {}

  async addToCart(userId: number, dto: CreateCartItemDto) {
    const targetUserId = Number(userId);
    const targetProductId = Number(dto.productId);
    const targetQuantity = Number(dto.quantity);

    // 1. Ürün Var mı ve Stok Durumu Ne?
    const product = await this.prisma.product.findUnique({
      where: { id: targetProductId },
    });

    if (!product) throw new NotFoundException('Ürün bulunamadı.');
    
    // DÖKÜMAN MADDESİ: Stok sıfırsa eklenemez
    if (product.stock_quantity <= 0) {
      throw new BadRequestException('Bu ürünün stoğu tükenmiştir.');
    }

    // 2. Sepette zaten var mı kontrol et
    const existingItem = await (this.prisma as any).cartItem.findFirst({
      where: { 
        userId: targetUserId, 
        productId: targetProductId 
      },
    });

    const totalRequested = existingItem ? Number(existingItem.quantity) + targetQuantity : targetQuantity;

    // DÖKÜMAN MADDESİ: Stok miktarını aşamaz
    if (product.stock_quantity < totalRequested) {
      throw new BadRequestException(`Yetersiz stok. En fazla ${product.stock_quantity} adet ekleyebilirsiniz.`);
    }

    if (existingItem) {
      return (this.prisma as any).cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: totalRequested },
      });
    }

    return (this.prisma as any).cartItem.create({
      data: { 
        userId: targetUserId, 
        productId: targetProductId, 
        quantity: targetQuantity 
      },
    });
  }

  async findAll(userId: number) {
    return (this.prisma as any).cartItem.findMany({
      where: { userId: Number(userId) },
      include: { product: true },
    });
  }

  async updateQuantity(id: number, userId: number, quantity: number) {
    const targetUserId = Number(userId);
    const targetQuantity = Number(quantity);

    const item = await (this.prisma as any).cartItem.findFirst({ 
      where: { id: Number(id), userId: targetUserId },
      include: { product: true }
    });
    
    if (!item) throw new NotFoundException('Sepet öğesi bulunamadı.');

    // Güncelleme yaparken de stok kontrolü
    if (item.product.stock_quantity < targetQuantity) {
      throw new BadRequestException(`Stok yetersiz. Mevcut: ${item.product.stock_quantity}`);
    }

    return (this.prisma as any).cartItem.update({
      where: { id: Number(id) },
      data: { quantity: targetQuantity },
    });
  }

  async removeItem(id: number, userId: number) {
    const item = await (this.prisma as any).cartItem.findFirst({ 
      where: { id: Number(id), userId: Number(userId) } 
    });
    if (!item) throw new NotFoundException('Sepet öğesi bulunamadı.');

    return (this.prisma as any).cartItem.delete({ where: { id: Number(id) } });
  }

  async clearCart(userId: number) {
    return (this.prisma as any).cartItem.deleteMany({ 
      where: { userId: Number(userId) } 
    });
  }
}