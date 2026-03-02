"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const cart_items_controller_1 = require("./cart-items.controller");
describe('CartItemsController', () => {
    let controller;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [cart_items_controller_1.CartItemsController],
        }).compile();
        controller = module.get(cart_items_controller_1.CartItemsController);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
});
//# sourceMappingURL=cart-items.controller.spec.js.map