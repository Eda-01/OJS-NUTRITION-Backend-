import { Module } from '@nestjs/common';
import { CartItemsService } from './cart-items.service';
import { CartItemsController } from './cart-items.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module'; // EKLEDİK

@Module({
  imports: [PrismaModule, AuthModule], // AuthModule eklendi
  controllers: [CartItemsController],
  providers: [CartItemsService],
})
export class CartItemsModule {}