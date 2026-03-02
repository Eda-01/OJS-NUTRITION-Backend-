import { 
  Controller, Post, Get, UseGuards, Req, Param, 
  ParseIntPipe, Patch, Body 
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { CheckPermissions } from '../auth/decorators/permissions.decorator';
import { PERMISSIONS } from '../auth/constants/permissions';
import { OrderStatus } from '@prisma/client';

@Controller('orders')
@UseGuards(JwtAuthGuard, PermissionsGuard) // Yetki guard'ı eklendi
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @CheckPermissions(PERMISSIONS.ORDERS.CREATE) // 'orders:create'
  async create(@Req() req: any) {
    const userId = req.user.sub || req.user.id;
    return this.ordersService.createOrder(Number(userId));
  }

  @Get()
  @CheckPermissions(PERMISSIONS.ORDERS.READ_OWN) // 'orders:read:own'
  async findAll(@Req() req: any) {
    const userId = req.user.sub || req.user.id;
    return this.ordersService.findAllByUser(Number(userId));
  }

  @Get(':id')
  @CheckPermissions(PERMISSIONS.ORDERS.READ_OWN) // 'orders:read:own'
  async findOne(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const userId = req.user.sub || req.user.id;
    return this.ordersService.findOne(id, Number(userId));
  }

  @Patch(':id')
  @CheckPermissions(PERMISSIONS.ORDERS.UPDATE_ANY) // 'orders:update:any' -> Sadece Admin/Moderatör
  async update(@Param('id', ParseIntPipe) id: number, @Body('status') status: OrderStatus) {
    return this.ordersService.updateStatus(id, status);
  }
}