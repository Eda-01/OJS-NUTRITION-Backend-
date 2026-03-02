import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CommentsService {
  constructor(private prisma: PrismaService) {}

  // 1. YORUM OLUŞTURMA VE İSTATİSTİK GÜNCELLEME
  async create(data: any) {
    // Yorumu oluştur
    const newComment = await this.prisma.comment.create({
      data: {
        title: data.title,
        content: data.content,
        rating: data.rating,
        userId: data.userId,
        productId: data.productId,
      },
    });

    // Ürün istatistiklerini güncelle
    await this.updateProductStats(data.productId);

    return newComment;
  }

  // 2. TÜM YORUMLARI LİSTELEME
  async findAll() {
    return this.prisma.comment.findMany({
      include: {
        user: { select: { username: true, firstName: true, lastName: true } },
        product: { select: { name: true, slug: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // 3. YORUM SİLME VE İSTATİSTİK YENİLEME
  async remove(id: number) {
    const comment = await this.prisma.comment.findUnique({ where: { id } });
    if (!comment) throw new NotFoundException('Yorum bulunamadı.');

    const productId = comment.productId;

    // Yorumu sil
    await this.prisma.comment.delete({ where: { id } });

    // Ürün istatistiklerini yeniden hesapla
    await this.updateProductStats(productId);

    return { message: 'Yorum başarıyla silindi ve ürün puanı güncellendi.' };
  }

  // 4. TEKİL YORUM GETİR (ID ile)
  async findOne(id: number) {
    const comment = await this.prisma.comment.findUnique({ where: { id } });
    if (!comment) throw new NotFoundException('Yorum bulunamadı.');
    return comment;
  }

  // --- YARDIMCI METOD (İstatistikleri Hesaplar) ---
  // Bu metod dökümandaki "averageRating ve commentCount güncellenmeli" kuralını yönetir.
  private async updateProductStats(productId: number) {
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
}