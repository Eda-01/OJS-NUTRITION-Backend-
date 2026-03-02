import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import slugify from 'slugify';

@Injectable()
export class CategoriesService {
  constructor(private prisma: PrismaService) {}

  async create(createCategoryDto: CreateCategoryDto) {
    // 1. İsimden slug oluştur
    const slug = slugify(createCategoryDto.name, { lower: true, strict: true });

    // 2. Eğer order gönderilmediyse, mevcut en yüksek order'ı bul ve 1 ekle
    let order = createCategoryDto.order;
    if (order === undefined || order === null) {
      const lastCategory = await this.prisma.category.findFirst({
        orderBy: { order: 'desc' },
      });
      order = lastCategory ? lastCategory.order + 1 : 1;
    }

    return this.prisma.category.create({
      data: {
        name: createCategoryDto.name,
        slug: slug,
        order: order,
      },
    });
  }

  async findAll() {
    // Dokümandaki "sıra (order) yanıt dönerken hangi sırayla döneceği" kuralı
    return this.prisma.category.findMany({
      orderBy: { order: 'asc' },
    });
  }

  async findOne(id: number) {
    const category = await this.prisma.category.findUnique({ where: { id } });
    if (!category) throw new NotFoundException('Kategori bulunamadı.');
    return category;
  }

  async update(id: number, updateCategoryDto: any) {
    const data: any = { ...updateCategoryDto };
    
    // İsim güncellenirse slug da güncellenmeli
    if (updateCategoryDto.name) {
      data.slug = slugify(updateCategoryDto.name, { lower: true, strict: true });
    }

    return this.prisma.category.update({
      where: { id },
      data: data,
    });
  }

  async remove(id: number) {
    // Kategoriyi silmeden önce varlığını kontrol et (Opsiyonel ama iyi bir pratik)
    await this.findOne(id);
    return this.prisma.category.delete({
      where: { id },
    });
  }
}