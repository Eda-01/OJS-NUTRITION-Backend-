import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { CategoriesModule } from './categories/categories.module';
import { ProductPhotosModule } from './product-photos/product-photos.module';
import { CommentsModule } from './comments/comments.module';    
import { CartItemsModule } from './cart-items/cart-items.module';
import { OrdersModule } from './orders/orders.module'; 
import { UsersModule } from './users/users.model';
import { ProductsModule } from './products/products.model';
import { RolesModule } from './roles/roles.module';


@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    RolesModule,
    UsersModule,
    CategoriesModule,
    ProductsModule, 
    ProductPhotosModule,
    CommentsModule,
    CartItemsModule,
    OrdersModule, 
  ],
})
export class AppModule {}