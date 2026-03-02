import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { AuthModule } from '../auth/auth.module'; // EKLEDİK
import { PrismaModule } from '../prisma/prisma.module'; // PrismaService genelde modüldedir

@Module({
  imports: [AuthModule], // AuthModule eklendi
  controllers: [ProductsController],
  providers: [ProductsService],
  exports: [ProductsService],
})
export class ProductsModule {}