"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductPhotosModule = void 0;
const common_1 = require("@nestjs/common");
const product_photos_service_1 = require("./product-photos.service");
const product_photos_controller_1 = require("./product-photos.controller");
let ProductPhotosModule = class ProductPhotosModule {
};
exports.ProductPhotosModule = ProductPhotosModule;
exports.ProductPhotosModule = ProductPhotosModule = __decorate([
    (0, common_1.Module)({
        controllers: [product_photos_controller_1.ProductPhotosController],
        providers: [product_photos_service_1.ProductPhotosService],
    })
], ProductPhotosModule);
//# sourceMappingURL=product-photos.module.js.map