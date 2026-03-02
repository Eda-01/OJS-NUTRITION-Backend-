import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { OrderStatus } from '@prisma/client';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async createOrder(userId: number) {
    // Tüm işlemleri bir bütün (Transaction) olarak yapıyoruz
    return await this.prisma.$transaction(async (tx) => {
      
      // 1. Kullanıcının sepetindeki ürünleri getir
      const cartItems = await tx.cartItem.findMany({
        where: { userId: Number(userId) },
        include: { product: true }, // Ürün fiyatı ve stok bilgisi için gerekli
      });

      if (cartItems.length === 0) {
        throw new BadRequestException('Sepetiniz boş, sipariş oluşturulamaz.');
      }

      // 2. Stok Kontrolü ve Toplam Fiyat Hesaplama
      let calculatedTotalPrice = 0;

      for (const item of cartItems) {
        // Stok yeterli mi?
        if (item.product.stock_quantity < item.quantity) {
          throw new BadRequestException(
            `${item.product.name} ürünü için yetersiz stok. Mevcut: ${item.product.stock_quantity}`
          );
        }
        // Fiyatı ekle (Miktar * Birim Fiyat)
        calculatedTotalPrice += Number(item.product.price) * item.quantity;
      }

      // 3. Order (Sipariş) Kaydını Oluştur
      const order = await tx.order.create({
        data: {
          userId: Number(userId),
          totalPrice: calculatedTotalPrice,
          status: 'PENDING', // Varsayılan durum
          // 4. OrderItems (Sipariş Kalemleri) Kayıtlarını Oluştur
          items: {
            create: cartItems.map((item) => ({
              productId: item.productId,
              quantity: item.quantity,
              unit_price: item.product.price, // O anki satış fiyatını kaydediyoruz
            })),
          },
        },
        include: { items: true }, // Response'da kalemleri de görelim
      });

      // 5. Stokları Düşür (Update Products)
      for (const item of cartItems) {
        await tx.product.update({
          where: { id: item.productId },
          data: {
            stock_quantity: {
              decrement: item.quantity, // Mevcut stoktan satın alınan miktarı çıkar
            },
          },
        });
      }

      // 6. Sepeti Temizle
      await tx.cartItem.deleteMany({
        where: { userId: Number(userId) },
      });

      return order;
    });
  }

  // Kullanıcının geçmiş siparişlerini listeleme
  async getMyOrders(userId: number) {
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
  async findAllByUser(userId: number) {
    return this.prisma.order.findMany({
      where: { userId: Number(userId) },
      include: {
        items: {
          include: {
            product: {
              select: { name: true, primaryPhotoUrl: true } // Gereksiz büyük veriden kaçınalım
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  // TEKİL sipariş detayı görüntüleme (GET /api/orders/:id)
  async findOne(id: number, userId: number) {
    const order = await this.prisma.order.findFirst({
      where: { 
        id: Number(id), 
        userId: Number(userId) // Güvenlik: Başkasının siparişini göremesin
      },
      include: {
        items: {
          include: { product: true }
        }
      }
    });

    if (!order) {
      throw new NotFoundException(`Sipariş bulunamadı (ID: ${id})`);
    }

    return order;
  }
  async updateStatus(id: number, status: OrderStatus) {
  const order = await this.prisma.order.findUnique({ where: { id } });
  if (!order) throw new NotFoundException('Sipariş bulunamadı');

  return this.prisma.order.update({
    where: { id },
    data: { status },
  });
}
}