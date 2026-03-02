import { 
  Controller, Get, Post, Body, Patch, Param, Delete, 
  ParseIntPipe, Query, UseGuards 
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { AddPhotoDto } from './dto/add-photo.dto';
import { PermissionsGuard } from '../auth/guards/permissions.guard';
import { CheckPermissions } from '../auth/decorators/permissions.decorator';
import { PERMISSIONS } from '../auth/constants/permissions';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get() // Herkes görebilir
  findAll(@Query() query: any) {
    return this.productsService.findAll(query);
  }

  @Get(':id') // Herkes görebilir
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @CheckPermissions(PERMISSIONS.PRODUCTS.CREATE) // 'products:create'
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @CheckPermissions(PERMISSIONS.PRODUCTS.UPDATE) // 'products:update'
  update(@Param('id', ParseIntPipe) id: number, @Body() updateProductDto: UpdateProductDto) {
    return this.productsService.update(id, updateProductDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @CheckPermissions(PERMISSIONS.PRODUCTS.DELETE) // 'products:delete'
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.remove(id);
  }

  @Post(':id/photos')
  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @CheckPermissions(PERMISSIONS.PRODUCTS.UPDATE) // Fotoğraf ekleme bir güncelleme işlemidir
  addPhoto(@Param('id', ParseIntPipe) id: number, @Body() addPhotoDto: AddPhotoDto) {
    return this.productsService.addPhoto(id, addPhotoDto);
  }
}