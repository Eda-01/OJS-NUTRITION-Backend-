import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import slugify from 'slugify';
import { AddPhotoDto } from './dto/add-photo.dto';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto) {
    const { categoryId, name, ...rest } = createProductDto;
    const category = await this.prisma.category.findUnique({ where: { id: categoryId } });
    if (!category) throw new NotFoundException(`Kategori bulunamadı.`);

    const slug = slugify(name, { lower: true, strict: true });
    return this.prisma.product.create({
      data: { ...rest, name, slug, categoryId },
    });
  }

  async findAll(query: {
    min_price?: number;
    max_price?: number;
    category_id?: number;
    min_rating?: number; // DÖKÜMAN: Ortalama puan filtresi
    sort?: string;       // DÖKÜMAN: Sıralama
  }) {
    const { min_price, max_price, category_id, min_rating, sort } = query;
    const where: any = {};

    // 1. Fiyat Filtresi
    if (min_price || max_price) {
      where.price = {
        gte: min_price ? Number(min_price) : undefined,
        lte: max_price ? Number(max_price) : undefined,
      };
    }

    // 2. Kategori Filtresi
    if (category_id) {
      where.categoryId = Number(category_id);
    }

    // 3. Puan Filtresi (DÖKÜMAN MADDESİ)
    if (min_rating) {
      where.averageRating = { gte: Number(min_rating) };
    }

    // 4. Sıralama Mantığı (DÖKÜMAN MADDESİ)
    let orderBy: any = { createdAt: 'desc' }; // Varsayılan: En yeni
    if (sort) {
      const [field, direction] = sort.split(':');
      // price:asc, price:desc, averageRating:desc, createdAt:asc gibi...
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

  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id: Number(id) },
      include: { category: true, photos: true },
    });
    if (!product) throw new NotFoundException(`Ürün bulunamadı.`);
    return product;
  }

async update(id: number, updateProductDto: UpdateProductDto) {
  const { name, price, stock_quantity, ...rest } = updateProductDto;
  const data: any = { ...rest };
  
  if (name) {
    data.slug = slugify(name, { lower: true, strict: true });
    data.name = name;
  }
  
  if (price !== undefined) data.price = price; // Decimal kullanıyorsan toString() gerekebilir
  if (stock_quantity !== undefined) data.stock = stock_quantity;

  return this.prisma.product.update({
    where: { id: Number(id) },
    data,
  });
}

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.product.delete({ where: { id: Number(id) } });
  }

  async addPhoto(productId: number, addPhotoDto: AddPhotoDto) {
    await this.findOne(productId);
    const existingPhotos = await this.prisma.productPhoto.findMany({
      where: { productId: Number(productId) },
      orderBy: { order: 'asc' },
    });

    let { isPrimary, order } = addPhotoDto;

    if (order === undefined) {
      const maxOrder = existingPhotos.reduce((max, p) => Math.max(max, p.order), 0);
      order = maxOrder + 1;
    } else {
      const conflict = existingPhotos.find(p => p.order === order);
      if (conflict) {
        await this.prisma.productPhoto.updateMany({
          where: { productId: Number(productId), order: { gte: order } },
          data: { order: { increment: 1 } },
        });
      }
    }

    if (existingPhotos.length === 0) isPrimary = true;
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
}