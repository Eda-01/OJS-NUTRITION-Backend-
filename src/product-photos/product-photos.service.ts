import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductPhotoDto } from './dto/create-product-photo.dto';
import { UpdateProductPhotoDto } from './dto/update-product-photo.dto';

@Injectable()
export class ProductPhotosService {
  constructor(private prisma: PrismaService) {}

  async create(createProductPhotoDto: CreateProductPhotoDto) {
    const { productId, isPrimary } = createProductPhotoDto;

    // 1. Ürün var mı kontrol et
    const product = await this.prisma.product.findUnique({
      where: { id: productId },
      include: { photos: true }
    });
    if (!product) throw new NotFoundException('Ürün bulunamadı');

    // 2. Otomatik Order: Mevcut fotoğrafların en büyüğünü bul + 1 ekle
    const maxOrder = product.photos.reduce((max, photo) => Math.max(max, photo.order), 0);
    const newOrder = maxOrder + 1;

    // 3. Birincil Fotoğraf Kuralı: İlk fotosuysa otomatik true yap
    let finalIsPrimary = isPrimary;
    if (product.photos.length === 0) finalIsPrimary = true;

    // Eğer bu yeni foto primary ise, eskileri false yap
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

    // Üründeki primary_photo_url'i güncelle
    if (finalIsPrimary) {
      await this.prisma.product.update({
        where: { id: productId },
        data: { primaryPhotoUrl: newPhoto.url }
      });
    }

    return newPhoto;
  }

  async remove(id: number) {
    const photo = await this.prisma.productPhoto.findUnique({ where: { id } });
    if (!photo) throw new NotFoundException('Fotoğraf bulunamadı');

    // Fotoğrafı sil
    await this.prisma.productPhoto.delete({ where: { id } });

    // 4. Silme Sonrası Sıralama Düzenleme: Silinenin order'ından büyük olanları 1 azalt
    await this.prisma.productPhoto.updateMany({
      where: {
        productId: photo.productId,
        order: { gt: photo.order }
      },
      data: { order: { decrement: 1 } }
    });

    // 5. Eğer silinen primary ise, 1. sıradakini primary yap (Zorunluluk kuralı)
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
      } else {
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

  async findOne(id: number) {
    const photo = await this.prisma.productPhoto.findUnique({ where: { id } });
    if (!photo) throw new NotFoundException('Fotoğraf bulunamadı');
    return photo;
  }

  async update(id: number, updateProductPhotoDto: UpdateProductPhotoDto) {
    const { order, isPrimary } = updateProductPhotoDto;
    const currentPhoto = await this.findOne(id);

    // SENARYO 1: BİRİNCİL FOTOĞRAF DEĞİŞİMİ
    if (isPrimary === true && !currentPhoto.isPrimary) {
      // Diğer her şeyi false yap
      await this.prisma.productPhoto.updateMany({
        where: { productId: currentPhoto.productId },
        data: { isPrimary: false },
      });
      // Ürünün ana kapak url'ini de güncelle
      await this.prisma.product.update({
        where: { id: currentPhoto.productId },
        data: { primaryPhotoUrl: currentPhoto.url },
      });
    }

    // SENARYO 2: SIRALAMA (ORDER) DEĞİŞİMİ (Dökümandaki en kritik yer!)
    if (order !== undefined && order !== currentPhoto.order) {
      const productId = currentPhoto.productId;
      const oldOrder = currentPhoto.order;
      const newOrder = order;

      // Aradaki fotoğrafları kaydırma algoritması
      if (newOrder > oldOrder) {
        // Aşağı kaydırma
        await this.prisma.productPhoto.updateMany({
          where: {
            productId,
            order: { gt: oldOrder, lte: newOrder },
          },
          data: { order: { decrement: 1 } },
        });
      } else {
        // Yukarı kaydırma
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
}
