import { PrismaService } from '../prisma/prisma.service';
import { CreateCartItemDto } from './dto/create-cart-item.dto';
export declare class CartItemsService {
    private prisma;
    constructor(prisma: PrismaService);
    addToCart(userId: number, dto: CreateCartItemDto): Promise<any>;
    findAll(userId: number): Promise<any>;
    updateQuantity(id: number, userId: number, quantity: number): Promise<any>;
    removeItem(id: number, userId: number): Promise<any>;
    clearCart(userId: number): Promise<any>;
}
