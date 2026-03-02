import { CartItemsService } from './cart-items.service';
import { CreateCartItemDto } from './dto/create-cart-item.dto';
export declare class CartItemsController {
    private readonly cartItemsService;
    constructor(cartItemsService: CartItemsService);
    create(createCartItemDto: CreateCartItemDto, req: any): Promise<any>;
    findAll(req: any): Promise<any>;
    update(id: number, quantity: number, req: any): Promise<any>;
    remove(id: number, req: any): Promise<any>;
}
