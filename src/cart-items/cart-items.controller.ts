import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, ParseIntPipe } from '@nestjs/common';
import { CartItemsService } from './cart-items.service';
import { CreateCartItemDto } from './dto/create-cart-item.dto';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { CheckPermissions } from '../auth/decorators/permissions.decorator';
import { PERMISSIONS } from '../auth/constants/permissions';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('cart-items')
@UseGuards(JwtAuthGuard, PermissionsGuard) // Her iki guard da aktif
export class CartItemsController {
  constructor(private readonly cartItemsService: CartItemsService) {}

  @Post()
  @CheckPermissions(PERMISSIONS.CARTS.UPDATE_OWN) // 'carts:update:own'
  create(@Body() createCartItemDto: CreateCartItemDto, @Req() req: any) {
    const userId = req.user.sub || req.user.id;
    return this.cartItemsService.addToCart(Number(userId), createCartItemDto);
  }

  @Get()
  @CheckPermissions(PERMISSIONS.CARTS.READ_OWN) // 'carts:read:own'
  findAll(@Req() req: any) {
    const userId = req.user.sub || req.user.id;
    return this.cartItemsService.findAll(Number(userId));
  }

  @Patch(':id')
  @CheckPermissions(PERMISSIONS.CARTS.UPDATE_OWN)
  async update(@Param('id', ParseIntPipe) id: number, @Body('quantity') quantity: number, @Req() req: any) {
    const userId = req.user.sub || req.user.id;
    return this.cartItemsService.updateQuantity(id, Number(userId), quantity);
  }

  @Delete(':id')
  @CheckPermissions(PERMISSIONS.CARTS.DELETE_OWN) // 'carts:delete:own'
  remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const userId = req.user.sub || req.user.id;
    return this.cartItemsService.removeItem(id, Number(userId));
  }
}