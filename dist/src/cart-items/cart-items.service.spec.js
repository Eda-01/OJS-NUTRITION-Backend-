"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const cart_items_service_1 = require("./cart-items.service");
describe('CartItemsService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [cart_items_service_1.CartItemsService],
        }).compile();
        service = module.get(cart_items_service_1.CartItemsService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=cart-items.service.spec.js.map